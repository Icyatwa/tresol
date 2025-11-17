import { Link } from "react-router-dom";

import amex from "./../assets/logos/amex.jpg"
import dinersClub from "./../assets/logos/dinersclub.jpg"
import discover from "./../assets/logos/discover.jpg"
import enroute from "./../assets/logos/enroute.jpg"
import mastercard from "./../assets/logos/mastercard.jpg"
import visa from "./../assets/logos/visa.jpg"
import momo from "./../assets/logos/momo.jpg"
import paypal from "./../assets/logos/paypal.jpg"
import spenn from "./../assets/logos/spenn.jpg"

function Footer() {
  return (
    <div className="footer">
      <div className="top">
        <p>
          As a marketer Ive also helped companies like 1 55 AM, ROCKY
          ENTERTNEMENT, SEKA MINISTRIES, and KOS grow their revenue. every logo
          that appear on this website is copyrighted by their rightful owners.
        </p>
      </div>

      <div className="lower">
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
        <div className="payments">
          <h5>available payments</h5>
          <div className="logos">
            <img src={amex} alt="" />
            <img src={dinersClub}alt="" />
            <img src={discover} alt="" />
            <img src={enroute} alt="" />
            <img src={mastercard} alt="" />
            <img src={visa} alt="" />
            <img src={momo} alt="" />
            <img src={paypal} alt="" />
            <img src={spenn} alt="" />
          </div>
        </div>
        <span>&copy; IT SAM 2024</span>
        <Link to="mailto:izabayopaci8@gmail.com" className="creator">
          created by Developer's Mind
        </Link>
      </div>
    </div>
  );
}

export default Footer;
