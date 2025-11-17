import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FaTrash } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import { MdOutlineVerified } from "react-icons/md";
import { useAtom } from "jotai";
import { loggedInAtom, userAtom } from "../App";
import { Form, Input, Label } from "reactstrap";

const Settings = () => {
  const [loading, setLoading] = useState(false);
  const [adminData, setAdminData] = useState({});
  const [error, setError] = useState("");
  const [superUser, setSuperUser] = useState(false);
  const [user] = useAtom(userAtom);
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  const adminid = user.id;

  const getAdmin = async () => {
    try {
      setLoading(true);
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(
        `https://itsam-backend.onrender.com/admins/${adminid}`,
        {
          headers: header,
        }
      );

      if (response.data.data.superuser === "true") {
        setSuperUser(true);
      } else {
        setSuperUser(false);
      }
      setAdminData(response.data.data);
      setLoading(false);
    } catch (err) {
      setError("failed to get admin");
      setLoading(false);
      console.log(err);
    }
  };

  const updateAdmin = async(event) => {
    event.preventDefault()
    try{
      setLoading(true)
      const data = new FormData(event.target)

    const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/admins/${adminid}`,
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setError("admin updated successful")
    }catch(err){
      console.log(err)
      setError("failed to update the admin")
    }
  }

  const updatePassword = async(event) => {
    event.preventDefault()
    try{
      setLoading(true)
      const data = new FormData(event.target)

    const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/admins/password/${adminid}`,
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setError("password updated successful")
    }catch(err){
      console.log(err)
      setError("failed to change the password, double if passwords match")
    }
  }

  const updateProfile = async(event) => {
    event.preventDefault()
    try{
      setLoading(true)
      const data = new FormData(event.target)

    const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/admins/profile/${adminid}`,
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setError("profile picture updated successful")
    }catch(err){
      console.log(err)
      setError("failed to update the profile")
    }
  }

  useEffect(() => {
    if(!loggedIn){
      return navigator("/login")
    }
    getAdmin();
  }, []);

  return (
    <div className="w-full h-full flex flex-row justify-start items-start gap-[50px] pl-[100px] pt-[30px]">
      <div className="flex flex-col justify-start items-start w-[400px] h-[70%] gap-2">
        <div className="w-full h-[300px] flex flex-col justify-center items-center overflow-hidden rounded-md">
          <img src={adminData.imageurl} alt="" className="w-full h-full" />
        </div>
        <div className="w-full flex flex-col justify-start items-start">
          <Form className="flex flex-col justify-start items-start gap-3" onSubmit={updateProfile}>
            <Input
              type="file"
              name="profilepicture"
              id="profileprofile"
              className="w-full"
            />
            <button
              type="submit"
              className="w-full py-2 bg-green-300 text-green-800 rounded-md"
            >
              Update the profile
            </button>
          </Form>
        </div>
      </div>
      <div className="w-full h-full flex flex-col justify-start items-start gap-3">
        <Form className="flex flex-col justify-start items-start gap-3 w-[600px]" method="POST" onSubmit={updateAdmin}>     
            <Label for="fullname">{adminData.fullname}</Label>
            <Input
              type="text"
              name="fullname"
              id="fullname"
              placeholder="full name"
              className="w-full h-full"
            />
            <Label for="email">{adminData.email}</Label>
            <Input
              type="email"
              name="email"
              id="email"
              placeholder="new email"
              className="w-full h-full"
            />
          <button
            type="submit"
            className="w-full h-full py-2 bg-green-300 text-green-800 rounded-md"
          >
            update user
          </button>
        </Form>
        <Form className="flex flex-row justify-start items-start gap-3 w-[600px]" onSubmit={updatePassword}>
          <div className="flex flex-row justify-start items-start gap-2 w-[70%]">
            <Input
              type="password"
              name="oldpassword"
              id="oldpassword"
              placeholder="old password"
              className="w-full h-full"
            />
            <Input
              type="password"
              name="newpassword"
              id="newpassword"
              placeholder="new password"
              className="w-full h-full"
            />
          </div>
          <button
            type="submit"
            className="w-[30%] h-full bg-green-300 text-green-800 rounded-md"
          >
            change
          </button>
        </Form>
        {loading && (
        <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>
      )}
      {error && <span>{error}</span>}
      </div>
      
    </div>
  );
};

export default Settings;
