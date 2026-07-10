import { use, useState } from "react";
import { NavLink , useNavigate } from "react-router-dom";
import {toast} from "react-toastify"

const SendOtp = () => {

  const [user , setUser]  = useState({
    email:""

  })
  const navigate = useNavigate()

  const handleChange = (e) =>{
    let name = e.target.name
    let value = e.target.value
    setUser({
      ...user,
      [name]:value
    })

  }

  const handleSubmit = async(e) =>{

    e.preventDefault();
    
    try {
      const resposne = await fetch("http://localhost:3000/sendotp", {
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(user)
      });

      const data  = await resposne.json()
      if(resposne.ok){
        toast.success(data.message)
        navigate("/verify");
      }
      else{
        toast.error(data.error)
      }

    } catch (error) {
      console.log(error) 
    }
  }

  return (
    <section className="OTP-section">
      <h2>Enter your email address</h2>
      <form method="post" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          value={user.email}
        />
        <button type="submit"> Send </button>
        <NavLink to="/login"> Cancel </NavLink>
      </form>
    </section>
  );
};

export default SendOtp;
