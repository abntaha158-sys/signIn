import "../components/Formm/Formm.css"
import { Link, useNavigate } from "react-router-dom"
import Formm from "../components/Formm/Formm"
import { useEffect, useState } from "react"
import axios from "axios"

const SignUp = () => {
    const [data , setData] = useState({})
    const navigate = useNavigate()
    useEffect (()=> {
        if (data.first_name){
            axios.post("https://vica.website/api/register" , data , {
                headers : {
                    "Accept" : "application/json",
                    "Content-Type" : "multipart/form-data"
                }
            })
            .then(res => {
            localStorage.setItem("token", `Bearer ${res.data.token}`)
            navigate("/dashboard")
        })
        .catch(err => console.log(err))
        }
    } , [data])

    const inputs = [
        {
            type : "text" , 
            placeholder : "first name",
            name : "first_name",
            label : "first name"
        },
        {
            type : "text" , 
            placeholder : "last name",
            name : "last_name",
            label : "last name"
        },
        {
            type : "text" , 
            placeholder : "user name",
            name : "user_name",
            label : "user name"
        },
        {
            type : "email" , 
            placeholder : "example@gmaol.com",
            name : "email",
            label : "email"
        },
        {
            type : "password" , 
            placeholder : "++++++++++",
            name : "password",
            label : "password"
        },
        {
            type : "password" , 
            placeholder : "++++++++++",
            name : "password_confirmation",
            label : "Confirm"
        },
        {
            type : "file" ,
            name : "profile_image",
            label : "Profile Image"
        }
    ]
    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Sign Up</h2>
                <p>Create a account to continue</p>

                <Formm
                    inputs={inputs}
                    submit="Sign Up"
                    changeData={setData}
                />

                <p className="auth-link">Already have an account? <Link to="/">Sign In</Link>
                </p>
            </div>
        </div>
    )
}

export default SignUp
