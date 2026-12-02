import React, { useEffect, useState } from 'react'
import Header from './Header';

function Recipes() {
    let [food,setFood]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{ 
            return data.json();
        })
        .then((res)=>{
            console.log(res.recipes)
            setFood(res.recipes)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
    console.log(food)
  return (
    <>
    <Header/>
    <h1>Recipes</h1>
    <div className="food-container">
   
    {
        food.map((ele,ind,arr)=>{
            return(
                <>
                <div className="food-box" key={ele.id}>
                <h2>{ele.name}</h2>
                <img src={ele.image} alt={ele.name} className="img" />
                <h4>Rating: {ele.rating}</h4>
                <h4>Preparation Time: {ele.prepTimeMinutes}</h4>
                <h4>Ingredients: {ele.ingredients.join(", ")}</h4>
                <h4>Instructions: {ele.instructions.join(" ")}</h4>
                </div>
                </>
            )
        })
    }
    </div>
    </>
  )
}

export default Recipes;