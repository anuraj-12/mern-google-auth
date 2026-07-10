
import { z } from "zod";

export const userLogin =  z.object({
  
  email:z.string().email({message:"Invalid email address"}).refine((email)=> email.endsWith("@gmail.com"),{
    message:"Please Enter Validate Email"
  }),

  password:z.string().min(6 , {message:"Password must be at least 6 char"}).max(50,{message:"Password must not be at least more 50 chars"}  )
})

  export const singUp = userLogin.extend({
  username:z.string().min(3 , {message:"Name must be at least 3 char"}).max(50 , {message:"Name must not be more than 50 chars"})
})