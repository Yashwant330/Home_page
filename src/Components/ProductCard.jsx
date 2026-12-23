import React from 'react'

const ProductCard = ({product,deleteProduct}) => {
  
    console.log("product rendering");
    
    
  return (
   <div className="w-[15%] border-4 border-red-500 bg-gray-200 p-4 rounded-xl flex flex-col gap-4">
        <div className='w-full h-[60%] '>
      <img className='w-full h-50 object-cover rounded-xl '  
      src={product.image}/>
    </div>
    <div className='text-2xl'>
        <p>{product.title}</p>
        <p className='text-2xl text-green-500 font-bold'>{product.price}</p>
        <p>{product.category}</p>
    </div>
    <button onClick={()=>
      deleteProduct(product.id)
      
    }
    className='px-4 py-2 text-white bg-red-700 rounded-xl'>Remove</button>
    </div>
  )
}

export default ProductCard
