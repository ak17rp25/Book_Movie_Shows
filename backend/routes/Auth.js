const express = require('express');
const router = express.Router();
const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "This is My Secret Key";


//access token
//refresh token

//refreshtoken

//jwt token integration

//post end point url
//end point method
router.post("/register",async(req,res)=>{
    const name = req?.body?.formData?.name;
    const { mobileno, password } = req.body.formData;
    console.log(name,mobileno,password);

    //succesfully secured our password
    const isUserAlreadyExist = await User.findOne({mobileno});
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //10 digit generate 
    //random generated string()
    console.log("Salt Data is" + salt);
    if(isUserAlreadyExist){
        return res.status(400).json({ error: "User Already Exist Please SignUp" });
    }
    const result = await User.create({
        name:name,
        mobileno: mobileno,
        password: hashedPassword,
        isAdmin:true
    });
  return res.status(200).json({ msg: "User Created" });
})

router.post("/login",async(req,res)=>{
    const {mobileno,password} = req.body.formData;

    const isUserAlreadyExist = await User.findOne({mobileno});
    if(isUserAlreadyExist){
        const isMatch = await bcrypt.compare(password, isUserAlreadyExist.password);
        if(isMatch){
            return res.status(200).json({ msg: "User Found" });
        }
       
    }
    return res.status(400).json({ error: "User Doesnt Exist Please Register First" });

})

module.exports = router;