import jwt from "jsonwebtoken"
import { env } from "../config/env.js"


export const generateAccessToken = (user) =>{
  return jwt.sign({username:user.username , userID:user._id},
    env.ACCESS_TOKEN,
    {expiresIn:'10m'}

  )
}

export const generateRefreshToken = (user) =>{

  return jwt.sign({ userID: user._id },
    env.REFRESH_TOKEN,
    {expiresIn:'7d'}
  )
}