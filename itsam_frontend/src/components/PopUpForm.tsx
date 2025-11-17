import axios from "axios"
import { useNavigate } from "react-router-dom"


export default function PopUpForm({setToaster,setToasterMessage,productid}:any) {
  const navigator = useNavigate()

  const handleFormSubmit = async(e:any)=>{
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl"
    const headers = {
      'apiKey':apiKey,
      'Content-Type':'multipart/form-data'
    }
    try{
      const data = await axios.post('https://itsam-backend.onrender.com/myOrder',formData,{headers:headers})
      const orderid = data.data.data
      console.log(orderid)

      if(orderid !== '' || orderid !== null || orderid !== undefined){
        const url = `/payment/${orderid}`
        return navigator(url)
      }

    }catch(err:any){
      setToaster(false)
      setToasterMessage(err.message)
      setToaster(true)
    }
  }
  return (
    <div className="confirm">
      <h1>Confirm Payment</h1>
      <span>read before confirmation</span>
      <p>
        the form below is the going to get your data. your data is stored in our
        databases. the telephone numbers you provide withus is the one we send
        you the negotiation link so, make sure to provide the right one.
      </p>
      <form action="" method="post" onSubmit={handleFormSubmit} encType="multipart/form-data">
        <input type="hidden" value={productid} name="serviceid" />
        <input type="text" name="names" required placeholder="names" />
        <input type="email" name="email" required placeholder="email" />
        <input type="tel" name="telephone" required placeholder="telephone" />
        <input type="submit" value="Confirm" className="submit"/>
      </form>
    </div>
  );
}
