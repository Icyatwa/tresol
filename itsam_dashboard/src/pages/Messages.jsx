import { Outlet, Link, useNavigate } from "react-router-dom"
import { FaBox } from "react-icons/fa";
import { useEffect } from "react";
import { loggedInAtom } from "../App";
import { useAtom } from "jotai";

const Messages = () => {

    const [loggedIn] = useAtom(loggedInAtom)

    const navigator = useNavigate()

    useEffect(()=>{
        if(!loggedIn){
          return navigator("/login")
        }
      },[])

    return(
        <div className="px-[100px] w-full h-full flex flex-col justify-start items-start text-[rgb(0,0,30)]">
            <div className="w-full p-3 flex flex-row justify-start items-center gap-4">
            <Link to="all" className="p-2 flex flex-row justify-center items-center gap-2">
                    <FaBox />
                    <span>All Messages</span>
                </Link>
            </div>
            <Outlet />
        </div>
    )
}

export default Messages