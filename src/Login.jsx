import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Инициализация демо-пользователей
  const initDemoUsers = () => {
    const users = JSON.parse(localStorage.getItem('meal_planner_users') || '[]');
    if (users.length === 0) {
      const demoUsers = [
        { id: 1, name: 'Иван Петров', username: 'user1', password: '123', role: 'user' },
        { id: 2, name: 'Администратор', username: 'admin', password: '123', role: 'admin' }
      ];
      localStorage.setItem('meal_planner_users', JSON.stringify(demoUsers));
    }
  };

  // Вызываем при монтировании компонента
  React.useEffect(() => {
    initDemoUsers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = JSON.parse(localStorage.getItem('meal_planner_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      localStorage.setItem('meal_planner_auth', JSON.stringify({
        isAuthenticated: true,
        role: user.role,
        username: user.username,
        name: user.name,
        userId: user.id
      }));
      onLogin(user.role, user);
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <div className="auth-header">
          <h2 className="auth-title">🍽️ КБЖY</h2>
          <p className="auth-subtitle">Дневник питания и анализатор</p>
        </div>

        {error && (
          <div className="auth-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="username">
              Логин
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="auth-input"
              placeholder="Введите логин"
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
              placeholder="Введите пароль"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-button"
          >
            Войти 
          </button>
        </form>

        <div className="auth-footer">
          <p>Нет аккаунта? <Link to="/register">Зарегаться</Link></p>
        </div>
      </div>
    </div>
  );
}