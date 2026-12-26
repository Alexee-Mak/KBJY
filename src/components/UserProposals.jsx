import React, { useState } from 'react';

export default function UserProposals({ onProposeProduct }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [carbs, setCarbs] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !calories || !protein || !fat || !carbs) return;

    onProposeProduct({
      name,
      calories: Number(calories),
      protein: Number(protein),
      fat: Number(fat),
      carbs: Number(carbs),
    });

    
    setName('');
    setCalories('');
    setProtein('');
    setFat('');
    setCarbs('');

    setTimeout(() => {
      setSuccessMsg('');
    }, 4500);
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <div className="card">
        <div className="card-title-group">
          <div className="card-title-icon">💡</div>
          <div>
            <h2 className="card-title">Предложить продукт или готовое блюдо</h2>
           
          </div>
        </div>

        {successMsg && (
          <div className="banner banner-success" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="prop-name">Название блюда / продукта:</label>
            <input
              type="text"
              id="prop-name"
              placeholder=" Оливье с колбасой"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="prop-cal">Калорийность (на 100г):</label>
              <input
                type="number"
                id="prop-cal"
                placeholder="ккал"
                value={calories}
                onChange={(e) => setCalories(e.target.value >= 0 ? e.target.value : '')}
                className="form-input"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="prop-prot">Белки (г на 100г):</label>
              <input
                type="number"
                id="prop-prot"
                placeholder="г"
                value={protein}
                onChange={(e) => setProtein(e.target.value >= 0 ? e.target.value : '')}
                className="form-input"
                step="0.1"
                min="0"
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="prop-fat">Жиры (г на 100г):</label>
              <input
                type="number"
                id="prop-fat"
                placeholder="г"
                value={fat}
                onChange={(e) => setFat(e.target.value >= 0 ? e.target.value : '')}
                className="form-input"
                step="0.1"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="prop-car">Углеводы (г на 100г):</label>
              <input
                type="number"
                id="prop-car"
                placeholder="г"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value >= 0 ? e.target.value : '')}
                className="form-input"
                step="0.1"
                min="0"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            id="submit-proposal-btn"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
          >
            <span>Отправить заявку</span>
          </button>
        </form>
      </div>
    </div>
  );
}
