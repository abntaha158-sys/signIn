import { FaRegEdit } from "react-icons/fa"
import { RiDeleteBin6Line } from "react-icons/ri"
import axios from "axios"
import "./ItemCard.css"
import { Link } from "react-router-dom"

const ItemCard = ({ item, index, setReload }) => {  
    const deleteItem = () => {
        const token = localStorage.getItem("token")
        axios.delete(`https://vica.website/api/items/${item.id}`, {
            headers: {
                Authorization: `Bearer ${token}`, 
                "Accept": "application/json"
            }
        })
        .then(res => {
            setReload(prev => !prev)
        })
        .catch(err => console.log(err)) 
    }

    return (
        <>
        <tr>
            <td>{index + 1}</td>  
            
            <td>{item.name}</td>
            
            <td>${item.price}</td>
            
            <td>
                {item.image_url && (
                    <img
                        src={item.image_url}
                        alt={item.name}
                        width="50"
                        style={{ borderRadius: "8px" }}
                    />
                )}
            </td>
            
            <td className="actions">
                <button className="edit-btn">
                    <Link to={`/dashboard/edit/${item.id}`}>
                        <FaRegEdit />
                    </Link>
                </button>
                
                <button className="delete-btn" onClick={deleteItem}>
                    <RiDeleteBin6Line />
                </button>
            </td>
        </tr>
        </>
    )
}

export default ItemCard