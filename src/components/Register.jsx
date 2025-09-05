import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';



function Register() {
  const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const[role, setRole] = useState("");
    const navigate = useNavigate();
  const [error, setError] = useState("");

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
            await axios.post("http://localhost:8081/auth/register", {username, password, role});
            alert("Registration successful");
            navigate("/");
        }catch(err){
            console.error(err);            
        }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 rounded">
            <h3 className="text-center mb-4">Register</h3>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
             
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  
                  onChange={(e) => setUsername(e.target.value)} 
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
                  required
                   minLength="6"
                />
              </div>

             
              <div className="mb-3">
                <label className="form-label">Role</label>
                <input
                  type="text"
                  className="form-control"
                  name="role"
                 
                  onChange={(e) => setRole(e.target.value)}
                  required
                 
                />
              </div>

             
              <button type="submit" className="btn btn-primary w-100">
                Register
              </button>
            </form>

            <p className="text-center mt-3">
              Already have an account?{" "}
              <a href="/" className="text-decoration-none">
                Login here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;



