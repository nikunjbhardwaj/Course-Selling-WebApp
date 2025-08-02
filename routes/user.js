const express = require('express');
const Router = express();
const userRouter = Router();
const { userModel } = require('../db');
const jwt = require('jsonwebtoken');
const JWT_USER_PASSWORD = require('../config');
const { userMiddleware } = require('../middleware/user');


userRouter.post('/signup', async (req, res) => {
    const { email, password, firstname, lastname } = req.body;    //todo : add zod validation and hash password using bcrypt library
    //todo put inside a try caatch block
    await userModel.create({
        username: username,
        password: password,
        firstname: firstname,
        lastname: lastname
    })
    res.json({
        message: 'signup sucessful'
    })
})

userRouter.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({
        email: email,
        password: password
    });
    if (user) {
        const token = jwt.sign({ id: user._id }, JWT_USER_SECRET);
        //todo cookie logic
        res.json({
            token: token
        }) 
    }
    else{
        res.status(404).json({ 
            message:'Incorrrect credentials'
        }) 
    }

})

userRouter.post('/course',userMiddleware, (req, res) => {

})

userRouter.get('/course/bulk', (req, res) => {

})


module.exports({
    userRouter: userRouter
})