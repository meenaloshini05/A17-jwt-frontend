import React from 'react'
import { useState } from 'react'
import { data, useNavigate } from 'react-router-dom';
import axios from "axios";
import { useEffect } from 'react';

function Home() {
  const[title, setTitle] = useState("");
      const[description, setDescription] = useState("");
      const[price, setPrice] = useState("");
      const[products, setProducts] = useState("");

      const addProduct = async (e) => {
    e.preventDefault();
    try{
           await axios.post('http://localhost:8081/products/add', {title, description, price});
           
          alert("Products added");
           setTitle("");
           setDescription("");
           setPrice("");
            fetchProduct();
        }catch(err){
           console.log(err);
        }
  };

  const fetchProduct= async () => {
      try{
        const res= await axios.get("http://localhost:8081/products");
        setProducts(res.data);
      }catch(err){
        console.error(err);
      }
    }; 

  
  useEffect(() =>{
    
    fetchProduct();
  }, []);
  console.log(products);
  return (
    
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 rounded">
            <h3 className="text-center mb-4">PRODUCT MANAGEMENT</h3>
      
      <form onSubmit={addProduct}>
        <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder='Enter Title'
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-control"
                  value={description}
                  
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder='Enter Description'
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  type="text"
                  className="form-control"
                  value={price}
                  
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder='Enter Price'
                  required
                />
              </div>
        
        <button type="submit" className="btn btn-primary w-100">
               Add Product
              </button>
      </form>
    
    </div>
</div>
    </div>
    <h3 className="mb-4">Available Products</h3>
      {products.length > 0 ? (
        <table className="table table-bordered table-hover shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Description</th>
              <th>Price (₹)</th>
            </tr>
          </thead>
          <tbody>
            {products.map((data, index) => (
              <tr key={data._id}>
                <td>{index + 1}</td>
                <td>{data.title}</td>
                <td>{data.description}</td>
                <td>{data.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center">No products available.</p>
      )}
      
    </div>
  
   
   
  
  )
}
export default Home;
