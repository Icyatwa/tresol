import { useState, useEffect } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import { FaTrash } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import { MdOutlineVerified } from "react-icons/md";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const Admin = () => {
    const [loading,setLoading] = useState(false)
    const [adminData,setAdminData] = useState({})
    const [error,setError] = useState("")
    const [superUser,setSuperUser] = useState(false)
    const [loggedIn] = useAtom(loggedInAtom)
  const {adminid} = useParams()

  const navigator =useNavigate()

  const getAdmin = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/admins/${adminid}`, {
        headers: header,
      });

      if(response.data.data.superuser === 'true'){
        setSuperUser(true)
      }else{
        setSuperUser(false)
      }
      setAdminData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get admin")
      setLoading(false)
      console.log(err);
    }
  };

  const makeSuperUser = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const data = new FormData()
      data.append("superuser","true")
      const response = await axios.patch(`https://itsam-backend.onrender.com/admins/superuser/${adminid}`,data, {
        headers: header,
      });
      getAdmin()
      setLoading(false)
      setSuperUser(true)
    } catch (err) {
      setError("failed to make super user")
      setLoading(false)
      console.log(err);
    }
  }
  const removeSuperUser = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const data = new FormData()
      data.append("superuser","false")
      const response = await axios.patch(`https://itsam-backend.onrender.com/admins/superuser/${adminid}`,data, {
        headers: header,
      });
      getAdmin()
      setLoading(false)
      setSuperUser(true)
    } catch (err) {
      setError("failed to get admins")
      setLoading(false)
      console.log(err);
    }
  }

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getAdmin()
  },[])

    return (
        <div className="w-full h-full flex flex-row justify-start items-start gap-[50px]">
          <div className="w-[300px] h-[300px] flex flex-col justify-center items-center overflow-hidden rounded-md">
            <img src={adminData.imageurl} alt="" className="w-full h-full object-cover"/>
          </div>
          <div className="w-full h-full flex flex-col justify-start items-start gap-3">
            <span className="text-[rgb(0,0,30)]"> fullname </span>
            <span className="text-[rgb(0,0,30)] p-1 bg-gray-100 rounded-sm min-w-[600px]"> {adminData.fullname} </span>
            <span className="text-[rgb(0,0,30)]"> email </span>
            <span className="text-[rgb(0,0,30)] p-1 bg-gray-100 rounded-sm min-w-[600px]"> {adminData.email} </span>
            <span className="text-[rgb(0,0,30)]"> superuser </span>
            <span className="text-[rgb(0,0,30)] p-1 bg-gray-100 rounded-sm min-w-[600px]"> {adminData.superuser} </span>
            <div className="flex flex-row gap-4">
            {!superUser && <button onClick={makeSuperUser} className="p-3 bg-[rgb(0,0,30)] text-gray-50 flex flex-row justify-center items-center gap-2 border-none rounded-md mt-4"><MdVerified /><span>make super user</span></button>}
            {superUser && <button onClick={removeSuperUser} className="p-3 bg-red-200 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 border-none rounded-md mt-4"><MdOutlineVerified /><span>remove super user</span></button>}
            <Link to={`./../delete/${adminid}`} className="p-3 bg-red-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 rounded-md mt-4"><FaTrash /><span>delete</span></Link>
            </div>
            {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
            {error && <span>{error}</span>}
          </div>
        </div>
    )
}

export default Admin