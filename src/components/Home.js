import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './css/uploader.css'

const Home = () => {
  return (
    <div>
        <div className='home-header'>
            <h1>Safe Vault</h1>
        </div>

        <Link to="/Uploader" className="link">
            <h2>Upload New Information</h2>
        </Link>

        <br></br>

        <Link to="/Reciever" className="link">
            <h2>Retrieve a Username/Password</h2>
        </Link>
    </div>
  );
}

export default Home;