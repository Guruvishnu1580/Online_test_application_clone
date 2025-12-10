import React from 'react';
import './NotificationCard.css';
 
const notificationData = {
  userName: 'John Doe',
  quizName: '"Pendent Dev Quiz"',
  score: '88%',
  userImage: 'https://i.ibb.co/L5rK5Qd/profile-image.jpg',
};
 
const NotificationCard = () => {
  const { userName, quizName, score, userImage } = notificationData;
 
  return (
<div className="card-container">
<div className="global-map-background">
<div className="notification-card-glass">
<div className="notification-content">
<div className="profile-image-wrapper">
<img src={userImage} alt={`${userName}'s profile`} className="profile-image" />
</div>
<div className="notification-text">
<span className="notification-label">Notification: </span>
<span className="notification-message">
                **{userName}** completed **{quizName}** with score of **{score}**
</span>
</div>
<div className="checkmark-icon">
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="11" fill="#1CFF00" opacity="0.15"/>
<path d="M9 16.2L4.8 12L3.4 13.4L9 19L21 7L19.6 5.6L9 16.2Z" fill="#1CFF00"/>
</svg>
</div>
</div>
</div>
</div>
</div>
  );
};
 
export default NotificationCard;