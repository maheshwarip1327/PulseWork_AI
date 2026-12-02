import React, { useEffect, useState } from 'react'
import Header from './Header';

function Products() {
    let [prod,setProd]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.products)
            setProd(res.products)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
    console.log(prod)
  return (
    <>
    <Header/>
    <h1>Products</h1>
    <div className="prod-container">
    {
        prod.map((ele,ind,arr)=>{
            return(
                <div className="prod-box" key={ele.id}>
                    <h2>{ele.title}</h2>
                    <img src={ele.images[0]} alt={ele.title} className="prod-img" />
                    <h3>Price: ₹{ele.price}</h3>
                    <h4>Category: {ele.category}</h4>
                    <h4>Description: {ele.description}</h4>
                    <h4></h4>
                </div>
            )
        })
    }
    </div>
    </>
  )
}

export default Products;