import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("http://127.0.0.1:5000/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                alert('Signup successful! Redirecting to login...');
                window.location.href = "/login";
            } else {
                alert(data.error || 'Signup failed');
            }

        } catch (err) {
            console.error("Signup error:", err);
            alert("Error connecting to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="loginpage-box">
                <div className="login-header">
                    <h2 className="login-title">Create Account</h2>
                </div>

                <form onSubmit={handleSignup}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your Email"
                            required 
                        />
                    </div>
                
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your Password"
                            required 
                        />
                    </div>

                    <button type="submit" className="loginpage-btn" disabled={loading}>
                        {loading ? "Signing up..." : "Sign Up"}
                    </button>

                    <p className="signup-text">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Signup;