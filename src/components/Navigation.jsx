import React from 'react'

function Navigation() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      
      <a class="navbar-brand fw-bold" href="#">Products</a>

     
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link active" href="/">Login</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/register">Sign Up</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
    </div>
  )
}

export default Navigation
