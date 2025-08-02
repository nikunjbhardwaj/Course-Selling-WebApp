const express = require('express');
const Router = express();
const adminRouter = Router();
const {adminModel} = require("../db");
const jwt = require('require'); 
const JWT_ADMIN_PASSWORD = require('../config');
const { adminMiddleware } = require('../middleware/admin');

adminRouter.post('/signup',async (req,res)=>{
    const { email, password, firstname, lastname } = req.body;    //todo : add zod validation and hash password using bcrypt library
    //todo put inside a try catch block
    await adminModel.create({
        username: username,
        password: password,
        firstname: firstname,
        lastname: lastname
    })
    res.json({
        message: 'signup successful'
    })
})    


adminRouter.post('/signin',async (req,res)=>{
    const { username, password } = req.body;
    
        const user = await adminModel.findOne({
            email: email,
            password: password
        });
        if (user) {
            const token = jwt.sign({ id: admin._id }, JWT_ADMIN_SECRET);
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

adminRouter.post('/course',adminMiddleware,async(req,res)=>{                  //add course
        const{title,description,imgUrl,price} = req.body;
        await courseModel.create({
            title,description,imgUrl,price,creatorId  
        })
        res.json({
            message:"course created",
            courseId: course._id    

            })  
        })



adminRouter.put('/course',adminMiddleware,async(req,res)=>{                    //update course
    const adminId= req.userId;

    const{title,description,price,imgUrl, courseId} = req.body;

    const course = await courseModel.updateOne({
        _id : courseId,
        creatorId : adminId,
    },{
        title,description,imgUrl, price
    })
    res.json({
        message:"course updated",
        courseId: course._id
    })
    
})

adminRouter.get('/course/bulk',(req,res)=>{               //all admin courses
    
})


module.exports({
    adminRouter:adminRouter
});