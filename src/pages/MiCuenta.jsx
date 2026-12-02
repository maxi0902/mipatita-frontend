import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Card, Form, Button, Alert, Badge, ListGroup } from 'react-bootstrap';
import CampoFormulario from '../components/molecules/CampoFormulario.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import usuariosService from '../services/usuariosService.js';
import { mensajeDeError, erroresDeCampos } from '../services/api.js';
import { validarNombre, validarTelefono, validarDireccion, hayErrores } from '../utils/validaciones.js';

// revisa los datos que el cliente puede cambiar
function validarPerfil(datos) {
  return {
    nombre: validarNombre(datos.nombre, 80),
    telefono: validarTelefono(datos.telefono),
    direccion: validarDireccion(datos.direccion)
  };
}

// PAGINA PRIVADA: Mi cuenta (solo con sesion iniciada)
// Muestra SOLO los datos del usuario que inicio sesion: la API saca
// el correo del token, asi nadie puede ver o cambiar los datos de otro.
function MiCuenta() {
  const { usuario, actualizarUsuario, cerrarSesion } = useAuth();
  const navegar = useNavigate();

  // el formulario parte con los datos que ya tiene el usuario
  const [datos, setDatos] = useState({
    nombre: usuario.nombre,
    telefono: usuario.telefono || '',
    direccion: usuario.direccion || ''
  });
  const [errores, setErrores] = useState({ nombre: '', telefono: '', direccion: '' });
  const [aviso, setAviso] = useState({ tipo: '', texto: '' });
  const [guardando, setGuardando] = useState(false);

  function cambiarCampo(evento) {
    const campo = evento.target.name;
    const nuevosDatos = { ...datos, [campo]: evento.target.value };
    setDatos(nuevosDatos);
    setErrores({ ...errores, [campo]: validarPerfil(nuevosDatos)[campo] });
  }

  async function guardar(evento) {
    evento.preventDefault();

    const nuevosErrores = validarPerfil(datos);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) {
      return;
    }

    setGuardando(true);
    setAviso({ tipo: '', texto: '' });
    try {
      const actualizado = await usuariosService.actualizarMiPerfil({
        nombre: datos.nombre.trim(),
        telefono: datos.telefono.trim(),
        direccion: datos.direccion.trim()
      });
      actualizarUsuario(actualizado); // el Navbar tambien muestra el nombre nuevo
      setAviso({ tipo: 'success', texto: 'Tus datos se guardaron correctamente.' });
    } catch (error) {
      setErrores({ ...nuevosErrores, ...erroresDeCampos(error) });
      setAviso({ tipo: 'danger', texto: mensajeDeError(error) });
    }
    setGuardando(false);
  }

  function salir() {
    cerrarSesion();
    navegar('/');
  }

  return (
    <>
      <h2>Mi cuenta 👤</h2>
      <p>Hola, <strong>{usuario.nombre}</strong>. Aquí puedes revisar y cambiar tus datos de contacto.</p>

      <Row className="g-4">
        {/* celular: una tarjeta debajo de la otra | desde lg: lado a lado (5 + 7) */}
        <Col xs={12} lg={5}>
          <Card>
            <Card.Header as="h3" className="h5 mb-0">Mis datos</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item><strong>Correo:</strong> {usuario.correo}</ListGroup.Item>
              <ListGroup.Item>
                <strong>Tipo de cuenta:</strong>{' '}
                <Badge bg={usuario.rol === 'ADMIN' ? 'danger' : 'success'}>
                  {usuario.rol === 'ADMIN' ? 'Administrador' : 'Cliente'}
                </Badge>
              </ListGroup.Item>
              <ListGroup.Item><strong>Teléfono:</strong> {usuario.telefono || 'Sin teléfono'}</ListGroup.Item>
              <ListGroup.Item><strong>Dirección:</strong> {usuario.direccion || 'Sin dirección'}</ListGroup.Item>
            </ListGroup>
            <Card.Body>
              <Button variant="outline-danger" className="w-100" onClick={salir}>Cerrar sesión</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={7}>
          <Card>
            <Card.Header as="h3" className="h5 mb-0">Editar mis datos</Card.Header>
            <Card.Body>
              <Form className="formulario-patita" onSubmit={guardar} noValidate>
                <CampoFormulario
                  id="nombre"
                  name="nombre"
                  etiqueta="Nombre:"
                  placeholder="Tu nombre"
                  autoComplete="name"
                  maxLength={80}
                  value={datos.nombre}
                  onChange={cambiarCampo}
                  error={errores.nombre}
                />
                <CampoFormulario
                  id="telefono"
                  name="telefono"
                  tipo="tel"
                  etiqueta="Teléfono (opcional):"
                  placeholder="+56 9 1234 5678"
                  autoComplete="tel"
                  maxLength={16}
                  value={datos.telefono}
                  onChange={cambiarCampo}
                  error={errores.telefono}
                />
                <CampoFormulario
                  id="direccion"
                  name="direccion"
                  etiqueta="Dirección de envío (opcional):"
                  placeholder="Calle, número y comuna"
                  autoComplete="street-address"
                  maxLength={150}
                  value={datos.direccion}
                  onChange={cambiarCampo}
                  error={errores.direccion}
                />

                {aviso.texto !== '' && <Alert variant={aviso.tipo}>{aviso.texto}</Alert>}

                <Button type="submit" variant="patita" disabled={guardando}>
                  {guardando ? 'Guardando...' : 'Guardar cambios'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default MiCuenta;
