require('dotenv').config();
const express =require('express');
const app = express();
//---------------------------------------------------------------------------------------------------
const {adminRouter} = require('./routes/admin');
const {userRouter} = require('./route/user');
const {courseRouter} = require('.route/course');
//------------------------------------------------------------------------------------------------------
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'nikunjsecretkey'
const mongoose = require('mongoose');

app.use(express.json());

//------------------------------------------------------------------------------------------------------------

app.use('user',userRouter);
app.use('course', courseRouter);      
app.use('admin',adminRouter);

async function main(){
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000,function(){
    console.log('server started');
});   
}
