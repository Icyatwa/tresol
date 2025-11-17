import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useState,useEffect } from "react";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewProduct = () => {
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
      const file = data.get('productimage')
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
        "https://itsam-backend.onrender.com/products",
        data,
        {
          headers: header,
        }
      );
      setLoading(false)
      setStatus("product added successfully")
    } catch (err) {
        setLoading(false)
        setStatus("product failed to be added")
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
          <Label for="productname">product name</Label>
          <Input
            id="productname"
            name="productname"
            type="text"
            placeholder="product name"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="productprice">product price</Label>
          <Input
            id="productprice"
            name="productprice"
            type="number"
            placeholder="product price"
            className="w-full"
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="productimage">product image</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file</span>
          <Input
            id="productimage"
            name="productimage"
            type="file"
            placeholder="product image"
            className="w-full"
          />
          {<span className="text-red-500">{fileError}</span>}
        </FormGroup>
        <Button>add the product</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default NewProduct;
