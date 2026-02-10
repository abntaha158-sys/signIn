import "../components/Formm/Formm.css"
import { Link, useNavigate } from "react-router-dom"
import Formm from "../components/Formm/Formm"
import { useEffect, useState } from "react"

const Login = () => {
    const [data , setData] = useState({})
    const navigate = useNavigate()

    useEffect(()=> {
        if (data.email) {
            fetch("https://vica.website/api/task-login" , {
                method : "POST" , 
                headers : {
                    "Accept" : "application/json",
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(data)
            })
            .then(res => res.json())
            .then(res => {
                localStorage.setItem("token", `Bearer ${res.token}`)
                navigate("/dashboard")
            })
            .catch(err => console.log(err)) 
        }
    } ,[data])

    const inputs = [
        { type:"email", placeholder:"Email", name:"email", label:"Email" },
        { type:"password", placeholder:"********", name:"password", label:"Password" }
    ]

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Sign In</h2>
                <p>Please enter your email and password to continue</p>

                <Formm
                    inputs={inputs}
                    submit="Sign In"
                    changeData={setData}
                />

                <p className="auth-link">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
