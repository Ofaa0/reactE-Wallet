import { useRef } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { usersInSystem } from "../store/store";

export default function LoginPage() {
  const emailInp = useRef();
  const passInp = useRef();
  const navigate = useNavigate();
  const {users}=usersInSystem();
  const logIn = (e) => {
    e.preventDefault();
    const currentUser = users.find((el) => {
      return (
        el.email === emailInp.current.value.toLowerCase() &&
        el.password == passInp.current.value
      );
    });
    if (currentUser) {
      localStorage.setItem("loggedUser",JSON.stringify(emailInp.current.value.toLowerCase()))
      navigate("/");
      toast.success("You are here");
      localStorage.setItem("currentUser",JSON.stringify(currentUser))
    } else {
      toast.error("You are not here");
    }
  };

  return (
    <div className="flex justify-center w-full h-[100vh]">
      <div className="container flex justify-center items-center">
        <form
          className="box bg-white shadow-2xl rounded-2xl p-4 flex flex-col items-center gap-4"
          onSubmit={logIn}
        >
          <h1 className="text-gray-800 text-4xl">
            Welcome Back, Let's Log in
          </h1>
          <label htmlFor="email" className="text-gray-800 w-full ">
            Email :
            <br />
            <input
              id="email"
              ref={emailInp}
              type="email"
              className="input input-info w-full text-white py-2"
              placeholder="Email"
            />
          </label>
          <label htmlFor="password" className="text-gray-800 w-full ">
            Password :
            <br />
            <input
              id="password"
              ref={passInp}
              type="password"
              className="input input-info w-full text-white py-2"
              placeholder="Password"
            />
          </label>
          <button type="submit" className="btn btn-success w-full text-2xl">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
