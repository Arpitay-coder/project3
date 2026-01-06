import { Link } from "react-router-dom";
import "../components/styles.css";



function About(){
    return(
        <>
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">contact</Link>
        <br></br>
        <h1>This is About page</h1>
        </>
    )
}

export default About