import Navbar from "../components/Navbar"
import { Outlet } from "react-router-dom"

const MainLayout = () => {
    return (
        <div className="bg-white">
            <div className="max-w-7xl mx-auto my-3 px-4">
                <Navbar />
                <Outlet />
            </div>

        </div>
    )
}

export default MainLayout
