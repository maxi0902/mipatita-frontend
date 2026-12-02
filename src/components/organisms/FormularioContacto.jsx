import { useState } from 'react';
import { Form, Row, Col, Button, Alert } from 'react-bootstrap';
import CampoFormulario from '../molecules/CampoFormulario.jsx';
import { validarNombre, validarCorreo, validarMascota, validarMensaje, hayErrores } from '../../utils/validaciones.js';

// los datos del formulario cuando esta vacio
const FORMULARIO_VACIO = { nombre: '', correo: '', mascota: '', mensaje: '' };

// ORGANISMO: formulario de contacto con validaciones en tiempo real
function FormularioContacto() {
  // un solo estado con los 4 campos del formulario
  const [datos, setDatos] = useState(FORMULARIO_VACIO);

  // estado con los errores de cada campo ("" = sin error)
  const [errores, setErrores] = useState(FORMULARIO_VACIO);

  // mensaje verde que aparece cuando se envia bien
  const [mensajeExito, setMensajeExito] = useState('');

  // revisa UN campo segun su nombre
  function validarCampo(campo, valor) {
    if (campo === 'nombre') return validarNombre(valor);
    if (campo === 'correo') return validarCorreo(valor);
    if (campo === 'mascota') return validarMascota(valor);
    return validarMensaje(valor);
  }

  // se ejecuta cada vez que el usuario escribe en cualquier campo:
  // guarda lo escrito y valida ese campo (validacion en tiempo real)
  function cambiarCampo(evento) {
    const campo = evento.target.name;
    const valor = evento.target.value;
    setDatos({ ...datos, [campo]: valor });
    setErrores({ ...errores, [campo]: validarCampo(campo, valor) });
  }

  // ---- se ejecuta al apretar "Enviar Mensaje" ----
  function enviarFormulario(evento) {
    evento.preventDefault(); // evita que la pagina se recargue

    // validamos los 4 campos para mostrar todos los errores juntos
    const nuevosErrores = {
      nombre: validarNombre(datos.nombre),
      correo: validarCorreo(datos.correo),
      mascota: validarMascota(datos.mascota),
      mensaje: validarMensaje(datos.mensaje)
    };
    setErrores(nuevosErrores);

    if (hayErrores(nuevosErrores)) {
      setMensajeExito('');
      return;
    }

    setMensajeExito('¡Mensaje enviado! 🐾 Te responderemos pronto.');
    setDatos(FORMULARIO_VACIO); // limpiamos el formulario
  }

  return (
    <Form id="formularioContacto" className="formulario-contacto" onSubmit={enviarFormulario} noValidate>
      {/* en celular cada campo ocupa todo el ancho, desde tablet van lado a lado */}
      <Row>
        <Col xs={12} md={6}>
          <CampoFormulario
            id="nombre"
            name="nombre"
            etiqueta="Nombre:"
            maxLength={100}
            placeholder="Escribe tu nombre"
            autoComplete="name"
            value={datos.nombre}
            onChange={cambiarCampo}
            error={errores.nombre}
          />
        </Col>
        <Col xs={12} md={6}>
          <CampoFormulario
            id="correo"
            name="correo"
            tipo="email"
            etiqueta="Correo:"
            maxLength={100}
            placeholder="ejemplo@duoc.cl"
            autoComplete="email"
            value={datos.correo}
            onChange={cambiarCampo}
            error={errores.correo}
          />
        </Col>
      </Row>

      <CampoFormulario
        id="mascota"
        name="mascota"
        etiqueta="Tipo de mascota:"
        list="listaMascotas"
        maxLength={50}
        placeholder="Selecciona o escribe una mascota"
        autoComplete="off"
        value={datos.mascota}
        onChange={cambiarCampo}
        error={errores.mascota}
      />
      <datalist id="listaMascotas">
        <option value="Perro" />
        <option value="Gato" />
        <option value="Conejo" />
        <option value="Hurón" />
      </datalist>

      <CampoFormulario
        id="mensaje"
        name="mensaje"
        tipo="textarea"
        etiqueta="Mensaje:"
        rows={5}
        maxLength={500}
        placeholder="Escribe tu consulta aquí"
        value={datos.mensaje}
        onChange={cambiarCampo}
        error={errores.mensaje}
        ayuda={datos.mensaje.length + '/500 caracteres'}
      />

      <Button type="submit" variant="patita" className="w-100">
        Enviar Mensaje
      </Button>

      {mensajeExito !== '' && (
        <Alert variant="success" className="mensaje-exito mt-3 mb-0" role="status">{mensajeExito}</Alert>
      )}
    </Form>
  );
}

export default FormularioContacto;
