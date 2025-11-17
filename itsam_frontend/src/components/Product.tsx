interface Props {
  data : {
    readonly id : string,
    imageurl: string,
    name: string,
    price: number
  },
  setProductId: (productId: string) => void,
  setPopUp: (calbackFunction: (previousState:any)=>any)=>void
}

export default function Product({setPopUp, data,setProductId}:Props){
  const handleButtonClick = ()=>{
    setProductId(data.id)
    setPopUp(prev =>!prev)
  }
    return(
        <div className="service" key={data.id}>
        <img
          src={data.imageurl}
          alt=""
          className="back-ground"
        />
        <button className="pay-service" onClick={handleButtonClick}>
          Book service
        </button>
        <div className="name-price">
          <span>{data.name}</span>
          <span className="price">${data.price}</span>
        </div>
      </div>
    )
}