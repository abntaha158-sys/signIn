import React, { useEffect, useState } from 'react'
import Formm from '../components/Formm/Formm'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddItem = () => {
    const [data , setData] = useState({})
    const navigate = useNavigate()
    useEffect(()=>{
        if (data.price) {
            axios.post("https://vica.website/api/items" , data , {
                headers : {
                    "Accept" : "application/json",
                    "Content-Type" : "multipart/form-data",
                    Authorization : localStorage.getItem("token")
                }
            })
            .then(res=>{
                navigate("/dashboard")
            })
            .catch(err => console.log(err))
        }
    } , [data])
    const inputs = [
        {
            type : "text" , 
            placeholder : "Product Name",
            name : "name" ,
            label : "Product Name"
        },
        {
            type : "number" , 
            placeholder : "price",
            name : "price" ,
            label : "Price"
        },
        {
            type : "file" ,
            name : "image"
        }
    ]
    return (
        <div>
            <h1>add item</h1>
            <Formm inputs={inputs} submit="Save" changeData={setData} />
        </div>
    )
}

export default AddItem