import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewAdmin = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true)
    setStatus("processing...")
    try {
      const data = new FormData(event.target);

      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post(
        "https://itsam-backend.onrender.com/admins",
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setStatus("admin added successfully")
    } catch (err) {
        setLoading(false)
        setStatus("admin failed to be added")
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
          <Label for="fullname">fullname</Label>
          <Input
            id="fullname"
            name="fullname"
            type="text"
            placeholder="full name"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="email">email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="email"
            className="w-full"
          />
        </FormGroup>   
        <Button>add the admin</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default NewAdmin;
