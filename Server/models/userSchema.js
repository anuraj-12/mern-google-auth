import {model , Schema} from "mongoose"

const userSchema =  new Schema ({

  googleId:{
    type:String,
    unique:true
  },

  username:{
    type:String,
    required:true
  },

   email:{
    type:String,
    required:true
  },

   password:{
    type:String,
  },
  
  profile:String,
  restOtp:String,
  expireOtp:Date

},
 {
  timestamps:true

 })



 export const User = model("User" , userSchema)