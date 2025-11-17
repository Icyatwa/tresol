import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewFaq = () => {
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
        "https://itsam-backend.onrender.com/faqs",
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setStatus("faqs added successfully")
    } catch (err) {
        setLoading(false)
        setStatus("faqs failed to be added")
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
          <Label for="productname">question</Label>
          <Input
            id="question"
            name="question"
            type="text"
            placeholder="question"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="answer">answer</Label>
          <Input
            id="answer"
            name="answer"
            type="textarea"
            placeholder="answer"
            className="w-full"
          />
        </FormGroup>
        <Button>add the faq</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default NewFaq;
