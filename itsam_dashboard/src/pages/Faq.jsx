import { useState, useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const Faq = () => {
    const [loading,setLoading] = useState(false)
    const [faqData,setFaqData] = useState({})
    const [error,setError] = useState("")
  const {faqid} = useParams()
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  

  const getFaq = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/faqs/${faqid}`, {
        headers: header,
      });
      setFaqData(response.data.data)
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
    getFaq()
  },[])

    return (
        <div className="w-full h-full flex flex-col justify-start items-start gap-2">
          <span className="text-[rgb(0,0,30)]">question</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{faqData.question}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">answer</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <p className="text-[rgb(0,0,30)]">{faqData.answer}</p>
            </div>
            <Link to={`./../delete/${faqid}`} className="p-3 bg-red-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 rounded-md mt-4"><FaTrash /><span>delete</span></Link>

            {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
            {error && <span>{error}</span>}
        </div>
    )
}

export default Faq