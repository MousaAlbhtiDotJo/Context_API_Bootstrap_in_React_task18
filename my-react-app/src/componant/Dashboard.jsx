import React, { useContext } from 'react';
import { UserContext } from './UserContext';
import UserInfo from './UserInfo'; 

const Dashboard = () => {
  const { user, theme, setTheme } = useContext(UserContext);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="container pt-4">
     
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Dashboard</h2>
        <button 
          className={`btn ${theme === 'light' ? 'btn-dark' : 'btn-light'}`} 
          onClick={toggleTheme}
        >
          Toggle Theme ({theme === 'light' ? 'Dark' : 'Light'})
        </button>
      </div>

      <div className="alert alert-success">
        Welcome, <strong>{user.name}</strong>! You have successfully logged in.
      </div>

    
      <UserInfo />
      
    </div>
  );
};

export default Dashboard;