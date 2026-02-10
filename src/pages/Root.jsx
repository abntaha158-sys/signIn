import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar/Sidebar"
import Topbar from "../components/Topbar/Topbar"

const Root = () => {
    return (
        <div className="layout">
        <Sidebar />

        <div className="main">
            <Topbar />
            <div className="content">
            <Outlet />
            </div>
        </div>
        </div>
    )
}

export default Root
