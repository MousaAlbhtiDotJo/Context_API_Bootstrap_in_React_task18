import { useState, useContext } from "react";
import { UserContext } from "./UserContext";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  const handleLogin = (e) => {
    e.preventDefault(); 
    
    
    setUser({ name, email, phone });
  };

  return (
    <div className="card w-50 mx-auto mt-5 p-4 shadow-sm">
      <h2 className="text-center mb-4">Login</h2>
      
      <form onSubmit={handleLogin}>
        <input 
          type="text" 
          className="form-control mb-3" 
          placeholder="User Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="email" 
          className="form-control mb-3" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          className="form-control mb-3" 
          placeholder="Phone Number" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          className="form-control mb-3" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;