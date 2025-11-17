import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

interface Prop {
  data :{
    readonly id :string,
    date :Date,
    title:string,
    author: string
  }
}



export default function BlogArticle({data}:Prop) {
  const authorid = data.author
  const [authorName,setAuthorName] = useState("")
  const date  = new Date(data.date)
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()

  

  useEffect(()=>{
    const dataHandler = async()=>{
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl"
      const header = {'apiKey':apiKey}
      const response:any = await axios.get(`https://itsam-backend.onrender.com/authorinfo/${authorid}`,{headers:header})
      .catch(err=>{
        console.log(err)
        return "failed to get the author info"
      })
      
      console.log(response.data.data)
      setAuthorName(response.data.data[0].fullname)
    }

    dataHandler()
  },[])

  return (
    <Link to={`/blog/${data.id}`} className="aritcle">
      <span className="aritcle-title">{data.title}</span>
      <div className="aritcle-meta-data">
        <span className="aritcle-author">{authorName}</span>
        <span className="aritcle-date">{`${year}/${month}/${day}`}</span>
      </div>
    </Link>
  );
}
