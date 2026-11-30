import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function MainLayout() {

    return (
        <>
            <Navbar />

            <Outlet />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="light"
            />
        </>
    )
}

export default MainLayout