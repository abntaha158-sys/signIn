import { Outlet } from "react-router-dom"
import Sidebar from "../Sidebar/Sidebar"
import Topbar from "../Topbar/Topbar"
import "./Layout.css"

const Layout = () => {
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

export default Layout
