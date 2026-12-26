import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ role, setRole, pendingCount, user, onLogout }) {
  const location = useLocation();
  const isUser = role === 'user';

  // Define navigation items dynamically depending on the current role
  const navItems = isUser
    ? [
        { to: '/', label: 'Дневник питания', icon: '👤' },
        { to: '/stats', label: 'Моя Статистика', icon: '📖' },
        { to: '/proposals', label: 'Предложить блюдо', icon: '➕' },
      ]
    : [
        { to: '/admin', label: 'База продуктов', icon: '🛢️' },
        { to: '/admin-add', label: 'Добавить продукт', icon: '➕' },
        { to: '/admin-proposals', label: 'Заявки пользователей', icon: '✉️', badge: pendingCount },
      ];

  return (
    <header className="app-header">
      <div className="header-inner">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-icon">🍽️</div>
          <div className="logo-title">
            <h1>КБЖY</h1>
          </div>
        </div>

        {/* Navigation items links */}
        <nav className="nav-links">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span style={{
                    backgroundColor: 'var(--danger)',
                    color: 'white',
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '10px',
                    fontWeight: 'bold',
                    marginLeft: '4px'
                  }}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Блок пользователя и кнопка выхода */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--dark)' }}>
              {user?.name || (role === 'admin' ? 'Администратор' : 'Пользователь')}
            </div>
            <div style={{ fontSize: '10px', color: 'var(--slate-500)' }}>
              {role === 'admin' ? '👑 Админ' : '👤 Юзер'}
            </div>
          </div>
          <button
            onClick={onLogout}
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: '12px' }}
            title="Выйти"
          >
            🚪 Выйти
          </button>
        </div>
      </div>
    </header>
  );
}