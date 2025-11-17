import Loading from "./../assets/icons/loading.gif"
export default function Loader(){
    return(
        <div className="loading">
            <div className="loading-logo">
                <img src={Loading} alt="" />
            </div>
        </div>
    )
}