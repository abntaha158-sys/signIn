import { useEffect, useState } from "react"
import axios from "axios"
import ItemCard from "../components/ItemCard/ItemCard"
import { Link } from "react-router-dom"


const ListItems = () => {
    const [items, setItems] = useState([])
    const [reload, setReload] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("token")

        axios.get("https://vica.website/api/items", {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
        }
        })
        .then(res => setItems(res.data))
        .catch(err => console.log(err))
    }, [reload])

    return (
        <div className="products-page">

        <div className="products-header">
            <h2>Manage Products</h2>
            <button className="add-btn"><Link to="/dashboard/add">+ Add Product</Link></button> 
        </div>

        <div className="table-card">
            <table className="products-table">
            <thead>
                <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Image</th>
                <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {items.map((item, index) => (
                <ItemCard
                    key={item.id}
                    item={item}
                    index={index}
                    setReload={setReload}
                />
                ))}
            </tbody>
            </table>
        </div>

        </div>
    )
}

export default ListItems
