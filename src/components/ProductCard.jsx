import React from 'react'

function ProductCard({image,shop, name, oldPrice, finalPrice}) {
  return (
    <div>
        <div>
            <img src={image} alt="" />
        </div>
        <div className='px-3 mt-2 font-semibold'>
            <div className='flex justify-between'>
                <p>{shop}</p>
                <p>💗</p>
            </div>
            <p>{name}</p>
            <p className='text-red-500'>
                $ {finalPrice} 
                <span className='text-gray-600 line-through'>$ {oldPrice}</span> 
            </p>
        </div>
    </div>
  )
}

export default ProductCard