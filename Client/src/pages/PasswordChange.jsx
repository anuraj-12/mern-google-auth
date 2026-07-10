  import { use, useState } from "react";
  import { NavLink, useNavigate } from "react-router-dom";
  import { toast } from "react-toastify";
  import { FaEye } from "react-icons/fa";
  import { FaEyeSlash } from "react-icons/fa";

  const PasswordChange = () => {
    const [user, setUser] = useState({
      email: "",
      newpassword:"",
      confirmpassword:""
    });


    const [showPassword, setShowPassword] = useState(false);
    const [showPassword1, setShowPassword1] = useState(false);

    const navigate = useNavigate();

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
        const resposne = await fetch("http://localhost:3000/changePassword", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        });

        const data = await resposne.json();
        if (resposne.ok) {

          toast.success(data.message);
          navigate("/login");
          
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        console.log(error);
      }
    };



    return (
      <section className="OTP-section">
        <h2>Enter your email address</h2>
        <form method="post" onSubmit={handleSubmit}>
          <div className="email">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              value={user.email}
            />
          </div>
          <div className="newPassword">
            <input
              type={showPassword1 ? "text" : "password"}
              name="newpassword"
              placeholder="New Password"
              onChange={handleChange}
              value={user.newpassword}
            />
            <span onClick={() => setShowPassword1(!showPassword1)}>
              {showPassword1 ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>


          <div className="email">
            <input
              type={showPassword ? "text" : "password"}
              name="confirmpassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              value={user.confirmpassword}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit"> Send </button>
          <NavLink to="/login"> Cancel </NavLink>
        </form>
      </section>
    );
  };

  export default PasswordChange;
