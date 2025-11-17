import QuoteOne from "./../assets/icons/quoteOne.png"
import QuoteTwo from "./../assets/icons/quoteTwo.png"
import instagram from "./../assets/icons/instagramlogo.png"

import { Link } from "react-router-dom";

export default function Review({data}:any){
    return(
        <div className="review">
          <img src={QuoteOne} alt="" className="quote" />
          <div className="cont">
            <div className="user">
              <img
                src={data.imageurl}
                alt=""
                className="user"
              />
            </div>
            <div className="review-text">
              <span>{data.name}</span>
              <p>{data.description}</p>
              <div className="instagram">
                <img
                  src={instagram}
                  alt=""
                  className="logo"
                />
                <Link to={data.instagramlink}>Instagam account</Link>
              </div>
            </div>
          </div>
          <div className="signature">
            <img
              src={data.signatureurl}
              alt=""
              className="signature"
            />
          </div>
          <img src={QuoteTwo} alt="" className="quote" />
        </div>
    )
}