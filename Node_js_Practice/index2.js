let a=[66,44,33,44,55,44,987];
// let b = a.find((e)=>{
//     return e == 44;
// })

// let b = a.filter((e)=>{  filter return all the numebrs matching with the condition and return the array
//     return e == 44;
// })
//a.pop()  remove last element
//a.shift() remove first element  
//a.push(25) add element at last
//a.unshift(7775) add element at first
a.splice(1,1,18,19,20)  //it is used to add an element , modify and delete an element in any place
console.log(a)