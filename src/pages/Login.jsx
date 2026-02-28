import React, { useContext, useState } from "react";
import Background from "../layout/Background";
import InputComponent from "../components/InputComponent";
import Button from "../components/Button";
import { GlobalContext } from "../context/Globalcontext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LuLoader } from "react-icons/lu";

const Login = () => {
  const { form, handleInputChange, login } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const userLogin = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Email and password are required");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (form.email === "admin@gmail.com" && form.password === "5555") {
        login(form);
        toast.success("Login successful");
        navigate("/");
      } else {
        toast.error("Invalid email or password");
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <Background>
      <div className="h-[100vh] flex items-center">
        <div className=" px-16 bg-white rounded-lg mx-auto py-20">
          <form className="w-[350px] mx-auto" onSubmit={userLogin}>
            <h1 className="font-semibold text-center text-3xl pb-8">
              Welcome back
            </h1>

            <InputComponent
              type="email"
              placeholder="email"
              name="email"
              value={form.email}
              onChange={handleInputChange}
            />

            <InputComponent
              type="password"
              placeholder="password"
              name="password"
              value={form.password}
              onChange={handleInputChange}
            />

            <Button
              type="submit"
              disabled={!form.email || !form.password || isLoading}
              text={
                isLoading ? (
                  <LuLoader className="animate-spin mx-auto" />
                ) : (
                  "Log in"
                )
              }
              className="w-full text-white"
            />

            <p className="text-center pt-[18px]">
              Don't have an account?
              <Link to="/signup" className="text-[#347ad5]">
                {" "}
                Create Account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </Background>
  );
};

export default Login;
