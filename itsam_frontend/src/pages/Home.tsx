// Home.tsx
import PopUpForm from "./../components/PopUpForm";
import { useEffect, useState } from "react";
import axios from "axios";
import Product from "./../components/Product";
import Loader from "./../components/Loader";
import Toaster from "./../components/Toaster";

export default function Home() {
    const [popUp,setPopUp] = useState(false)
    const [isLoading,setIsLoading] = useState(true)
    const [data,setData] = useState([])
    const [toaster,setToaster] = useState(false)
    const [toasterMesage,setToasterMessage] = useState("")
    const [productId,setProductId] = useState("")
    
    useEffect(()=>{
      const dataHandler = async()=>{
        const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl"
        const header = {'apiKey':apiKey}
        const response:any = await axios.get('https://itsam-backend.onrender.com/products',{headers:header})
        .catch(err=>{
          setToaster(false)
          setToasterMessage(err.message)
          setToaster(true)
        })
        .finally(()=>{
          setIsLoading(false)
        })
        
        setData(response.data.data)
      }
  
      if(isLoading){
        try{
          dataHandler()
        }catch(err){
          console.log(err)
        }
      }
    },[])
  return (
    <>
    {toaster && <Toaster message={toasterMesage}/>}
    <div className="services">
      {isLoading && <Loader />}
      {
        data.map((service :any)=>{
          return <Product key={service.id} data={service} setPopUp={setPopUp} setProductId={setProductId}/>
        })
      }
      {popUp && <PopUpForm setToaster={setToaster} setToasterMessage={setToasterMessage} productid={productId}/>}
    </div>
    </>
  );
}
