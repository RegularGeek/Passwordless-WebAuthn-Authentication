const express=require("express");
const helmet=require("helmet");
const app=express();
app.use(helmet());
app.use(express.json());
app.use(express.static("public"));
app.get("/health",(req,res)=>res.json({status:"ok"}));
app.listen(3000,()=>console.log("Running"));