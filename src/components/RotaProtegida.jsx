
import { Navigate, Outlet } from 'react-router-dom';

function RotaProtegida({ tipoPermitido }) {
    const token = sessionStorage.getItem('token');
    const usuarioSalvo = sessionStorage.getItem('usuario');

    if (!token || !usuarioSalvo) {
        return <Navigate to="/login" replace />;
    }

    const usuario = JSON.parse(usuarioSalvo);

    if (tipoPermitido && usuario.tipo !== tipoPermitido) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default RotaProtegida;
