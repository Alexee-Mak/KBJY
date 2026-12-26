import React, { useState } from 'react';

export default function AdminAddProduct({ onAddProduct }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [carbs, setCarbs] = useState('');
  const [alert, setAlert] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || calories === '' || protein === '' || fat === '' || carbs === '') return;

    onAddProduct({
      name,
      calories: Number(calories),
      protein: Number(protein),
      fat: Number(fat),
      carbs: Number(carbs)
    });

    setName('');
    setCalories('');
    setProtein('');
    setFat('');
    setCarbs('');

    setTimeout(() => {
      setAlert('');
    }, 4000);
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <div className="card">
        <div className="card-title-group">
          <div className="card-title-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <span>💾</span>
          </div>
          <div>
            <h2 className="card-title"> Добавить новый продукт в бд</h2>
            
          </div>
        </div>

        {alert && (
          <div className="banner banner-success" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>+</span>
            <span>{alert}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="add-name">Название продукта / блюдо:</label>
            <input
              type="text"
              id="add-name"
              placeholder="салат под шубой"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="add-cal">Калории (на 100г):</label>
              <input
                type="number"
                id="add-cal"
                placeholder="ккал"
                value={calories}
                onChange={(e) => setCalories(e.target.value >= 0 ? e.target.value : '')}
                className="form-input"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="add-prot">Белки (г на 100г):</label>
              <input
                type="number"
                id="add-prot"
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
              <label className="form-label" htmlFor="add-fat">Жиры (г на 100г):</label>
              <input
                type="number"
                id="add-fat"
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
              <label className="form-label" htmlFor="add-car">Углеводы (г на 100г):</label>
              <input
                type="number"
                id="add-car"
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
            id="add-product-submit-btn"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
          >
            Добавить в базу продуктов
          </button>
        </form>
      </div>
    </div>
  );
}