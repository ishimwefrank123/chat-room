const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User');
const cors = require('cors')
const jwt = require('jsonwebtoken');

dotenv.config();
mongoose.connect(process.env.MONGO_URL)
const jwtSecret = process.env.JWT_SECRET

const app = express()
app.use(express.json())
app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL
}))

app.get('/test', (req,res)=>{
  res.json('test Ok');
})

app.post('/register', async(req,res)=>{
  const {username,password} = req.body
  try{
    const createdUser = await User.create({username,password});
  jwt.sign({userId: createdUser._id},jwtSecret,{},(err, token) =>{
    if(err) throw err;
    res.cookie('token', token);
  })
  }catch(err){
    if(err) throw err;
    res.status(500).json('error');
  }
})

app.listen(4040)
