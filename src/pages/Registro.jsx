import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import CampoFormulario from '../components/molecules/CampoFormulario.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { mensajeDeError, erroresDeCampos } from '../services/api.js';
import {
  validarNombre, validarCorreoCuenta, validarPassword, validarConfirmacion, hayErrores
} from '../utils/validaciones.js';

const VACIO = { nombre: '', correo: '', password: '', confirmacion: '' };

// revisa los 4 campos del registro
function validarRegistro(datos) {
  return {
    nombre: validarNombre(datos.nombre, 80),
    correo: validarCorreoCuenta(datos.correo),
    password: validarPassword(datos.password),
    confirmacion: validarConfirmacion(datos.password, datos.confirmacion)
  };
}

// PAGINA: crear una cuenta de cliente
function Registro() {
  const { registrarse } = useAuth();
  const navegar = useNavigate();

  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState(VACIO);
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  // validacion en tiempo real: cada vez que escribe se revisa ese campo
  function cambiarCampo(evento) {
    const campo = evento.target.name;
    const nuevosDatos = { ...datos, [campo]: evento.target.value };
    setDatos(nuevosDatos);

    const todos = validarRegistro(nuevosDatos);
    const nuevosErrores = { ...errores, [campo]: todos[campo] };
    // si cambia la contrasena, tambien se revisa otra vez la confirmacion
    if (campo === 'password' && nuevosDatos.confirmacion !== '') {
      nuevosErrores.confirmacion = todos.confirmacion;
    }
    setErrores(nuevosErrores);
  }

  async function enviar(evento) {
    evento.preventDefault();

    const nuevosErrores = validarRegistro(datos);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) {
      return;
    }

    setEnviando(true);
    setErrorServidor('');
    try {
      // la confirmacion no se manda: solo sirve en el navegador
      await registrarse({
        nombre: datos.nombre.trim(),
        correo: datos.correo.trim(),
        password: datos.password
      });
      navegar('/mi-cuenta', { replace: true });
    } catch (error) {
      // 409 = correo ya registrado | 400 = Spring encontro errores en los campos
      setErrorServidor(mensajeDeError(error));
      setErrores({ ...nuevosErrores, ...erroresDeCampos(error) });
      setEnviando(false);
    }
  }

  return (
    <Row className="justify-content-center">
      <Col xs={12} sm={10} md={8} lg={6}>
        <h2 className="text-center">Crear cuenta 🐶</h2>
        <p className="text-center">Regístrate para guardar tus datos de envío y ver tu cuenta.</p>

        <Card className="tarjeta-formulario">
          <Card.Body>
            <Form className="formulario-patita" onSubmit={enviar} noValidate>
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
                id="correo"
                name="correo"
                tipo="email"
                etiqueta="Correo:"
                placeholder="nombre@correo.cl"
                autoComplete="email"
                maxLength={100}
                value={datos.correo}
                onChange={cambiarCampo}
                error={errores.correo}
              />
              <CampoFormulario
                id="password"
                name="password"
                tipo="password"
                etiqueta="Contraseña:"
                placeholder="Mínimo 8 caracteres"
                autoComplete="new-password"
                maxLength={64}
                value={datos.password}
                onChange={cambiarCampo}
                error={errores.password}
                ayuda="Entre 8 y 64 caracteres, con letras y números."
              />
              <CampoFormulario
                id="confirmacion"
                name="confirmacion"
                tipo="password"
                etiqueta="Repite la contraseña:"
                placeholder="Escríbela otra vez"
                autoComplete="new-password"
                maxLength={64}
                value={datos.confirmacion}
                onChange={cambiarCampo}
                error={errores.confirmacion}
              />

              {errorServidor !== '' && <Alert variant="danger">{errorServidor}</Alert>}

              <Button type="submit" variant="patita" className="w-100" disabled={enviando}>
                {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
              </Button>
            </Form>
          </Card.Body>
        </Card>

        <p className="text-center mt-3">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </Col>
    </Row>
  );
}

export default Registro;
