import { Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Biography from "./pages/Biography"
import Reviews from "./pages/Reviews"
import Notfound from "./pages/Notfound"
import Faqs from "./pages/Faqs"
import Blog from "./pages/Blog"
import BlogPage from "./pages/BlogPage"
import PaymentPage from "./pages/PaymentPage"
import PaymentFail from "./pages/PaymentFail"
import PaymentSuccess from "./pages/PaymentSuccess"
import AuthorBlog from "./pages/AuthorBlog"

function App(){
  return (
  <div className="container">
    <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/about" Component={About} />
          <Route path="/contact" Component={Contact} />
          <Route path="/biography" Component={Biography} />
          <Route path="/reviewers" Component={Reviews} />
          <Route path="/faqs" Component={Faqs} />
          <Route path="/blog" Component={Blog} />
          <Route path="/blog/:blogid" Component={BlogPage} />
          <Route path="/author/:authorid" Component={AuthorBlog} />
          <Route path="/payment/:orderid" Component={PaymentPage} />
          <Route path="/payment/success" Component={PaymentSuccess} />
          <Route path="/payment/fail" Component={PaymentFail} />
          <Route path="*" Component={Notfound} />
        </Routes>
      </div>
    <Footer />
  </div>
  )
}

export default App
