
export const errorMiddleware  =  (err , req, res, next) =>{
  
  const status = err.status || 500
  const message= err.message || "BACKEND ERROR"
  const extraMessage = "Please fill the detalis proparely"

  return res.status(status).json({ message, extraMessage});

  next()
}
