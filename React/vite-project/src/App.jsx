import Mobiles from "./components/Mobiles";
import Watches from "./components/Watches";
import { useState } from "react";


function App(){

  let[student,setStudent]=useState("Raj");
  let[age,setAge]=useState(18);
  
  
  let name="Mahi";
  function Change(){
    setStudent("Munees");
    name="Raji";
    console.log(name)
  }

  let a=17
  function change(){
    setAge(19);
    a=15;
    console.log(a)
  }
  return(
    <>
    <h1>{student}</h1>
    <h1>{name}</h1>
    <button onClick={Change}>Change Name</button>
    <h1>{age}</h1>
    <h1>{a}</h1>
    <button onClick={change}>Change Age</button>
    </>
  )
}

export default App;