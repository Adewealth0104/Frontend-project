import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [form, setForm] = useState({
    Fname: "",
    Lname: "",
    email: "",
    phone: "",
    password: "",
    search: "",
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const login = (form) => {
    const loggedInUser = { email: form.email };

    setIsLoggedIn(true);
    setUser(loggedInUser);

    localStorage.setItem("user", JSON.stringify(loggedInUser));
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({...prevForm, [name]: value,})
  );
  };

  return (
    <GlobalContext.Provider
      value={{
        form,
        handleInputChange,
        isLoggedIn,
        user,
        login,
        logout,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
