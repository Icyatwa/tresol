import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAtom } from "jotai";
import { loggedInAtom } from "../App";

const UpdateProduct = () => {
  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [fileError,setFileError] = useState("")
    const [productData,setProductData] = useState([])
  const {productid} = useParams()

  const [loggedIn] = useAtom(loggedInAtom)
  const navigator = useNavigate()

  

  const getProducts = async () => {
    try {
      setLoading(true)
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.get(`https://itsam-backend.onrender.com/products/${productid}`, {
        headers: header,
      });
      setProductData(response.data.data)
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
      const response = await axios.patch(
        `https://itsam-backend.onrender.com/product/${productid}`,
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
    getProducts()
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
            className="w-full"
            placeholder={productData.name}
            required
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="productprice">product price</Label>
          <Input
            id="productprice"
            name="productprice"
            type="number"
            className="w-full"
            placeholder={productData.price}
            required
          />
        </FormGroup>
        <FormGroup className="w-full">
          <Label for="productimage">product image</Label>
          <span className="text-[rgb(0,0,30)] ml-3">*Please upload a JPG file and note that </span>
          <Input
            id="productimage"
            name="productimage"
            type="file"
            placeholder="product image"
            className="w-full"
            required
          />
          {<span className="text-red-500">{fileError}</span>}
        </FormGroup>
        <span className="text-[rgb(0,0,30)]">previous image</span>
        <img src={productData.imageurl} className="w-[200px] h-[100px] object-cover mb-2" alt="image in database"/>
        <Button>update the product</Button>
      </Form>
      {loading && <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
    </div>
  );
};

export default UpdateProduct;
