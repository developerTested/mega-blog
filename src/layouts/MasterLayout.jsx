import { Outlet } from 'react-router-dom'
import { Footer, Header } from '../components'

export default function MasterLayout() {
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
