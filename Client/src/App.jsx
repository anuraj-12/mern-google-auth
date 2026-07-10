import { BrowserRouter, Routes, Route } from "react-router-dom";
import SuccessLogin from "./pages/SuccessLogin";
import Home from "./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login";
import Register from "./pages/Register"
import Services from "./pages/Services"
import PasswordChange from "./pages/PasswordChange";
import SendOtp from "./pages/SendOtp"
import VerifyOtp from "./pages/VerifyOtp";
import Header from "./components/Header";
import Logout from "./pages/Logout"
import Error from "./pages/Error"
const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Services />} />
        <Route path="/sentotp" element={<SendOtp />} />
        <Route path="/verify" element={<VerifyOtp />} />

        <Route path="/changePassword" element={<PasswordChange />} />

        <Route path="/success-login" element={<SuccessLogin />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
