import jwt, { decode } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env } from "../config/env.js";
import { User } from "../models/userSchema.js";
import { generateAccessToken } from "../utils/generateToken.js";
import { generateRefreshToken } from "../utils/generateToken.js";

export const userRegister = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(401).json({ message: "Email already exist" });
    }
    const hashPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hashPassword });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie("token", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Register successfully",
      accessToken,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
    // next(error)
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(401).json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(password, userExist.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(userExist);
    const refreshToken = generateRefreshToken(userExist);

    res.cookie("token", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Login sucessfully",
      accessToken,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
    console.log(error);
  }
};



export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.token;
    if (!refreshToken) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    jwt.verify(refreshToken, env.REFRESH_TOKEN, async (error, decoded) => {
      if (error) {
        return res.status(403).json({ message: "forbidden" });
      }

      const user = await User.findById( decoded.userID );
      
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      const newAccessToken = generateAccessToken(user);
      return res
        .status(201)
        .json({ message: "verfiy Refresh token ", newAccessToken });
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export const userLogout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
  });

  return res.status(201).json({message:"Logout Successfully"})
};


export const googleCallback = async(req,res)=>{
  try {

    const user =  req.user 
    console.log("req.user =", req.user);

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user)
     
    user.refreshToken = refreshToken

     await user.save()
     console.log(typeof user.save);

     
    res.cookie("token" ,refreshToken  ,{
      httpOnly:true,
      sameSite:'lax',
      maxAge:7*24*60*60*1000
    })

    res.redirect(`${env.UI_URL}/success-login?accesss_token=${accessToken}`);
    
  } catch (error) {
    console.log(error)
    return res.status(500).json({message:"Internal server error during login "})
  }
}

export const Users = (req,res) =>{
  const user =  req.user
  return (res.status(201).json(user));
}
