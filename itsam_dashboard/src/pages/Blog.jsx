import { useState, useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const Blog = () => {
    const [loading,setLoading] = useState(false)
    const [blogData,setBlogData] = useState({})
    const [blogFileContent, setBlogFileContent] = useState({blogData:[{"main_heading":"loading blog data"}]})
    const [error,setError] = useState("")
    const [loggedIn] = useAtom(loggedInAtom)
    const {blogid} = useParams()

    const navigator = useNavigate()

    useEffect(()=>{
      if(!loggedIn){
        return navigator("/login")
      }
    },[])   

    const getBlog = async () => {
    try{
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/blog/${blogid}`,{headers:header})
      setBlogData(response.data.data[0])

      const fileResponse = await axios.get(`https://itsam-backend.onrender.com/blogfile/${response.data.data[0].content}`,{headers: header}) 

      setBlogFileContent(fileResponse.data.data)
      setLoading(false)
    }catch(err){
      console.log(err)
      setError("failed to get the blog")
      setLoading(false)
    }
  };

  function BlogData() {
    console.log(blogFileContent)
    const blogLayout = blogFileContent.blogData.map((item) => {
      for(let key in item){
        if(key == 'main_heading'){
          return <h1>{item[key]}</h1>
        }
        if(key == 'second_heading'){
          return <h3>{item[key]}</h3>
        }
        if(key == 'paragraph'){
          return <p>{item[key]}</p>
        }
        if(key == 'link'){
          return <Link className="blog-link" to={item.link.destination}>{item.link.caption}</Link>
        }
        if(key == 'list'){
          const listItems = item.list
          const listLayout = listItems.map((item) =><li>{item}</li>)
          return(
            <ul>
              {
                listLayout
              }
            </ul>
          )
        }
      }
    })
    return (
      <div className="blogpost">
        <div className="blogpost-metadata">
          <div className="blogpost-image">
            <img src={blogData.imageurl} />
          </div>
          <div className="blogpost-metadata-wrapper">
            <h1 className="blogpost-title">{blogData.title}</h1>
            <div className="flex flex-row gap-3">
              <div className="flex flex-row justify-start items-start gap-2 bg-green-300 rounded-md text-green-800 p-2"><span>author</span> <span>{blogData.author}</span></div>
              <div className="flex flex-row justify-start items-start gap-2 bg-green-300 rounded-md text-green-800 p-2"><span>date of submission</span> <span>{blogData.date}</span></div>
            </div>
          </div>
        </div>
        <div className="blogpost-content">
          {
            blogLayout
          }
        </div>
      </div>
    );
  }


  useEffect(()=>{
    getBlog()
  },[])

    return (
        <div className="w-full h-full flex flex-col justify-start items-start gap-[50px] overflow-scroll">
          {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
          {error && <span>{error}</span>}
          <BlogData />
          <Link to={`./../delete/${blogid}`} className="p-3 bg-red-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center gap-2 rounded-md mt-4"><FaTrash /><span>delete</span></Link>

        </div>
    )
}

export default Blog