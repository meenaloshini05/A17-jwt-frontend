import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from "axios";


function Login() {
  
  const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();
  const [error, setError] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
            const res = await axios.post('http://localhost:8081/auth/login', {username, password});
            localStorage.setItem('token', res.data.token);
            alert("Login successful");
            navigate("/home");
        }catch(err){
            alert("Login failed");
        }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 rounded">
            <h3 className="text-center mb-4">Login</h3>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder='Enter name or email address'
                  required
                />
              </div>

             
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                   placeholder='Minimum 6 digit'
                  required
                  minLength="6"
                />
              </div>

              
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </form>

            <p className="text-center mt-3">
              Don’t have an account?{" "}
              <a href="/register" className="text-decoration-none">
                Register here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;



