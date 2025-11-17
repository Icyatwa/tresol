import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPenClip } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const AllProducts = () => {
    const [productData,setProductData] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const [loggedIn] = useAtom(loggedInAtom)

    const navigator = useNavigate()

  const getProducts = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get("https://itsam-backend.onrender.com/products", {
        headers: header,
      });
      setProductData(response.data.data)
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
    getProducts()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <div
      className="w-full flex flex-col justify-start items-start gap-3"
      >
          <div className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
            <span className="w-full">id</span>
            <span className="w-full">name</span>
            <span className="w-full">price</span>
            <span className="w-full">actions</span>
          </div>
        <div className="my-1 flex flex-col justify-start items-start w-full gap-1">
          {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
          {error && <span className="text-[rgb(0,0,30)]">{error}<span className="underline " onClick={getProducts}>try again</span></span>}
            {
                productData.map(product => {
                    return(
                        <div key={product.id} className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
                            <span className="w-full">{product.id}</span>
                            <span className="w-full">{product.name}</span>
                            <span className="w-full">{product.price}</span>
                            <div className="w-full flex flex-row justify-start items-center gap-2">
                                <Link to={`/products/update/${product.id}`} className="flex flex-row justify-start items-center gap-1"><FaPenClip /><span>update</span></Link>
                                <Link to={`/products/delete/${product.id}`} className="flex flex-row justify-start items-center gap-1"><FaTrash /><span>delete</span></Link>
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

export default AllProducts;
