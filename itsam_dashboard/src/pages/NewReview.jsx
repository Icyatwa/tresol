import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useState,useEffect } from "react";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewReview = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [fileError,setFileError] = useState("")
  const [fileError2,setFileError2] = useState("")
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true)
    setStatus("processing...")
    try {
      const data = new FormData(event.target);

      // checkin if the uploaded file is a jpeg
      const file = data.get('reviewerimage')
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
      // checkin if the uploaded file is a jpeg
      const file2 = data.get('signatureimage')
      if(file.type === 'image/jpeg'){
        const filename = file.name.split('.')
        const ext = filename[filename.length-1]
        if(ext !== 'jpg'){
          setFileError2("file not JPG")
          throw new Error('file not JPG')
        }
      }else{
        setFileError("received a non JPG file")
        throw new Error('received a non JPG file')
      }


      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post(
        "https://itsam-backend.onrender.com/reviews",
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setStatus("review added successfully")
    } catch (err) {
        setLoading(false)
        setStatus("review failed to be added")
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
          <Label for="name">reviewer name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="name"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="instagramlink">reviewer instagram</Label>
          <Input
            id="instagramlink"
            name="instagramlink"
            type="text"
            placeholder="instagram link"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="description">review content</Label>
          <Input
            id="description"
            name="description"
            type="textarea"
            placeholder="review content..."
            className="w-full min-h-[300px]"
          />
        </FormGroup>

        <FormGroup className="w-full">
          <Label for="reviewerimage">reviewer image</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file</span>
          <Input
            id="reviewerimage"
            name="reviewerimage"
            type="file"
            placeholder="reviewer image"
            className="w-full"
          />
          {<span className="text-red-500">{fileError}</span>}
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="signatureimage">signature image</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file</span>
          <Input
            id="signatureimage"
            name="signatureimage"
            type="file"
            placeholder="signature image"
            className="w-full"
          />
          {<span className="text-red-500">{fileError2}</span>}
        </FormGroup>
        <Button>add the review</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default NewReview;
