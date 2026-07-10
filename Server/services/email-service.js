import nodemailer from "nodemailer"
import { env } from "../config/env.js"


const transportor =  nodemailer.createTransport({
  service:'gmail',
  auth:{
    user:env.USER_EMAIL,
    pass:env.USER_PASS
  }
})


export const OTPSend = async (email, otp) =>{
  const sendEmail =  await transportor.sendMail({
    from :env.USER_EMAIL,
    to:email,
    subject:"Forget password OTP",
    text:`Your OTP is:${otp}`
  })

}
