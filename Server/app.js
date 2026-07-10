import express from "express"
import {env} from "./config/env.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import { authRouter } from "./routes/auth.routes.js"
import  {errorMiddleware}  from "./middleware/error-middleware.js"
import {userDB} from "./utils/db.js"
import "./config/passport.js"
import passport from "passport"


const app = express()
const PORT = env.PORT;

await userDB()

app.use(express.json());
app.use(cookieParser());

const corsOption = {
  origin:env.UI_URL,
  methods:"GET, POST, PUT, PATCH, DELETE",
  credentials:true
}



app.use(cors(corsOption));
app.use(passport.initialize())

app.use(authRouter)

app.use(errorMiddleware)
app.listen(PORT , () =>{
  console.log(`Server running on address http://localhost:${PORT}`)
})








