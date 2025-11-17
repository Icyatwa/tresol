import { useAtom } from "jotai";
import Card from "../components/Card";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Home = () => {
  const [loggedIn] = useAtom(loggedInAtom)
  const navigator = useNavigate()

  const cardContents = [
    { caption: "Home", destination: "/" },
    { caption: "Products", destination: "/products" },
    { caption: "Messages", destination: "/messages" },
    { caption: "Reviews", destination: "/reviews" },
    { caption: "Companies", destination: "/companies" },
    { caption: "Orders", destination: "/orders" },
    { caption: "Report", destination: "/report" },
  ];

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start gap-3 p-8">
      <h1 className="text-[rgb(0,0,30)] font-bold">ITSAM DASHBORD</h1>
      <div className="grid grid-cols-3 gap-6">
        {cardContents.map((card) => {
          return (
            <Card
              key={card.caption}
              destination={card.destination}
              caption={card.caption}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Home;
