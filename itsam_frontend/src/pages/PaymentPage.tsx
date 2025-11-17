// importing the router functins to get url data 
import { useParams } from "react-router-dom"

export default function PaymentPage(){
    const {orderid} = useParams()


    return(
        <div className="payment">
            <span>copy this order code or memorize it, you will need it at checkout page!</span>
            <span className="purchase_code">{orderid}</span>
            <a href="https://itsam-backend.onrender.com" target="_blank" rel="noopener noreferrer">Go to checkout</a>
        </div>
        
    )
}