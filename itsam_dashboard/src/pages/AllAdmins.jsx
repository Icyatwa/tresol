import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPenClip } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom, userAtom } from "../App";

const AllAdmins = () => {
    const [adminData,setAdminData] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const [user] = useAtom(userAtom)
    const [loggedIn] = useAtom(loggedInAtom)
    const navigator =useNavigate()

  const getAdmin = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get("https://itsam-backend.onrender.com/admins", {
        headers: header,
      });
      setAdminData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get admins")
      setLoading(false)
      console.log(err);
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getAdmin()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <div
      className="w-full flex flex-col justify-start items-start gap-3"
      >
          <div className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
            <span className="w-full">id</span>
            <span className="w-full">full names</span>
            <span className="w-full">email</span>
            <span className="w-full">actions</span>
          </div>
        <div className="my-1 flex flex-col justify-start items-start w-full gap-1">
          {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
          {error && <span className="text-[rgb(0,0,30)]">{error}<span className="underline " onClick={getProducts}>try again</span></span>}
            {
                adminData.map(admin => {
                  const superUser = admin.superuser === 'true'? true:false
                  const loggedInUser = admin.id === user.id ? true : false
                    return(
                        <div  key={admin.id} className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
                            <Link to={`/admins/${admin.id}`} className="w-full text-gray-50">{admin.id}</Link>
                            <span className="w-full">{admin.fullname}</span>
                            <span className="w-full">{admin.email}</span>
                            <div className="w-full flex flex-row justify-start items-center gap-2">
                                {loggedInUser && <span className="p-1 px-2 bg-red-500 text-[rgb(0,0,30)] rounded-[30px] text-[8px]">logged in</span>}
                                {superUser && <span className="p-1 px-2 bg-green-500 text-[rgb(0,0,30)] rounded-[30px] text-[8px]">super user</span>}
                                <Link to={`/admins/delete/${admin.id}`} className="flex flex-row justify-start items-center gap-1"><FaTrash /><span>delete</span></Link>
                            </div>
                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  );
};

export default AllAdmins;
