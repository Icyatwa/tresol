import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { Form, FormGroup, Input, Label, Button } from "reactstrap";
import { MdDownload } from "react-icons/md";

const Report = () => {
    const [reportLik,setReportLink] = useState("")
    const [download,setDownload] = useState(false)
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")

    const [loggedIn] = useAtom(loggedInAtom)
    const navigator = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const body = new FormData(e.target)
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post("https://itsam-backend.onrender.com/report",body, {
        headers: header,
      });

      setReportLink(response.data.data)
      setLoading(false)
      setDownload(true)
    } catch (err) {
      setError("failed to generate reports")
      setLoading(false)
      console.log(err);
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start px-[50px] py-3">
      <div
      className="w-full h-[95%] flex flex-col justify-start items-start gap-3"
      >
        {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
        {error && <span className="text-[rgb(0,0,30)]">{error}</span>}
        
        <div className="w-[40%] h-[80%] self-center flex flex-col justify-center items-start">
        <Form method="POST" className="w-full" onSubmit={handleSubmit}>
        <FormGroup className="w-full">
          <Label for="from">from date</Label>
          <Input
            id="from"
            name="from"
            type="date"
            className="w-full"
            placeholder="from date"
            required
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="to">to date</Label>
          <Input
            id="to"
            name="to"
            type="date"
            placeholder="to date"
            className="w-full"
            required
          />
        </FormGroup>
        <Button className="w-full">send</Button>
      </Form>
      {download && <Link to={`https://itsam-backend.onrender.com/report/${reportLik}`} target="blank" className="w-full my-2 bg-green-400 text-[rgb(0,0,30)] flex flex-row justify-center items-center rounded-md py-3 gap-2"><span>Download</span><MdDownload /></Link>}
        </div>

      </div>
    </div>
  );
};

export default Report;
