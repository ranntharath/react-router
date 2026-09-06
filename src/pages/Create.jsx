import { useState } from "react"

function Create(){

    const [productData, setProductData] = useState({
        name: "",
        shop: "",
        basePrice: 0,
        finalPrice: 0,
        image: ""
    
    })

    function handleinputChange(e){
        setProductData({...productData, [e.target.name]:e.target.value})
    }

    console.log(productData)
    async function handleCreateProduct(e){
        e.preventDefault()
        const res = await fetch("http://localhost:8000/products",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: productData.name,
                shop: productData.shop,
                basePrice: Number(productData.basePrice),
                finalPrice: Number(productData.finalPrice),
                image: productData.image
            })
        })
        const data = await res.json()
        
    }
    

    return (
        <>
            <form onSubmit={handleCreateProduct} className="w-200  p-10 mt-10 mx-auto border rounded-md">
                <h2 className="text-2xl font-semibold">Create New Product</h2>
                <div className="flex flex-col">
                    <label htmlFor="name">Name</label>
                    <input onChange={handleinputChange}   className="border border-gray-200 p-2 focus:outline  focus:outline-blue-300" type="text" name="name" id="name" />
                
                </div>

                <div className="flex flex-col">
                    <label htmlFor="shop">Shop</label>
                    <input onChange={handleinputChange} className="border border-gray-200 p-2 focus:outline  focus:outline-blue-300" type="text" name="shop" id="shop" />
                
                </div>
                <div className="flex flex-col">
                    <label htmlFor="basePrice">base Price</label>
                    <input onChange={handleinputChange} className="border border-gray-200 p-2 focus:outline  focus:outline-blue-300" type="number" name="basePrice" id="basePrice" />
                
                </div>
                <div className="flex flex-col">
                    <label htmlFor="finalPrice">    Final Price</label>
                    <input  onChange={handleinputChange} className="border border-gray-200 p-2 focus:outline  focus:outline-blue-300" type="number" name="finalPrice" id="finalPrice" />
                
                </div>
                <div className="flex flex-col">
                    <label htmlFor="image">Image</label>
                    <input onChange={handleinputChange} className="border border-gray-200 p-2 focus:outline  focus:outline-blue-300" type="number" name="image" id="image" />
                
                </div>
                <button  className="bg-purple-500 w-full p-2 mt-4">Create</button>
                
            </form>
        </>
    )

}

export default Create