import { Routes, Route, useNavigate } from "react-router-dom";

import Login from "./pages/Login";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Products from "./pages/Products";
import NewProduct from "./pages/NewProduct";
import AllProducts from "./pages/AllProducts";
import DeleteProduct from "./pages/DeleteProduct";
import UpdateProduct from "./pages/UpdateProduct";

import Messages from "./pages/Messages";
import Message from "./pages/Message";
import DeleteMessage from "./pages/DeleteMessage";

import Review from "./pages/Review";
import Reviews from "./pages/Reviews";
import NewReview from "./pages/NewReview";
import AllReviews from "./pages/AllReviews";
import DeleteReview from "./pages/DeleteReview";
import UpdateReview from "./pages/UpdateReview";

import { atom, useAtom } from "jotai";
import { useEffect } from "react";
import AllMessages from "./pages/AllMessages";
import Companies from "./pages/Companies";
import Company from "./pages/Company";
import NewCompany from "./pages/NewCompany";
import AllCompanies from "./pages/AllCompanies";
import DeleteCompany from "./pages/DeleteCompany";
import UpdateCompany from "./pages/UpdateCompany";
import Faqs from "./pages/Faqs";
import Faq from "./pages/Faq";
import NewFaq from "./pages/NewFaq";
import AllFaqs from "./pages/AllFaqs";
import DeleteFaq from "./pages/DeleteFaq";
import UpdateFaq from "./pages/UpdateFaq";
import Admins from "./pages/Admins";
import Admin from "./pages/Admin";
import NewAdmin from "./pages/NewAdmin";
import AllAdmins from "./pages/AllAdmins";
import DeleteAdmin from "./pages/DeleteAdmin";
import Settings from "./pages/Settings";
import Blogs from "./pages/Blogs";
import AllBlogs from "./pages/AllBlogs";
import Blog from "./pages/Blog";
import NewBlog from "./pages/NewBlog";
import DeleteBlog from "./pages/DeleteBlog";
import Orders from "./pages/Orders";
import UpdateOrder from "./pages/UpdateOrder";
import Report from "./pages/Report";

export const loggedInAtom = atom(false)
export const userAtom = atom({})


const App = () => {
    const [loggedIn,setLoggedIn] = useAtom(loggedInAtom)
    const [userData,setUserData] = useAtom(userAtom)
    const navigator = useNavigate()
    
    useEffect(()=>{
      if(!loggedIn){
        if(sessionStorage.getItem("id") !== null && sessionStorage.getItem("fullname") !== null && sessionStorage.getItem("superuser") !== null){
          const user = {
            id:sessionStorage.getItem("id"),
            fullname:sessionStorage.getItem("fullname"),
            superuser:sessionStorage.getItem("superuser")
          }
          setUserData(user)
          setLoggedIn(true)
        }else{
          return navigator("/login")
        }
      }
    },[loggedIn])

  return (
    <div className="w-full h-full flex flex-row justify-start items-start relative pl-[100px]">
      <Navbar />
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/login" Component={Login} />
        {/* products routes  */}
        <Route path="/products" Component={Products}>
          <Route path="new" Component={NewProduct}/>
          <Route path="all" Component={AllProducts}/>
          <Route path="delete/:productid" Component={DeleteProduct}/>
          <Route path="update/:productid" Component={UpdateProduct}/>
        </Route>
        {/* messages routes  */}
        <Route path="/messages" Component={Messages}>
          <Route path=":messageid" Component={Message}/>
          <Route path="all" Component={AllMessages}/>
          <Route path="delete/:messageid" Component={DeleteMessage}/>
        </Route>
        {/* reviews routes  */}
        <Route path="/reviews" Component={Reviews}>
          <Route path=":reviewid" Component={Review}/>
          <Route path="new" Component={NewReview}/>
          <Route path="all" Component={AllReviews}/>
          <Route path="delete/:reviewid" Component={DeleteReview}/>
          <Route path="update/:reviewid" Component={UpdateReview}/>
        </Route>
        {/* companies routes  */}
        <Route path="/companies" Component={Companies}>
          <Route path=":companyid" Component={Company}/>
          <Route path="new" Component={NewCompany}/>
          <Route path="all" Component={AllCompanies}/>
          <Route path="delete/:companyid" Component={DeleteCompany}/>
          <Route path="update/:companyid" Component={UpdateCompany}/>
        </Route>
        {/* faqs routes  */}
        <Route path="/faqs" Component={Faqs}>
          <Route path=":faqid" Component={Faq}/>
          <Route path="new" Component={NewFaq}/>
          <Route path="all" Component={AllFaqs}/>
          <Route path="delete/:faqid" Component={DeleteFaq}/>
          <Route path="update/:faqid" Component={UpdateFaq}/>
        </Route>
        {/* admins routes  */}
        <Route path="/admins" Component={Admins}>
          <Route path=":adminid" Component={Admin}/>
          <Route path="new" Component={NewAdmin}/>
          <Route path="all" Component={AllAdmins}/>
          <Route path="delete/:adminid" Component={DeleteAdmin}/>
        </Route>
        {/* settings routes  */}
        <Route path="/settings" Component={Settings} />
        {/* blogs routes  */}
        <Route path="/blogs" Component={Blogs}>
          <Route path=":blogid" Component={Blog}/>
          <Route path="new" Component={NewBlog}/>
          <Route path="all" Component={AllBlogs}/>
          <Route path="delete/:blogid" Component={DeleteBlog}/>
        </Route>
        {/* orders routes  */}
        <Route path="/orders" Component={Orders} />
        <Route path="/orders/read/:orderid" Component={UpdateOrder} />
        {/* reports routes  */}
        <Route path="/report" Component={Report} />
      </Routes>
    </div>
  );
};

export default App;
