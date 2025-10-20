import express from "express";
import axios from "axios";
import cron from "node-cron";

const app = express();


const BACKEND_URLS = [
    "https://data-vault-server-c8wv.onrender.com/health",
];


cron.schedule("*/10 * * * *", async () => {
    console.log("Cron started: Pinging all services...");
    for(const url of BACKEND_URLS){
        try{
            const res = await axios.get(url);
            console.log(`[PINGED] ${url} — Status: ${res.status}`);
        } 
        catch(error){
            console.log(`[ERROR] ${url}:`, error.message);
        }
    }
});


app.get("/", (req, res) =>{
    res.send("Ping service is running");
});


const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
});
