import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const UpdateCompany = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [fileError,setFileError] = useState("")
    const [companyData,setCompanyData] = useState([])
  const {companyid} = useParams()

  const [loggedIn] = useAtom(loggedInAtom)
  const navigator = useNavigate()

  

  const getCompany = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/companies/${companyid}`, {
        headers: header,
      });
      setCompanyData(response.data.data)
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

      // checkin if the uploaded file is a jpeg
      const file = data.get('companyid')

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
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/companies/${companyid}`,
        data,
        {
          headers: header,
        }
      );

      console.log(response)
      setLoading(false)
      setStatus("company updation successfully")
    } catch (err) {
        console.log(err)
        setLoading(false)
        setStatus("company failed to be updated")
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
    getCompany()
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start">
      <Form method="POST" className="w-full" onSubmit={handleSubmit}>
        <FormGroup className="w-full">
          <Label for="productname">company name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            className="w-full"
            placeholder={companyData.name}
            required
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="companyimage">company logo</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file and note that </span>
          <Input
            id="companyimage"
            name="companyimage"
            type="file"
            placeholder="comapny logo"
            className="w-full"
            required
          />
          {<span className="text-red-500">{fileError}</span>}
           <img src={companyData.imageurl} alt="image in database" srcset="" />
        </FormGroup>
        <Button>update the company</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default UpdateCompany;
