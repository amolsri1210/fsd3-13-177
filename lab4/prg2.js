import express from 'express'
import path from 'path'
import { fileURLToPath } from "node:url"
const app=express();
//request goes here 
const filename=fileURLToPath(import.meta.url);
const dirname=path.dirname(filename)
app.get("/",(req,res)=>{
    res.sendFile(path.join(dirname,"htmlpages","index.html"));
});
app.get("/about",(req,res)=>{
    res.sendFile(path.join(dirname,"htmlpages","about.html"));
});
app.use((req,res)=>{
    res.status(404).send("page not found");
})
app.listen(4444,()=>console.log("prg2 is running at 4444"));
