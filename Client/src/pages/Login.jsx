import { useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../Stores/auth-provider";
import { FcGoogle } from "react-icons/fc";
import "./login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { storeToken } = useAuth();
  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(user),
        credentials: "include",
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

  return (
    <div className="login-section">
      <h2 className="head">Sign in to Continue</h2>
      <form method="post" onSubmit={handleSubmit}>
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

        <div className="forgetpassword">
          <NavLink to="/sentotp" className="forget-password">
            Forget Password
          </NavLink>
        </div>

        <button type="submit" className="btn">
          Login
        </button>

        <p className="para">
          you don't have acocunt?
          <NavLink to="/register" className="register">
            register
          </NavLink>
        </p>
      </form>

      <button className="button">
        <span>
          <FcGoogle className="icon" />
        </span>
        Login with google
      </button>
    </div>
  );
};

export default Login;
