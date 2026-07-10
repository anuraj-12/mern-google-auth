import { use, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const VerifyOtp = () => {
  const [user, setUser] = useState({
    otp1: "",
    otp2: "",
    otp3: "",
    otp4: "",
  });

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

    const otp = user.otp1 + user.otp2 + user.otp3 + user.otp4;
    console.log(otp)

    try {
      const resposne = await fetch("http://localhost:3000/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({otp}),
      });

      const data = await resposne.json();
      if (resposne.ok) {
        toast.success(data.message);
        navigate("/changePassword");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="OTP-section">
      <h2>Verify with otp </h2>
      <form method="post" onSubmit={handleSubmit} className="verfiOtp">

       <div className="otp">
        <input type="text" name="otp1"  onChange={handleChange} value={user.otp1} maxLength={1} required />
        <input type="text" name="otp2"  onChange={handleChange} value={user.otp2} maxLength={1} required />
        <input type="text" name="otp3"  onChange={handleChange} value={user.otp3} maxLength={1} required />
        <input type="text" name="otp4"  onChange={handleChange} value={user.otp4} maxLength={1} required />
       </div>
        <p> Didn't receive OTP?<NavLink to="/sentotp">Resend</NavLink></p>
        <button type="submit"> Submit </button>

      </form>
    </section>
  );
};

export default VerifyOtp;
