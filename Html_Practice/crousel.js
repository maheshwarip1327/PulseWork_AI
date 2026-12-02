let ml=0;

/*setTimeout(()=>{
    console.log("Power Fail")
    console.log("Power On")
},2000)*/

let Sunny = document.getElementById("parent");
/*Sunny.style.marginLeft="-400%"*/

setInterval(()=>{
     Sunny.style.marginLeft=-ml+"%";
     Sunny.style.transition="2s";
     ml=ml+100;
     setTimeout(()=>{
        if(ml>400){
       Sunny.style.marginLeft=0;
       ml=100;
       Sunny.style.transition="0s";
     }
     },1500)
     
},2000)