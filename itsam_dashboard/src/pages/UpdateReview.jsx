import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const UpdateReview = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [fileError,setFileError] = useState("")
  const [fileError2,setFileError2] = useState("")
  const [error,setError] = useState("")
    const [reviewData,setReviewData] = useState({})
  const {reviewid} = useParams()

  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  

  const getReviews = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/reviews/${reviewid}`, {
        headers: header,
      });
      setReviewData(response.data.data)
      setLoading(false)
    } catch (err) {
      setError("failed to get reviews")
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
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/reviews/${reviewid}`,
        data,
        {
          headers: header,
        }
      );

      console.log(response)
      setLoading(false)
      setStatus("product updation successfully")
    } catch (err) {
        console.log(err)
        setLoading(false)
        setStatus("product failed to be updated")
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getReviews()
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
            placeholder={reviewData.name}
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="instagramlink">reviewer instagram</Label>
          <Input
            id="instagramlink"
            name="instagramlink"
            type="text"
            placeholder={reviewData.instagramlink}
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="description">review content</Label>
          <Input
            id="description"
            name="description"
            type="textarea"
            placeholder={reviewData.description}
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
        <Button>update the review</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default UpdateReview;
