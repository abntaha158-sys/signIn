import "./Formm.css"
import { useState, useEffect } from "react"

const Formm = ({ inputs = [], submit, changeData }) => {
    const [formData, setFormData] = useState({})
    useEffect(() => {
        const initialData = {}
        inputs.forEach(input => {
            if (input.value !== undefined && input.type !== "file") {
                initialData[input.name] = input.value
            }
        })
        setFormData(initialData)
    }, [inputs])
    
    const handleSubmit = (e) => {
        e.preventDefault()
        if (changeData) {
            changeData(formData)
        }
    }
    
    return (
        <form onSubmit={handleSubmit}>
            {inputs.map((input, index) => (
                <div key={index}>
                    <label>{input?.label || input?.name || `Field ${index + 1}`}</label>
                    
                    {input.type === "file" ? (
                        <>
                            <input
                                type="file"
                                onChange={(e) => {
                                    const file = e.target.files[0]
                                    setFormData(prev => ({
                                        ...prev,
                                        [input.name]: file
                                    }))
                                }}
                            />
                            {input.value && (
                                <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
                                    <p>Current: {input.value.split('/').pop()}</p>
                                    <img 
                                        src={input.value} 
                                        alt="Current" 
                                        style={{ 
                                            width: '60px', 
                                            height: '60px',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                            )}
                        </>
                    ) : (
                        <input
                            type={input?.type || "text"}
                            placeholder={input?.placeholder || ""}
                            value={formData[input.name] || ""}
                            onChange={(e) => {
                                setFormData(prev => ({
                                    ...prev,
                                    [input.name]: e.target.value
                                }))
                            }}
                        />
                    )}
                </div>
            ))}
            
            <button  type="submit">{submit}</button>
        </form>
    )
}

export default Formm