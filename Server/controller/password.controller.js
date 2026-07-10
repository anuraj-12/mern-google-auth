import { env } from "../config/env.js";
import bcrypt from "bcryptjs";
import { User } from "../models/userSchema.js";
import { OTPSend } from "../services/email-service.js";

const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000);
};

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const otp = generateOTP();

    user.restOtp = otp;
    user.expireOtp = Date.now() + 5 * 60 * 1000;
    await user.save();

    await OTPSend(email, otp);
    return res
      .status(201)
      .json({ messge: "OTP send Successfully.Please check your gmail" });
  } catch (error) {
    return res.status(401).json({ message: error.messsge });
    console.log(error);
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;
    console.log(otp)
    const user = await User.findOne({ restOtp: otp });

    if (!user) {
      return res.status(401).json({ message: "Invalid OTP" });
    }
    if (user.expireOtp < Date.now()) {
      return res.status(401).json({ message: "OTP Expired" });
    }

    return res.status(201).json({ message: "OTP verify successfully" });
  } catch (error) {
    return res.status(401).json({ message: error.message });
    console.log(error);
  }
};

export const changePassword = async (req, res) => {
  try {
    const { email, newpassword, confirmpassword  } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    if (newpassword !== confirmpassword) {
      return res.status(401).json({ message: "password doesnot match" });
    }
    if (user.expireOtp < Date.now()) {
      return res.status(401).json({ message: "OTP Expired" });
    }

    const hashpassword = await bcrypt.hash(newpassword, 12);
    user.password = hashpassword;
    user.restOtp = null;
    user.expireOtp = null;

    await user.save();

    return res.status(201).json({ message: "Your password change sucessfully" });
  } catch (error) {
    console.log(error);
  }
};
