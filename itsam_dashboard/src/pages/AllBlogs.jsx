import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPenClip } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa6";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const AllBlogs = () => {
    const [blogsData,setBlogData] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const [loggedIn] = useAtom(loggedInAtom)

    const navigator = useNavigate()

  const getBlogs = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get("https://itsam-backend.onrender.com/blogs", {
        headers: header,
      });
      setBlogData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get blogs")
      setLoading(false)
      console.log(err);
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getBlogs()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <div
      className="w-full h-[90%] flex flex-col justify-start items-start gap-3"
      >
          <div className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
            <span className="w-full">id</span>
            <span className="w-full">title</span>
            <span className="w-full">author</span>
            <span className="w-full">date</span>
            <span className="w-full">actions</span>
          </div>
        <div className="my-1 flex flex-col justify-start items-start w-full h-full gap-1 overflow-y-scroll">
          {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
          {error && <span className="text-[rgb(0,0,30)]">{error} <span className="underline " onClick={getBlogs}>try again</span></span>}
            {
                blogsData.map(blog => {
                    return(
                        <div  key={blog.id} className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start">
                            <Link to={`/blogs/${blog.id}`} className="w-full text-gray-50">{blog.id}</Link>
                            <span className="w-full">{blog.title}</span>
                            <span className="w-full">{blog.author}</span>
                            <span className="w-full">{blog.date}</span>
                            <div className="w-full flex flex-row justify-start items-center gap-2">
                                <Link to={`/blogs/delete/${blog.id}`} className="flex flex-row justify-start items-center gap-1"><FaTrash /><span>delete</span></Link>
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

export default AllBlogs;
