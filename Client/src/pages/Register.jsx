import { useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Stores/auth-provider";
import { FcGoogle } from "react-icons/fc";
import "./login.css";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    username:"",
    email: "",
    password: "",
  });
  const [isLoading ,setIsloading] = useState(false)
 
  const navigate = useNavigate();
  const { storeToken } = useAuth();
  const handleChange = (e) => {
    let name = e.target.name
    let value = e.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(user),
        
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        storeToken(data.accessToken);
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
const apiurl = import.meta.env.VITE_API_URL;

  const handleGoogleLogin = () =>{
    try {
      setIsloading(true)
      const googleLogin = (`${apiurl}/google`)
        window.location.href = googleLogin;
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className="login-section">
      <h2 className="head"> Register to Continue</h2>
      <form method="post" onSubmit={handleSubmit}>
        <div className="username">
          <input
            type="text"
            name="username"
            placeholder="Your FullName"
            value={user.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="email">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="password">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="eye-password"
          >
            {showPassword ? <FaEyeSlash /> : <FaRegEye />}
          </span>
        </div>
        <button type="submit" className="btn">
          Register
        </button>
      </form>
      <button className="buttons" onClick={handleGoogleLogin}>
        <span>
          <FcGoogle className="icon" />
        </span>
        Login with google
      </button>
    </div>
  );
};

export default Register;
