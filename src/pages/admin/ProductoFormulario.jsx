import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Row, Col, Card, Form, Button, Alert, Image } from 'react-bootstrap';
import CampoFormulario from '../../components/molecules/CampoFormulario.jsx';
import Cargando from '../../components/atoms/Cargando.jsx';
import productosService from '../../services/productosService.js';
import { mensajeDeError, erroresDeCampos } from '../../services/api.js';
import { validarProducto, hayErrores } from '../../utils/validaciones.js';

const PRODUCTO_VACIO = {
  nombre: '', categoria: '', descripcion: '', precio: '', imagen: '', seccion: '', destacado: false
};
const SIN_ERRORES = { nombre: '', categoria: '', descripcion: '', precio: '', imagen: '', seccion: '' };

const SECCIONES = [
  { valor: '', texto: 'Elige una sección...' },
  { valor: 'cachorros', texto: 'Cachorros y gatos' },
  { valor: 'adultos', texto: 'Adultos' }
];

// PAGINA PRIVADA (solo ADMIN): el MISMO formulario sirve para crear y para editar
//   /admin/productos/nuevo       -> crear  (POST)
//   /admin/productos/:id/editar  -> editar (PUT)  (ruta dinamica)
function ProductoFormulario() {
  const { id } = useParams();       // undefined al crear, "3" al editar el producto 3
  const esEdicion = id !== undefined;
  const navegar = useNavigate();

  const [producto, setProducto] = useState(PRODUCTO_VACIO);
  const [errores, setErrores] = useState(SIN_ERRORES);
  const [errorServidor, setErrorServidor] = useState('');
  const [cargando, setCargando] = useState(esEdicion); // al editar, primero se cargan los datos
  const [guardando, setGuardando] = useState(false);

  // al editar: se piden los datos del producto para llenar el formulario
  useEffect(() => {
    if (!esEdicion) {
      return;
    }
    productosService.obtenerProducto(id)
      .then((datos) => {
        setProducto({ ...datos, precio: String(datos.precio) });
      })
      .catch((err) => {
        setErrorServidor(mensajeDeError(err, 'No se pudo cargar el producto.'));
      })
      .finally(() => {
        setCargando(false);
      });
  }, [id, esEdicion]);

  // validacion en tiempo real del campo que se esta escribiendo
  function cambiarCampo(evento) {
    const campo = evento.target.name;
    const valor = evento.target.type === 'checkbox' ? evento.target.checked : evento.target.value;
    const nuevoProducto = { ...producto, [campo]: valor };
    setProducto(nuevoProducto);
    if (campo !== 'destacado') {
      setErrores({ ...errores, [campo]: validarProducto(nuevoProducto)[campo] });
    }
  }

  async function guardar(evento) {
    evento.preventDefault();

    const nuevosErrores = validarProducto(producto);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) {
      return;
    }

    // datos limpios para la API: textos sin espacios de mas y precio como numero
    const datos = {
      nombre: producto.nombre.trim(),
      categoria: producto.categoria.trim(),
      descripcion: producto.descripcion.trim(),
      precio: Number(producto.precio),
      imagen: producto.imagen.trim(),
      seccion: producto.seccion,
      destacado: producto.destacado
    };

    setGuardando(true);
    setErrorServidor('');
    try {
      if (esEdicion) {
        await productosService.actualizarProducto(id, datos);
        navegar('/admin', { state: { aviso: 'Se guardaron los cambios de "' + datos.nombre + '".' } });
      } else {
        await productosService.crearProducto(datos);
        navegar('/admin', { state: { aviso: 'Se creó "' + datos.nombre + '".' } });
      }
    } catch (err) {
      // 400 = Spring encontro errores en los campos | 403 = sin permiso
      setErrores({ ...nuevosErrores, ...erroresDeCampos(err) });
      setErrorServidor(mensajeDeError(err));
      setGuardando(false);
    }
  }

  if (cargando === true) {
    return <Cargando texto="Cargando producto..." />;
  }

  return (
    <Row className="justify-content-center">
      <Col xs={12} lg={10} xl={9}>
        <h2>{esEdicion ? 'Editar producto ✏️' : 'Nuevo producto ➕'}</h2>

        <Card className="tarjeta-formulario">
          <Card.Body>
            <Form className="formulario-patita" onSubmit={guardar} noValidate>
              <Row>
                <Col xs={12} md={7}>
                  <CampoFormulario
                    id="nombre"
                    name="nombre"
                    etiqueta="Nombre:"
                    placeholder="Ej: Royal Canin Sensible"
                    autoComplete="off"
                    maxLength={100}
                    value={producto.nombre}
                    onChange={cambiarCampo}
                    error={errores.nombre}
                  />
                </Col>
                <Col xs={12} md={5}>
                  <CampoFormulario
                    id="categoria"
                    name="categoria"
                    etiqueta="Categoría:"
                    placeholder="Ej: Comidas Secas"
                    autoComplete="off"
                    list="listaCategorias"
                    maxLength={60}
                    value={producto.categoria}
                    onChange={cambiarCampo}
                    error={errores.categoria}
                  />
                  <datalist id="listaCategorias">
                    <option value="Comidas Secas" />
                    <option value="Comidas Húmedas" />
                    <option value="Comida Adultos" />
                    <option value="Snacks y Premios" />
                    <option value="Accesorios" />
                  </datalist>
                </Col>
              </Row>

              <CampoFormulario
                id="descripcion"
                name="descripcion"
                tipo="textarea"
                etiqueta="Descripción:"
                rows={3}
                placeholder="Cuenta para qué sirve el producto"
                maxLength={500}
                value={producto.descripcion}
                onChange={cambiarCampo}
                error={errores.descripcion}
                ayuda={producto.descripcion.length + '/500 caracteres'}
              />

              <Row>
                <Col xs={12} sm={6} md={4}>
                  <CampoFormulario
                    id="precio"
                    name="precio"
                    tipo="number"
                    etiqueta="Precio (CLP):"
                    placeholder="Ej: 22990"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    value={producto.precio}
                    onChange={cambiarCampo}
                    error={errores.precio}
                  />
                </Col>
                <Col xs={12} sm={6} md={4}>
                  <CampoFormulario
                    id="seccion"
                    name="seccion"
                    etiqueta="Sección:"
                    opciones={SECCIONES}
                    value={producto.seccion}
                    onChange={cambiarCampo}
                    error={errores.seccion}
                  />
                </Col>
                <Col xs={12} md={4} className="d-flex align-items-md-center">
                  <Form.Check
                    type="switch"
                    id="destacado"
                    name="destacado"
                    label="Mostrar en destacados"
                    className="mb-3"
                    checked={producto.destacado}
                    onChange={cambiarCampo}
                  />
                </Col>
              </Row>

              <Row className="align-items-center">
                <Col xs={12} md={8}>
                  <CampoFormulario
                    id="imagen"
                    name="imagen"
                    etiqueta="Imagen:"
                    placeholder="/assets/Comida1.jpg o https://..."
                    autoComplete="off"
                    list="listaImagenes"
                    value={producto.imagen}
                    onChange={cambiarCampo}
                    error={errores.imagen}
                    ayuda="Ruta de una imagen de la tienda o dirección web de la imagen."
                  />
                  <datalist id="listaImagenes">
                    <option value="/assets/Comida1.jpg" />
                    <option value="/assets/Comida2.jpg" />
                    <option value="/assets/Comida3.jpg" />
                    <option value="/assets/Comida4.jpg" />
                    <option value="/assets/Comida5.jpg" />
                  </datalist>
                </Col>
                <Col xs={12} md={4} className="text-center">
                  {/* vista previa: se ve la imagen apenas se escribe una ruta valida */}
                  {producto.imagen.trim() !== '' && errores.imagen === '' && (
                    <Image src={producto.imagen} alt="Vista previa del producto" className="vista-previa" rounded />
                  )}
                </Col>
              </Row>

              {errorServidor !== '' && <Alert variant="danger">{errorServidor}</Alert>}

              <div className="d-flex flex-wrap gap-2">
                <Button type="submit" variant="patita" disabled={guardando}>
                  {guardando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Crear producto'}
                </Button>
                <Link to="/admin" className="btn btn-outline-secondary">Cancelar</Link>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default ProductoFormulario;
