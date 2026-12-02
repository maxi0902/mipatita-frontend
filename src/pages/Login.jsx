import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import CampoFormulario from '../components/molecules/CampoFormulario.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { mensajeDeError } from '../services/api.js';
import { validarCorreoCuenta, validarObligatorio, hayErrores } from '../utils/validaciones.js';

// revisa los dos campos del login
function validarLogin(datos) {
  return {
    correo: validarCorreoCuenta(datos.correo),
    password: validarObligatorio(datos.password, 'La contraseña es obligatoria.')
  };
}

// PAGINA: Iniciar sesion
function Login() {
  const { iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const ubicacion = useLocation();

  const [datos, setDatos] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState({ correo: '', password: '' });
  const [errorServidor, setErrorServidor] = useState(''); // ej: "Correo o contrasena incorrectos."
  const [enviando, setEnviando] = useState(false);

  function cambiarCampo(evento) {
    const nuevosDatos = { ...datos, [evento.target.name]: evento.target.value };
    setDatos(nuevosDatos);
    // si el campo ya tenia un error, lo volvemos a revisar mientras escribe
    if (errores[evento.target.name] !== '') {
      setErrores(validarLogin(nuevosDatos));
    }
  }

  async function enviar(evento) {
    evento.preventDefault();

    const nuevosErrores = validarLogin(datos);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) {
      return; // no se llama a la API si el formulario tiene errores
    }

    setEnviando(true);
    setErrorServidor('');
    try {
      const usuario = await iniciarSesion(datos.correo.trim(), datos.password);

      // vuelve a la pagina que queria ver o, si no, a la de su rol
      let destino = usuario.rol === 'ADMIN' ? '/admin' : '/mi-cuenta';
      if (ubicacion.state && ubicacion.state.desde) {
        destino = ubicacion.state.desde;
      }
      navegar(destino, { replace: true });
    } catch (error) {
      setErrorServidor(mensajeDeError(error));
      setEnviando(false);
    }
  }

  return (
    <Row className="justify-content-center">
      <Col xs={12} sm={10} md={8} lg={6}>
        <h2 className="text-center">Iniciar sesión 🐾</h2>

        {ubicacion.state && ubicacion.state.desde && (
          <Alert variant="info">Inicia sesión para ver esa página.</Alert>
        )}

        <Card className="tarjeta-formulario">
          <Card.Body>
            <Form className="formulario-patita" onSubmit={enviar} noValidate>
              <CampoFormulario
                id="correo"
                name="correo"
                tipo="email"
                etiqueta="Correo:"
                placeholder="nombre@correo.cl"
                autoComplete="username"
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
                placeholder="Tu contraseña"
                autoComplete="current-password"
                maxLength={64}
                value={datos.password}
                onChange={cambiarCampo}
                error={errores.password}
              />

              {errorServidor !== '' && <Alert variant="danger">{errorServidor}</Alert>}

              <Button type="submit" variant="patita" className="w-100" disabled={enviando}>
                {enviando ? 'Entrando...' : 'Entrar'}
              </Button>
            </Form>
          </Card.Body>
        </Card>

        <p className="text-center mt-3">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </Col>
    </Row>
  );
}

export default Login;
