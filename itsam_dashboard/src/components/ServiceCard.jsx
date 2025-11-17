import { useEffect, useState } from "react";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ServiceCard({ order }) {
  const [serviceName, setServiceName] = useState("");

  useEffect(() => {
    const getServiceName = async () => {
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(
        `https://itsam-backend.onrender.com/products/${order.service}`,
        {
          headers: header,
        }
      );

      setServiceName(response.data.data.name);
    };

    getServiceName();
  }, []);
  return (
    <div
      key={order.id}
      className="p-2 bg-[rgb(0,0,30)] rounded-md text-gray-50 w-full flex flex-row justify-start items-start"
    >
      <div className="w-full text-gray-50">{order.id}</div>
      <span className="w-full">{order.name}</span>
      <span className="w-full">{order.email}</span>
      <span className="w-full">{order.telephone}</span>
      <span className="w-full">{serviceName}</span>
      <span
        className={
          order.status === "paid"
            ? `text-green-400 w-full`
            : `text-red-400 w-full`
        }
      >
        {order.status}
      </span>
      <div className="w-full flex flex-row justify-start items-center gap-2">
        <Link
          className="flex flex-row justify-start items-center gap-1"
          to={`/orders/read/${order.id}`}
        >
          <IoCheckmarkDoneSharp />
          <span>mark paid</span>
        </Link>
      </div>
    </div>
  );
}
