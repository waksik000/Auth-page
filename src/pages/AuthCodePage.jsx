import React, { useState } from 'react';
import CodeInput from '../components/CodeInput';
import { useNavigate } from 'react-router-dom';
import { verifyCodeApi } from '../api/Auth';
import { useAuth } from '../contexts/AuthContext';
import './AuthCodePage.css';

const AuthCodePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleCodeComplete = async (code) => {
    setIsLoading(true);
    setError('');

    try {
      await verifyCodeApi({ code });
      login({ userId: 'Artem2', email: 'artemoff256@gmail.com' });
      navigate('/main');
    } catch (err) {
      setError(err.message || 'Неверный код');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-code-page">
      <h2>Введите код подтверждения</h2>
      <CodeInput onComplete={handleCodeComplete} length={6} />
      {error && <div className="error-message">{error}</div>}
      {isLoading && <div>Проверка кода...</div>}
    </div>
  );
};

export default AuthCodePage;
