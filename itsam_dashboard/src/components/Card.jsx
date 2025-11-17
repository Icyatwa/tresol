import { Link } from "react-router-dom"

const Card = ({destination, caption}) => {
    return(
        <Link to={destination} className="bg-[rgb(0,0,30)] rounded-lg flex flex-col justify-center items-center w-[300px] h-[150px] text-gray-50">
            {caption}
        </Link>
    )
}

export default Card