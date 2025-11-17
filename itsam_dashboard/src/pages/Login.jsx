import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import { loggedInAtom, userAtom } from "../App";
import axios from "axios";
import { useState } from "react";

const Login = () => {
  const [loggedIn, setLoggedIn] = useAtom(loggedInAtom);
  const [user, setUser] = useAtom(userAtom);
  const [disabled, setDesabled] = useState(false);
  const [error, setError] = useState("");
  const [loading,setLoading] = useState(false)
  const navigator = useNavigate();

  const setSessionData = (data) => {
    const {id,fullname,superuser} = data
    sessionStorage.setItem("id",id)
    sessionStorage.setItem("fullname",fullname)
    sessionStorage.setItem("superuser",superuser)
  }

  const handleSubmit = async (event) => {
    setDesabled(true);
    setLoading(true)
    event.preventDefault();
    try {
      const data = new FormData(event.target);

      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post("https://itsam-backend.onrender.com/login", data, {
        headers: header,
      });

      const userData = response.data.data;

      setUser(userData);
      setLoggedIn(true);
      setDesabled(false);
      setLoading(false)
      setSessionData(userData)
      navigator("/");
    } catch (err) {
      if (typeof err === "string") {
        setError(err);
      } else {
        const errorFromServer = err.response.data.error;
        setError(errorFromServer);
      }
      setLoading(false)
      setDesabled(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-white">
      <form
        action=""
        method="post"
        className="w-[400px] p-10 bg-[rgb(0,0,30)] flex flex-col gap-2 rounded-lg"
        onSubmit={handleSubmit}
      >
        <h2 className="text-gray-50 font-bold mb-3">Login to procced</h2>
        <label htmlFor="name" className="text-gray-50">
          username
        </label>
        <input
          type="text"
          name="name"
          id="name"
          className="p-2 rounded-md w-full h-10 border-b-2 bg-gray-50 border-b-slate-950 text-slate-950"
        />
        <label htmlFor="password" className="text-gray-50">
          password
        </label>
        <input
          type="password"
          name="password"
          id="password"
          className="p-2 rounded-md w-full h-10 border-b-2 bg-gray-50 border-b-slate-950 text-slate-950"
        />
        <button
          disabled={disabled}
          type="submit"
          name="submit"
          className="mt-3 px-2 rounded-md w-full h-10 bg-gray-50 text-[rgb(0,0,30)] hover:bg-green-400 hover:text-[rgb(0,0,30)]"
        >
          login
        </button>
      </form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      <span className="text-red-400">{error}</span>
    </div>
  );
};

export default Login;
