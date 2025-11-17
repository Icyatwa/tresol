import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useAtom } from "jotai";
import { loggedInAtom, userAtom } from "../App";
import { useEffect } from "react";

const DeleteAdmin = () => {
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const [deleted,setDeleted] = useState(false)
    const { adminid } = useParams();
    const [user] = useAtom(userAtom)
    const [loggedIn] = useAtom(loggedInAtom)

    const navigator = useNavigate()

    const superUser = user.superuser === 'true'? true: false

    const deleteFile = async () => {
        setLoading(true)
        try{
            const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
            const header = { apiKey: apiKey };
            const userData = new FormData()
            userData.append("userId",user.id)
            userData.append("superuser",superUser)
            const response = await axios.delete(`https://itsam-backend.onrender.com/admins/${adminid}`, {
                headers: header,
                data: userData
            });
            setLoading(false)
            setDeleted(true)
        }catch(err){
            setLoading(false)
            setError("deletion failed")
            console.log(err)           
        }
    }
  
    useEffect(()=>{
      if(!loggedIn){
        return navigator("/login")
      }
    },[])

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
    {!deleted && <button className="bg-red-500 text-[rgb(0,0,30)] p-3" onClick={deleteFile}>Confirm delete</button>}
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {deleted && <Link to="./../../all">Return to admins</Link>}
      <span className="text-[rgb(0,0,30)]">{error}</span>
    </div>
  );
};

export default DeleteAdmin;
