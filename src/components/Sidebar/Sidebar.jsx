import { Link, useNavigate } from "react-router-dom"
import { CiClock2 } from "react-icons/ci";
import { MdOutlineWindow } from "react-icons/md";
import { IoPower } from "react-icons/io5";

import "./Sidebar.css"
import axios from "axios";

const Sidebar = () => {
  const navigate = useNavigate()
    const logout = () => {
        axios.post("https://vica.website/api/logout" , null , {
            headers : {
                Authorization : localStorage.getItem("token") ,
                "Accept" : "application/json"
            }
        })
        .then(res => {
            console.log(res.data) 
            localStorage.removeItem("token")
            navigate("/")
        })
    }
  return (
    <div className="sidebar">
      <h2 className="logo"><span>Dash</span>Stack</h2>

      
        
          <nav>
        <Link to="/dashboard">
          <CiClock2 /> Dashboard
        </Link>

        <Link to="/dashboard/products" className="active">
          <MdOutlineWindow /> Products
        </Link>
      </nav>

      <button onClick={logout} className="logout" >
        <IoPower /> Logout
      </button>
        </div>
      
    
  )
}

export default Sidebar
