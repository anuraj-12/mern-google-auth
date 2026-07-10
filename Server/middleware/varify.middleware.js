import {User} from "../models/userSchema.js"
import jwt from "jsonwebtoken"
import {env} from "../config/env.js"

export const authMiddleware = async( req , res ,next) =>{
  try {

    const authHeader = req.header ("Authorization")
    if(!authHeader){
      return res.status(401).json({message:"Unathorized Token and http"})
    }

    const token = authHeader.split(" ")[1]

     const decoded = jwt.verify(token, env.ACCESS_TOKEN);

     const user =  await User.findOne({username:decoded.username}).select({password:0}) 
     req.user = user
     req.token = token 

     next()
    

  } catch (error) {
    console.log(error)
  }
}

