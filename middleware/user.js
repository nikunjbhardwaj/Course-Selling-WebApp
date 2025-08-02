const jwt = require('jsonwebtoken');
const JWT_USER_PASSWORD = require('../config');

function userMiddleware(req,res,next){
    const token =req.headers.token;
    const decodedinfo = jwt.verify('token',JWT_USER_PASSWORD);

    if(decodedinfo){
        req.userId = decodedinfo.id;
        next()
    }
    else{
        res.json({
            message:'you are not signed in'
        });
    }
}

module.exports={
    userMiddleware:userMiddleware
}