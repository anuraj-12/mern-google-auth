import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);

  const storeToken = (serverToken) => {
    setToken(serverToken);
  };

  const refresh = async () => {
    try {
      const response = await fetch("http://localhost:3000/refresh", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        setToken(data.newAccessToken);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const userAuthentication = async () => {
    try {
      const response = await fetch("http://localhost:3000/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },

        credentials: "include",
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        setUser(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (token) {
      userAuthentication();
    }
  }, [token]);

  const isLoggedin = !!token;

  const userLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        setToken("");
        setUser(null);

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        storeToken,
        userAuthentication,
        userLogout,
        token,
        user,
        isLoggedin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
