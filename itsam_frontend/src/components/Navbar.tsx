import { useState } from "react";
import { Link } from "react-router-dom";

import close from "./../assets/icons/close.png";
import instagram from "./../assets/icons/instagramlogo.png";
import x from "./../assets/icons/x.png";
import tiktok from "./../assets/icons/tiktok.png";
import menu from "./../assets/icons/menu.png";
import forward from "./../assets/icons/forward.png";

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [socialMedia,setSocialMedia] = useState(true);

  return (
    <div className="header">
      {mobile && (
        <div className="mobile-links">
          <div className="close" onClick={() => setMobile(false)}>
            <img src={close} alt="" className="logo" />
          </div>
          <ul>
            <li>
              <Link to="/" title="home">
                home
              </Link>
            </li>
            <li>
              <Link to="/about" title="about">
                about
              </Link>
            </li>
            <li>
              <Link to="/contact" title="contact">
                contact
              </Link>
            </li>
            <li>
              <Link to="/biography" title="biography">
                biography
              </Link>
            </li>
            <li>
              <Link to="/reviewers" title="reviewers">
                reviewers
              </Link>
            </li>
            <li>
              <Link to="/faqs" title="faqs">
                faqs
              </Link>
            </li>
            <li>
              <Link to="/blog" title="blog">
                blog
              </Link>
            </li>
          </ul>
          <div className="social-media">
            <div className="instagram">
              <Link to="https://instagram.com/tresorihirwe">
                <img src={instagram} alt="" className="logo" />
              </Link>
            </div>
            <div className="twitter">
              <Link to="https://twitter.com/TresorIHIRWE">
                <img src={x} alt="" className="logo" />
              </Link>
            </div>
            <div className="tik-tok">
              <Link to="https://tiktok.com/@tresorihirwe">
                <img src={tiktok} alt="" className="logo" />
              </Link>
            </div>
          </div>
        </div>
      )}
      <nav className="nav-bar">
        <div className="logo">
          <span>IT SAM.</span>
        </div>
        <div className="links">
          <ul>
            <li>
              <Link to="/" title="home">
                home
              </Link>
            </li>
            <li>
              <Link to="/about" title="about">
                about
              </Link>
            </li>
            <li>
              <Link to="/contact" title="contact">
                contact
              </Link>
            </li>
            <li>
              <Link to="/biography" title="biography">
                biography
              </Link>
            </li>
            <li>
              <Link to="/reviewers" title="reviewers">
                reviewers
              </Link>
            </li>
            <li>
              <Link to="/faqs" title="faqs">
                faqs
              </Link>
            </li>
            <li>
              <Link to="/blog" title="blog">
                blog
              </Link>
            </li>
          </ul>
        </div>
        <div className={socialMedia?`social-media-view social-media-view-active`:`social-media-view`} onClick={()=>setSocialMedia(prev=>!prev)}>
          <img src={forward} alt="" className="logo" />
        </div>
        <div className={socialMedia?`social-media social-media-active`:`social-media`}>
          <div className="instagram">
            <Link to="https://instagram.com/tresorihirwe">
              <img src={instagram} alt="" className="logo" />
            </Link>
          </div>
          <div className="twitter">
            <Link to="https://twitter.com/TresorIHIRWE">
              <img src={x} alt="" className="logo" />
            </Link>
          </div>
          <div className="tik-tok">
            <Link to="https://tiktok.com/@tresorihirwe">
              <img src={tiktok} alt="" className="logo" />
            </Link>
          </div>
        </div>

        <div className="burger" onClick={() => setMobile(true)}>
          <img src={menu} alt="" className="logo" />
        </div>
      </nav>
    </div>
  );
}
