import { Outlet, Link, useNavigate } from "react-router-dom"
import { FaPlus } from "react-icons/fa6";
import { FaBox } from "react-icons/fa";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useEffect } from "react";

const Products = () => {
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
                    <span>All Products</span>
                </Link>
                <Link to="new" className="p-2 flex flex-row justify-center items-center gap-2">
                    <FaPlus />
                    <span>Add new Product</span>
                </Link>
            </div>
            <Outlet />
        </div>
    )
}

export default Products