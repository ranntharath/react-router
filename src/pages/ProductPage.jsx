import React from 'react'
import ProductCard from '../components/ProductCard'
import { NavLink } from 'react-router-dom'

export const products = [
        {
            id: 1,
            name: "Graphic Crop Tee",
            shop: "TEN11",
            basePrice: 15.95,
            finalPrice: 10.56,
            image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/22226022059/PTAK0009-cr-450x672.jpg"
        },
        {
            id: 2,
            name: "Graphic Printed T-Shirt",
            shop: "TEN11",
            basePrice: 13.95,
            finalPrice: 11.56,
            image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/21226021673/PTAK0044-cr-450x672.jpg"
        },
         {
            id: 3,
            name: "Spaghetti Strap Mini Dress",
            shop: "TEN11",
            basePrice: 13.95,
            finalPrice: 11.56,
            image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-17/22226022410/PTAK0408-cr-450x672.jpg"
        }
    ]

function ProductPage() {


  return (
    <div>
        <p>Products</p>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>

            {/* card */}

            {
                products.map(pro=>{
                    return <NavLink key={pro.id} to={`/product/${pro.id}`}>
                        <ProductCard  
                        image={pro.image}
                        shop={pro.shop}
                        name={pro.name}
                        oldPrice={pro.basePrice}   
                        finalPrice={pro.finalPrice}
                    />

                    </NavLink>
                })

            }
        </div>

    </div>
  )
}

export default ProductPage