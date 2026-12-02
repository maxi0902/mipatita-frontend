import { Form } from 'react-bootstrap';

// MOLECULA: un campo de formulario completo = etiqueta + campo + mensaje de error.
// La usan todos los formularios (contacto, login, registro, mi cuenta y productos),
// asi el label, el borde rojo y el error se ven igual en toda la pagina.
// props:
//   - id:       id del campo (React-Bootstrap lo une con el <label> con controlId)
//   - etiqueta: texto del <label>
//   - error:    mensaje de error ("" = sin error)
//   - ayuda:    texto chico de ayuda debajo del campo (opcional)
//   - tipo:     text, email, password, number, tel o textarea
//   - opciones: si viene, el campo es un <select> con estas opciones [{ valor, texto }]
//   - el resto (value, onChange, placeholder, autoComplete, maxLength...) pasa directo al campo
function CampoFormulario({ id, etiqueta, error = '', ayuda = '', tipo = 'text', opciones, ...resto }) {
  // isInvalid pone la clase is-invalid de Bootstrap (borde rojo)
  const invalido = error !== '';

  let campo;
  if (opciones) {
    campo = (
      <Form.Select isInvalid={invalido} {...resto}>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
        ))}
      </Form.Select>
    );
  } else if (tipo === 'textarea') {
    campo = <Form.Control as="textarea" isInvalid={invalido} {...resto} />;
  } else {
    campo = <Form.Control type={tipo} isInvalid={invalido} {...resto} />;
  }

  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>{etiqueta}</Form.Label>
      {campo}
      {ayuda !== '' && <Form.Text className="d-block text-muted">{ayuda}</Form.Text>}
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
    </Form.Group>
  );
}

export default CampoFormulario;
