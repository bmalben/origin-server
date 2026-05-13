require('dotenv').config()


const express=require('express')
const mongoose = require('mongoose');
const cors =require('cors')
const router=require('./Router/router')

const movieApp =express()
require('./DB/connection')

movieApp.use(cors())
movieApp.use(express.json())

movieApp.use(router)
const PORT= 3000 || process.env.PORT

movieApp.listen(PORT,()=>{
    console.log(`Movie-App started running at ${PORT}`);
    
})

movieApp.get('/',(req, res)=>{
    res.send(
        '<h3>Movie application start running and waiting for the client request...</h3>'
    )
})