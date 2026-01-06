import { Link } from "react-router-dom"
import "../components/styles.css"

function Contact(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <br></br>
        <h1>This is the contact page!!!!</h1>


        
        </div>        
        </>
    )
}

export default Contact