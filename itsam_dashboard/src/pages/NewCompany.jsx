import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewCompany = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [fileError,setFileError] = useState("")
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true)
    setStatus("processing...")
    try {
      const data = new FormData(event.target);

      // checkin if the uploaded file is a jpeg
      const file = data.get('companyimage')
      if(file.type === 'image/jpeg'){
        const filename = file.name.split('.')
        const ext = filename[filename.length-1]
        if(ext !== 'jpg'){
          setFileError("file not JPG")
          throw new Error('file not JPG')
        }
      }else{
        setFileError("received a non JPG file")
        throw new Error('received a non JPG file')
      }


      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post(
        "https://itsam-backend.onrender.com/companies",
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setStatus("company added successfully")
    } catch (err) {
        setLoading(false)
        setStatus("company failed to be added")
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <Form method="POST" className="w-full" onSubmit={handleSubmit}>
        <FormGroup className="w-full">
          <Label for="name">company name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="name"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="reviewerimage">company logo</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file</span>
          <Input
            id="companyimage"
            name="companyimage"
            type="file"
            placeholder="company logo"
            className="w-full"
          />
          {<span className="text-red-500">{fileError}</span>}
        </FormGroup>
        <Button>add the company</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default NewCompany;
