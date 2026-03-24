import React from 'react';
import { Link } from 'react-router-dom';
import './MainPage.css';

const MainPage = () => {
  return (
    <div className="main-page">
      <header className="main-header">
        <h1>Добро пожаловать на главную страницу!</h1>
        <nav>
          <Link to="/profile" className="nav-link">Профиль</Link>
        </nav>
      </header>
      <main className="main-content">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate aliquid quasi fuga ut reprehenderit quod provident harum tenetur esse? Suscipit, architecto. Eligendi animi aliquam exercitationem provident cum. Vero, velit magnam.</p>
      </main>
    </div>
  );
};

export default MainPage;
