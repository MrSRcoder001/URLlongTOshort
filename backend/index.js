import mongoose, { get } from "mongoose";
import express from "express";
import cors from 'cors';
import { url } from "./models/URL.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const main = async () => {
    await mongoose.connect('mongodb://localhost:27017/URLshortner');
}

app.post("/addURL",async(req,res)=>{

    const {websiteName,originalUrl,shortUrl}=req.body;
    const newURL=new url({
        websiteName:websiteName,
        originalUrl:originalUrl,
        shortUrl:shortUrl,
        createdAt:new Date()
    });
    await newURL.save();

    res.json({message:"URL added successfully"});
});

app.get("/:shortUrl",async(req,res)=>{
    try {
        const foundURL = await url.findOne({shortUrl: req.params.shortUrl});
        if(foundURL) {
            res.redirect(foundURL.originalUrl);
        } else {
            res.status(404).send("URL not found");
        }
    } catch (error) {
        res.status(500).send("Server error");
    }
})

main().then((res) => {
    console.log("mongodb connnedted successfully");

}).catch(err => console.log(err));
app.listen(8080, () => {
    console.log("server is running or port 8080");
});