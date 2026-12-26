import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

export default function Register({ onRegister }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [creditCard, setCreditCard] = useState('');
  const [cardPassword, setCardPassword] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim()) {
      setError('Введите ваше имя');
      return;
    }

    if (!username.trim()) {
      setError('Введите логин');
      return;
    }

    if (username.length < 3) {
      setError('Логин должен содержать минимум 3 символа');
      return;
    }

    if (!password) {
      setError('Введите пароль');
      return;
    }

    if (password.length <= 2) {
      setError('Пароль должен содержать больше 2 символов');
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('meal_planner_users') || '[]');
    if (existingUsers.some(u => u.username === username)) {
      setError(`Логин "${username}" уже занят`);
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      username: username.trim(),
      password: password,
      role: 'user',
    };

    existingUsers.push(newUser);
    localStorage.setItem('meal_planner_users', JSON.stringify(existingUsers));

    setSuccess('Регистрация прошла успешно! Теперь вы можете войти в систему.');
    
    setName('');
    setUsername('');
    setPassword('');
    setCreditCard('');
    setCardPassword('');
    setPassportNumber('');

    setTimeout(() => {
      setSuccess('');
    }, 3000);
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <div className="auth-header">
          <h2 className="auth-title">📝 Регистрация</h2>
        </div>

        {error && (
          <div className="auth-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="auth-success">
            <span>✅</span>
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="name">
              Ваше имя
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="auth-input"
              placeholder="Иван Сидоров"
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="username">
              Логин
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase())}
              className="auth-input"
              placeholder="akaki"
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="password">
              Пароль
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
              placeholder="минимум 3 символа"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-button"
          >
            Зарегистрироваться
          </button>
        </form>

        <div className="auth-footer">
          <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
        </div>
      </div>
    </div>
  );
}