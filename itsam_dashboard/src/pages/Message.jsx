import { useState, useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const Message = () => {
    const [loading,setLoading] = useState(false)
    const [messageData,setMessageData] = useState({})
    const [error,setError] = useState("")
  const {messageid} = useParams()

  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  

  const getMessage = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/messages/${messageid}`, {
        headers: header,
      });
      setMessageData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get products")
      setLoading(false)
      console.log(err);
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getMessage()
  },[])

    return (
        <div className="w-full h-full flex flex-col justify-start items-start gap-2">
          <span className="text-[rgb(0,0,30)]">message sender name</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{messageData.names}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">message sender email</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{messageData.email}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">message sender telephone</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{messageData.telephone}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">message content</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <p className="text-[rgb(0,0,30)]">{messageData.message}</p>
            </div>
            <Link to={`./../delete/${messageid}`} className="p-3 bg-red-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 rounded-md mt-4"><FaTrash /><span>delete</span></Link>

            {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
            {error && <span>{error}</span>}
        </div>
    )
}

export default Message