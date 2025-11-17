import { useState, useEffect } from "react";
import axios from "axios";

import Loader from "./../components/Loader";
import Review from "./../components/Review";
import Toaster from "./../components/Toaster";

export default function Reviews() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [toaster,setToaster] = useState(false)
  const [toasterMesage,setToasterMessage] = useState("")

  useEffect(() => {
    const dataHandler = async () => {
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response :any = await axios
        .get("https://itsam-backend.onrender.com/reviews", { headers: header })
        .catch(err=>{
          setToaster(false)
          setToasterMessage(err.message)
          setToaster(true)
        })
        .finally(() => {
          setIsLoading(false);
        });
      const response2 :any = await axios.get("https://itsam-backend.onrender.com/companies", {
        headers: header,
      })
      .catch(err=>{
        setToaster(false)
        setToasterMessage(err.message)
        setToaster(true)
      })

      setData(response.data.data);
      setCompanies(response2.data.data);
    };

    if (isLoading) {
      try {
        dataHandler();
      } catch (err) {
        console.log(err);
      }
    }
  }, []);
  return (
    <>
    {toaster && <Toaster message={toasterMesage}/>}
      <div className="reviewers">
        {isLoading && <Loader />}
        {data.map((review :any) => {
          return <Review key={review.id} data={review} />;
        })}
      </div>

      <div className="companies">
        <span>They work with Me.</span>
        <div className="companies-wrapper">
          {companies.map((company :any) => {
            return (
              <img
                src={company.imageurl}
                title={company.name}
                key={company.id}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
