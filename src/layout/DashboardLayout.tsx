import { Outlet } from "react-router-dom"
import Sidebar from "../components/sidebar"

const DashboardLayout = () => {
    return (
        <div className="flex items-start">
            <Sidebar />
            <div className="ml-4">
                <Outlet />

            </div>
        </div>
    )
}

export default DashboardLayout
