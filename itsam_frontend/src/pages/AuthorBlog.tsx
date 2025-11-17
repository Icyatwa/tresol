import BlogArticle from "../components/BlogArticle";
import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../components/Loader";
import Toaster from "../components/Toaster";
import { useParams } from "react-router-dom";

export default function AuthorBlog() {

  const {authorid} = useParams()

  const [isLoading,setIsLoading] = useState(true)
  const [data,setData]:any = useState([])
  const [toaster,setToaster] = useState(false)
  const [toasterMesage,setToasterMessage] = useState("")
    
    useEffect(()=>{
      const dataHandler = async()=>{
        const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl"
        const header = {'apiKey':apiKey}
        const response:any = await axios.get(`https://itsam-backend.onrender.com/author/${authorid}`,{headers:header})
        .catch(err=>{
          setToaster(false)
          setToasterMessage(err.message)
          setToaster(true)
        })
        .finally(()=>{
          setIsLoading(false)
        })
        
        console.log(response.data.data)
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
      <h1 className="blog-header">blog | our daily news</h1>
      <div className="blogs-wrapper">
        {isLoading && <Loader />}
        {
          data.map((service: any)=>{
            return <BlogArticle key={service.id} data={service}/>
          })
        }
      </div>
    </>
  );
}
