import { useEffect, useState } from "react";
import axios from "axios";

import Accordion from "./../components/Accordion";
import Loader from "./../components/Loader";
import Toaster from "./../components/Toaster";

export default function Faqs() {
  const [isLoading,setIsLoading] = useState(true)
  const [data,setData] = useState([])
  const [toaster,setToaster] = useState(false)
  const [toasterMesage,setToasterMessage] = useState("")

  useEffect(()=>{
    const dataHandler = async()=>{
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl"
      const header = {'apiKey':apiKey}
      const response:any = await axios.get('https://itsam-backend.onrender.com/faqs',{headers:header})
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
      <h1 className="faqs-header">Frequently Asked Questions</h1>
      <div className="accordion-wrapper">
        {isLoading && <Loader />}
        {
          data.map((faq :any) => {
            return <Accordion key={faq.id} question={faq.question} answer={faq.answer} />
          })
        }
      </div>
    </>
  );
}
