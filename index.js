import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function Greeting({ onCreateClick, onLoginClick }) {
  return (
    <div className="welcome-container">
      <div className="circle">1</div>
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, <br />consectetur adipiscing elit.</p>
      <form className="button-group">
        <button
          className="create-btn"
          onClick={(e) => {
            e.preventDefault();
            onCreateClick();
          }}
        >
          Create Account
        </button>
        <button
          className="login-btn"
          onClick={(e) => {
            e.preventDefault();
            onLoginClick();
          }}
        >
          Already Registered? Login
        </button>
      </form>
    </div>
  );
}

function CreateAccount({ onLoginSuccess }) {
  return (
    <div className="create-account-container">
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <form
        className="login-form"
        onSubmit={(e) => {
          e.preventDefault(); // Prevent page reload
          onLoginSuccess();   // Switch to AccountSettings
        }}
      >
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" required />
        <label>Password</label>
        <input type="password" placeholder="Enter password" required />
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
}

function AccountSettings() {
  return (
    <div className="account-settings">
      <h2>Account Settings</h2>

      <div className="profile-section">
        <img
          src={`${process.env.PUBLIC_URL}/1.jpg`}
          alt="Profile"
          className="profile-pic"
        />
        <div className="user-info">
        <p><strong>Name:</strong> Marry Doe</p>
        <p className="email"><strong>Email:</strong> Marry@Gmail.Com</p>
      </div>
      </div>

      <p className="description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,<br />
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna<br />
        Aliquyam Erat, Sed Diam.
      </p>

      
    </div>
  );
}
function CreateAccountPage() {
  const [isAgency, setIsAgency] = useState('yes');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Account created!');
  };

  return (
    <div className="create-account-wrapper">
      <h2>Create Your PopX Account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <form className="create-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />
        <input type="text" placeholder="Company Name" required />

        <div className="agency-toggle">
          <label>Are you an agency?</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={isAgency === 'yes'}
                onChange={() => setIsAgency('yes')}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="agency"
                value="no"
                checked={isAgency === 'no'}
                onChange={() => setIsAgency('no')}
              />
              No
            </label>
          </div>
        </div>

        <button type="submit" className="create-account-btn">
          Create Account
        </button>
      </form>
    </div>
  );
}


function First() {
  const [screen, setScreen] = useState('welcome');

  return (
    <>
      {screen === 'welcome' && (
        <Greeting
          onCreateClick={() => setScreen('create')}
          onLoginClick={() => setScreen('signup')}
        />
      )}
      {screen === 'create' && (
        <CreateAccount onLoginSuccess={() => setScreen('account')} />
      )}
      {screen === 'signup' && <CreateAccountPage />}
      {screen === 'account' && <AccountSettings />}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<First />);