import { useEffect, useState } from "react"
import Header from "./Header";

function Gallery() {
    let [photo,setPhoto]= useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/photos?_limit=100")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res)
            setPhoto(res)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
    console.log(photo)
  return (
    <>
    <Header/>
    <h1>Gallery</h1>
    <div className="gallery-container">
    {
        photo.map((ele,ind)=>{
                return(
                    <div className="gallery-card" key={ele.id}>
                        <img src={ele.thumbnailUrl} alt={ele.title} />
                        <p>{ele.title}</p>
                    </div>
                )
        })
    }
    </div>
    </>
  )
}

export default Gallery