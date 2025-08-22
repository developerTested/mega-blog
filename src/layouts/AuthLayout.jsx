import { Outlet } from 'react-router-dom'
import { Footer, Header } from '../components'

export default function AuthLayout() {

    const authStatus = useSelector((state) => state.auth.status);

    if (!authStatus) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
