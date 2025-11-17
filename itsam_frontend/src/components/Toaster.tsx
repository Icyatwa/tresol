export default function Toaster({message}:any){
    return(
        <div className="toaster">
            <span className="toaster-message">{message}</span>
        </div>
    )
}