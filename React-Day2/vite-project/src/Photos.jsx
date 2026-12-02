import { useEffect, useState } from 'react';
import GridMotion from './GridMotion';
import axios from 'axios';
import Header from './Header';

function Photos() {
    let [items,setItems]=useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/photos?_limit=200")
        .then((data)=>{
            let pics=data.data.map((e)=>e.url)
            setItems(pics)
            console.log(pics);
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
  return (
    <>
    <Header/>
    <h1>Photos</h1>

  <div style={{ position: 'relative', width: '100%', height: 600 }}>
    {
        items.length>0 ? 

  <GridMotion
    items={items}
    rows={10}
    aspectRatio={1.33}
    gap={16}
    radius={14}
    angle={-12}
    tilt={0}
    speed={24}
    direction="alternate"
    parallax={0.5}
    spotlight={0.6}
    dim={0.35}
    fade={0.5}
    grayscale={false}
  />
  :
<h2>Loading Pics</h2>
}
</div>
    </>
  )
}

export default Photos;