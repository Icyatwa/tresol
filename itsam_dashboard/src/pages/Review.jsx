import { useState, useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const Review = () => {
    const [loading,setLoading] = useState(false)
    const [reviewData,setReviewData] = useState({})
    const [error,setError] = useState("")
  const {reviewid} = useParams()
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  

  const getReview = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/reviews/${reviewid}`, {
        headers: header,
      });
      setReviewData(response.data.data)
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
    getReview()
  },[])

    return (
        <div className="w-full h-[85%] flex-shrink-0 overflow-y-scroll flex flex-col justify-start items-start gap-2">
          <span className="text-[rgb(0,0,30)]">reviewer name</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{reviewData.name}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">reviewer instagram link</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <span className="text-[rgb(0,0,30)]">{reviewData.instagramlink}</span>
            </div>
            <span className="text-[rgb(0,0,30)]">review content</span>
            <div className="w-full p-2 bg-gray-100 flex flex-col justify-start items-start rounded-md">
                <p className="text-[rgb(0,0,30)]">{reviewData.description}</p>
            </div>
            <span className="text-[rgb(0,0,30)]">reviewer image</span>
            <div className="w-[200px] h-[200px] rounded-[200px] flex-shrink-0 overflow-hidden p-2 bg-gray-100 flex flex-col justify-start items-start">
                <img className="text-[rgb(0,0,30)] w-full h-full" src={reviewData.imageurl} />
            </div>
            <span className="text-[rgb(0,0,30)]">reviewer signature image</span>
            <div className="w-[200px] h-[200px] rounded-[200px] flex-shrink-0 overflow-hidden p-2 bg-gray-100 flex flex-col justify-start items-start">
                <img className="text-[rgb(0,0,30)] w-full h-full" src={reviewData.signatureurl} />
            </div>
            <Link to={`./../delete/${reviewid}`} className="p-3 bg-red-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 rounded-md mt-4"><FaTrash /><span>delete</span></Link>

            {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
            {error && <span>{error}</span>}
        </div>
    )
}

export default Review