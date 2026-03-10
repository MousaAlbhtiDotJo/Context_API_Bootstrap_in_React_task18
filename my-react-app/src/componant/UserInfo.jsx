import React, { useContext } from 'react';
import { UserContext } from './UserContext'; 

const UserInfo = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="card mt-4 shadow-sm">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">User Information</h4>
      </div>
      <ul className="list-group list-group-flush">
        <li className="list-group-item"><strong>Name:</strong> {user.name}</li>
        <li className="list-group-item"><strong>Email:</strong> {user.email}</li>
        <li className="list-group-item"><strong>Phone:</strong> {user.phone}</li>
      </ul>
    </div>
  );
};

export default UserInfo;