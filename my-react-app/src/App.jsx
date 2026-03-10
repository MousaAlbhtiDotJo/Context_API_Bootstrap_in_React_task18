import { useState } from 'react';
import { UserContext } from './componant/UserContext'; 
import Login from './componant/Login';      
import Dashboard from './componant/Dashboard'; 
import "bootstrap/dist/css/bootstrap.min.css"; 

function App() {
  const [user, setUser] = useState(null);
  
  const [theme, setTheme] = useState("light");

  return (
    <UserContext.Provider value={{ user, setUser, theme, setTheme }}>
      
      <div className={theme === "dark" ? "bg-dark text-light min-vh-100 p-4" : "bg-light text-dark min-vh-100 p-4"}>
        
        {user ? <Dashboard /> : <Login />}

      </div>

    </UserContext.Provider>
  );
}

export default App;