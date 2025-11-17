import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const UpdateFaq = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
    const [faqsData,setFaqsData] = useState([])
  const {faqid} = useParams()
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  

  const getFaqs = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/faqs/${faqid}`, {
        headers: header,
      });
      setFaqsData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get products")
      setLoading(false)
      console.log(err);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true)
    setStatus("processing...")
    try {
      const data = new FormData(event.target);


      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/faqs/${faqid}`,
        data,
        {
          headers: header,
        }
      );

      console.log(response)
      setLoading(false)
      setStatus("faqs updation successfully")
    } catch (err) {
        console.log(err)
        setLoading(false)
        setStatus("faqs failed to be updated")
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getFaqs()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <Form method="POST" className="w-full" onSubmit={handleSubmit}>
        <FormGroup className="w-full">
          <Label for="question">question</Label>
          <Input
            id="question"
            name="question"
            type="text"
            className="w-full"
            placeholder={faqsData.question}
            required
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="answer">answer</Label>
          <Input
            id="answer"
            name="answer"
            type="textarea"
            placeholder={faqsData.answer}
            className="w-full"
            required
          />
        </FormGroup>
        <Button>update the faq</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default UpdateFaq;
