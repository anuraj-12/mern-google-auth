import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Stores/auth-provider";

const Logout = () => {
  const navigate = useNavigate();
  const { userLogout } = useAuth();

  useEffect(() => {
    userLogout();
    navigate("/");
  }, []);
};

export default Logout;
