import React from 'react';
import AuthPage from './pages/AuthPage';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path='/' element={<AuthPage/>}/>
      <Route path='/authcode' element={<AuthPage/>}/>
    </Routes>
  );
}

export default App;
