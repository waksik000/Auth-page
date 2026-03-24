import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.jsx';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="profile-page">
        <p>Пожалуйста, войдите в систему для просмотра профиля</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <h1>Профиль пользователя</h1>
      <div className="user-info">
        <div className="info-item">
          <p>ID:</p> {user.userId}
        </div>
        <div className="info-item">
          <p>Email:</p> {user.email}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
