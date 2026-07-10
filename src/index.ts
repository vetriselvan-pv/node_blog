import dotenv from "dotenv";
import express, { json, urlencoded } from "express";

dotenv.config();

const app = express();

app.use(json({ limit : "100mb" }));
app.use(urlencoded({limit : "100mb" , extended : true}));

app.listen("8080",()=>{
    console.log("application started")
});


