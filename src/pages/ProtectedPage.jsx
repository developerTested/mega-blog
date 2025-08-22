import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedPage({ children, authentication = true }) {

    const authStatus = useSelector((state) => state.auth.status);

    if (authStatus && !authentication) {
        return <Navigate to="/" replace />;
    }

    if (!authStatus && authentication) {
        return <Navigate to="/login" replace />;
    }

    return <>
        {children}
    </>
};