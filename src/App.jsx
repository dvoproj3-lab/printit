import {useState} from 'react';
import{
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom';

import './App.css'
import Upload from './Upload.jsx';
import Register from './Register.jsx';
import Dashboard from './Dashboard.jsx';

function Login() {
  const navigate=useNavigate();
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');


  return (
    <div className="Login-container">
      <h1>Welcome to Printit</h1>
      <p>Your one-stop solution for all printing needs.</p>

      <div className="login-section">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>

      <label htmlFor="username">Username:</label>
      <input
        type="text"
        id="username"
        name="username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        required/>

      <label htmlFor="password">Password:</label>
      <input
        type="password"
        id="password"
        name="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required/>

      <button type="submit">Login</button>

    </form>
        <a onClick={() => navigate('/Register')}>New User? Register here</a>
      </div>
    </div>
  );
    function handleLogin(event){
    event.preventDefault();
    if(username==='admin' && password==='1234'){
      navigate('/Dashboard');
    }
    else{
      alert('Invalid username or password');
    }
  }
}

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Upload" element={<Upload />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
  );
}
export default App;