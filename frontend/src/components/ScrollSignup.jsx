import React from "react";
import { Link } from "react-router-dom";
import "../styles/ScrollSignup.css"

function ScrollSignup () {
    return (
        <div className="scroll-signup">
            <h1>See personalised recommendations</h1>
            <Link to="/signup" className="scroll-signup-btn">Sign Up</Link>
            <p className="scroll-p">New customer? <Link to="/signup" className="signup-link">Click Here</Link></p>
        </div>
    );
}

export default ScrollSignup;