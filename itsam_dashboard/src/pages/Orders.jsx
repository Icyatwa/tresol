import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import ServiceCard from "../components/ServiceCard";

const Orders = () => {
    const [ordersData,setOrdersData] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")

    const [loggedIn] = useAtom(loggedInAtom)
    const navigator = useNavigate()

  const getOrders = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get("https://itsam-backend.onrender.com/myOrder", {
        headers: header,
      });
      setOrdersData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get orders")
      setLoading(false)
      console.log(err);
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getOrders()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start px-[50px] py-3">
      <div
      className="w-full h-[95%] flex flex-col justify-start items-start gap-3"
      >
          <div className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
            <span className="w-full">id</span>
            <span className="w-full">name</span>
            <span className="w-full">email</span>
            <span className="w-full">telephone</span>
            <span className="w-full">service</span>
            <span className="w-full">status</span>
            <span className="w-full">actions</span>
          </div>
        <div className="my-1 h-full flex flex-col justify-start items-start w-full gap-1 overflow-scroll">
          {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
          {error && <span className="text-[rgb(0,0,30)]">{error}<span className="underline " onClick={getFaqs}>try again</span></span>}
            {
                ordersData.map(order => {
                    return(
                      <ServiceCard order = {order} />
                    )
                })
            }
        </div>
      </div>
    </div>
  );
};

export default Orders;
