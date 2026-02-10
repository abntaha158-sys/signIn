import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Formm from "../components/Formm/Formm"

const EditItem = () => {
    const [item, setItem] = useState(null)
    const params = useParams()
    const navigate = useNavigate()
    
    useEffect(() => {
        axios.get(`https://vica.website/api/items/${params.id}`, {
            headers: {
                Authorization: localStorage.getItem("token"),
                "Accept": "application/json"
            }
        })
        .then(res => setItem(res.data))
        .catch(err => console.log(err))
    }, [params.id])
    
    const inputs = item ? [
        {
            type: "text",
            placeholder: "Product Name",
            name: "name",
            label: "Product Name",
            value: item.name
        },
        {
            type: "number",
            placeholder: "Price",
            name: "price",
            label: "Price",
            value: item.price
        },
        {
            type: "file",
            name: "image",
            label: "Product Image",
            value: item.image_url 
        }
    ] : []
    
    const handleSubmit = (formData) => {
        const submitData = new FormData()
        submitData.append('name', formData.name || item.name)
        submitData.append('price', formData.price || item.price)
        
        if (formData.image instanceof File) {
            submitData.append('image', formData.image)
        }
        
        submitData.append('_method', 'PUT')
        
        axios.post(`https://vica.website/api/items/${params.id}`, submitData, {
            headers: {
                "Accept": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        })
        .then(res => {
            alert("Product updated successfully!")
            navigate("/dashboard")
        })
        .catch(err => {
            console.log(err)
            alert("Error updating product!")
        })
    }
    
    return (
        <div>
            <h1>Edit Product</h1>
            {item ? (
                <Formm 
                    inputs={inputs} 
                    submit="Save" 
                    changeData={handleSubmit} 
                />
            ) : (
                <p>Loading product data...</p>
            )}
        </div>
    )
}

export default EditItem