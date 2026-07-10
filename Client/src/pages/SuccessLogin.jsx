import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SuccessLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('accesss_token');
      console.log("token:",token);

      if (!token) {
        navigate("/login");
        return;
      }

      localStorage.setItem("token", token);

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        console.log(data);

        navigate("/", { replace: true });
      } catch (error) {
        console.error(error);
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  return <h1>Logging in...</h1>;
};

export default SuccessLogin;
