const http = require('http');
const fs = require('fs');
const url = require('url');
http.createServer((req,res)=>{
    //console.log("You Got a Request")
    // res.end("Welcome to My server")
    // console.log(req.url,req.method)
    let parsedUrl = url.parse(req.url,true);
    let id = parsedUrl.query.id;
    console.log(id)
    console.log(parsedUrl.pathname)
    if(req.url==="/recipes" && req.method==="GET" && id===undefined){
        res.end(fs.readFileSync("recipes.json","utf-8"))
    }
    else if(req.url==="/recipes" && req.method==="POST"){
        let upd=""
        req.on("data",(chunk)=>{
            upd=upd+chunk
        })
        req.on("end",()=>{
            let recipe = fs.readFileSync("recipes.json","utf-8")
            let aob=JSON.parse(recipe)
            let newRecipe=JSON.parse(upd)
            aob.push(newRecipe)
            fs.writeFile("recipes.json",JSON.stringify(aob),(err,data)=>{
                if(!err){
                    res.end("Recipe added successfully")
                }
                else{
                    res.end(err)
                }
            })
        })
    }
    
    else if(parsedUrl.pathname==="/recipes" && req.method === "GET" && id!==undefined){
       let rec = fs.readFileSync("recipes.json","utf-8")
       let aob=JSON.parse(rec)
       let foundData = aob.find((e)=> {
        return e.id == id;
       })
       if(foundData){
        res.end(JSON.stringify(foundData))
       }
       else{
        res.end("Product Not Found")
       }
    }
    
})
.listen(7175)