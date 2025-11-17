import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useEffect } from "react";

const UpdateOrder = () => {
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const [deleted,setDeleted] = useState(false)
    const { orderid } = useParams();
    const [loggedIn] = useAtom(loggedInAtom)

    const navigator = useNavigate()

    const ReadOrder = async () => {
        setLoading(true)
        try{
            const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
            const header = { apiKey: apiKey };
            const response = await axios.patch(`https://itsam-backend.onrender.com/myOrder/${orderid}`,null, {
                headers: header,
            });
            setLoading(false)
            setDeleted(true)
        }catch(err){
            setLoading(false)
            setError("updation failed")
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
    {!deleted && <button className="bg-green-500 text-[rgb(0,0,30)] p-3" onClick={ReadOrder}>Confirm update</button>}
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {deleted && <Link to="/orders">Return to orders</Link>}
      <span className="text-[rgb(0,0,30)]">{error}</span>
    </div>
  );
};

export default UpdateOrder;
