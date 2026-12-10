import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export const ProductDetails = () => {

    const [productList, setProductList] = useState({})
    const {productId} = useParams()     // read dynamic parameter eg : /product/:productId   
    const navigate = useNavigate()

    useEffect(() => {

        async function getData() {
            const res = await fetch('https://fakestoreapi.com/products/' + productId)
            const data = await res.json()
            setProductList(data)
        }
        
        getData()
        
    },[])

    const handleAddToCart = () => {
        // Add product to Cart
        navigate('/CartPage')       //  logic navigation : once product added to cart mavigate to cartpage
    }

  return (
    <div>
        <h2>{productList?.title}</h2>
        <p>{productList?.description}</p>
        <p>{productList?.price}</p>
        <p>{productList?.rating?.rate}</p>
        <p>{productList?.tags}</p>
        <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  )
}
