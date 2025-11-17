import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { FaHouse } from "react-icons/fa6";
import { FaBox } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { MdReviews } from "react-icons/md";
import { FaHandshakeSimple } from "react-icons/fa6";
import { FaMoneyBill } from "react-icons/fa";
import { HiDocumentReport } from "react-icons/hi";
import { IoLogOut } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { RiSurveyFill } from "react-icons/ri";
import { FaRss } from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";
import { IoMdSettings } from "react-icons/io";

import { atom, useAtom } from "jotai";
import { Link, useNavigate } from "react-router-dom";
import { loggedInAtom, userAtom } from "../App";

const navOpenAtom = atom(false);

const Navbar = () => {
  const [navOpen, setNavOpen] = useAtom(navOpenAtom);
  const [loggedIn, setLoggedIn] = useAtom(loggedInAtom);
  const [user, setUser] = useAtom(userAtom);

  const navigator = useNavigate()

  const toggleNavbar = () => {
    const newNav = !navOpen;
    setNavOpen(newNav);
  };

  const cleanSession = () => {
    sessionStorage.removeItem("id")
    sessionStorage.removeItem("fullname")
    sessionStorage.removeItem("superuser")
  }

  const logOut = () => {
    cleanSession()
    setUser(undefined);
    setLoggedIn(false);
    return navigator("/login")
  };

  return (
    <div
      className={
        navOpen
          ? `w-[300px] h-full bag-black flex flex-col justify-start items-start p-4 gap-8 bg-[rgb(0,0,30)] absolute top-0 left-0 transition-all z-[100]`
          : `w-[100px] h-full bag-black flex flex-col justify-start items-center p-4 gap-8 bg-[rgb(0,0,30)] absolute top-0 left-0 transition-all z-[100]`
      }
    >
      <div
        className="w-full h-[50px] flex flex-row justify-start items-center text-gray-50 gap-2"
        onClick={toggleNavbar}
      >
        {navOpen ? <IoMdClose /> : <IoMenu />}
        {navOpen && <span className="font-bold">ITSAM DASHBOARD</span>}
      </div>
      <div className="w-full h-[65%] overflow-y-scroll flex flex-col justify-start items-start gap-4">
        <Link
          to="/"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaHouse />
          {navOpen && <span>Home</span>}
        </Link>
        <Link
          to="/products"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaBox />
          {navOpen && <span>Products</span>}
        </Link>
        <Link
          to="/messages"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaMessage />
          {navOpen && <span>Messages</span>}
        </Link>
        <Link
          to="/reviews"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <MdReviews />
          {navOpen && <span>Reviews</span>}
        </Link>
        <Link
          to="/companies"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaHandshakeSimple />
          {navOpen && <span>Companies</span>}
        </Link>
        <Link
          to="/faqs"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <RiSurveyFill />
          {navOpen && <span>Faqs</span>}
        </Link>
        <Link
          to="/blogs"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaRss />
          {navOpen && <span>Blogs</span>}
        </Link>
        <Link
          to="/admins"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <RiAdminFill />
          {navOpen && <span>Admins</span>}
        </Link>
        <Link
          to="/settings"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <IoMdSettings />
          {navOpen && <span>Settings</span>}
        </Link>
        <Link
          to="/orders"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <FaMoneyBill />
          {navOpen && <span>Order</span>}
        </Link>
        <Link
          to="/report"
          className="text-gray-50 flex flex-row justify-start items-center gap-4"
        >
          <HiDocumentReport />
          {navOpen && <span>Report</span>}
        </Link>
      </div>
      <div className="w-full p-2 flex flex-row justify-start items-center gap-3">
        {loggedIn && (
          <>
            {navOpen ? (
              <>
                <span className="text-gray-50">{user.fullname}</span>
                <div
                  className="flex flex-col justify-center items-center text-gray-50 cursor-pointer"
                  onClick={logOut}
                  title="log out"
                >
                  <IoLogOut />
                </div>
              </>
            ) : (
              <div
                className="flex flex-col justify-center items-center text-gray-50 cursor-pointer"
                onClick={logOut}
                title="log out"
              >
                <FaUser />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
