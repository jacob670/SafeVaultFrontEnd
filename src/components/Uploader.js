import React, { useEffect, useState } from 'react';
import { json, Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/uploader.css'

const Uploader = () => {
  const [application, setApplication] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setPasswordMessage('Current passwords do not match. Please check again.');
      return;

    } else {
      try {
        setPasswordMessage('');

        const response = await axios.post('http://localhost:5000/api/passwordinformation/pushInfo',
          {
            applicationName: application,
            username: username,
            password: password
          }, {
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (error) {
        alert('A network error has occured. Please try again.')
      }
    }
  };

  return (
    <div>
      <Link to="/" className="header">
        <h1>Safe Vault</h1>
      </Link>

      <br></br>
      <br></br>

      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="application">Application</label>
          <input
            required type="text"
            id="application"
            placeholder="Application"
            value={application}
            onChange={(e) => setApplication(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            required type="text"
            id="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            required type="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Confirm Password</label>
          <input
            required type="password"
            id="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className='password-message'>
          <p>{passwordMessage}</p>
        </div>

        <button type="submit" className="submit-button">Encrypt and Save</button>
      </form>
    </div>
  );
}

export default Uploader;