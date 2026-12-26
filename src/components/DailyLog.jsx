import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DailyLog({
  products,
  log,
  onAddLogItem,
  onDeleteLogItem,
  selectedDate,
  setSelectedDate
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [weightGrams, setWeightGrams] = useState(100);

  // Filter products by name
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Find the selected product to show live preview of nutrients
  const chosenProduct = products.find(p => p.id === selectedProductId);

  // Daily consumed log items
  const dailyLogItems = log.filter(item => item.date === selectedDate);

  // Day totals
  const totals = dailyLogItems.reduce(
    (acc, curr) => {
      acc.calories += curr.calories;
      acc.protein += curr.protein;
      acc.fat += curr.fat;
      acc.carbs += curr.carbs;
      acc.weight += curr.weightGrams;
      return acc;
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0, weight: 0 }
  );

  const handleAddItemSubmit = (e) => {
    e.preventDefault();
    if (!selectedProductId) return;
    onAddLogItem(selectedDate, selectedProductId, weightGrams);
    // Reset selected product
    setSelectedProductId('');
    setWeightGrams(100);
    setSearchTerm('');
  };

  return (
    <div className="split-layout">
      {/* Logger form left panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Date Selector */}
        <div className="card" style={{ padding: '20px', marginBottom: '0' }}>
          <div className="form-group" style={{ marginBottom: '0' }}>
            <label className="form-label" htmlFor="log-date" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>📅</span>
              <span>Выберите дату ведения дневника:</span>
            </label>
            <input
              type="date"
              id="log-date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="form-input"
              style={{ fontWeight: '600' }}
            />
          </div>
        </div>

        {/* Add food form */}
        <div className="card" style={{ padding: '20px' }}>
          <h2 className="card-title" style={{ marginBottom: '15px', color: 'var(--primary)' }}>
            🍽️ Добавить блюдо за день
          </h2>

          <form onSubmit={handleAddItemSubmit}>
            {/* Search and drop-down selection */}
            <div className="form-group">
              <label className="form-label" htmlFor="product-search">Поиск блюда в базе продуктов:</label>
              <input
                type="text"
                id="product-search"
                placeholder="Поиск по названию..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ fontSize: '13px', marginBottom: '6px' }}
              />

              <select
                id="product-selector"
                size={5}
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="form-select"
                style={{ height: '110px', fontSize: '12px' }}
                required
              >
                {filteredProducts.length === 0 ? (
                  <option disabled style={{ color: 'var(--slate-500)', padding: '6px' }}>Ничего не найдено</option>
                ) : (
                  filteredProducts.map(p => (
                    <option key={p.id} value={p.id} style={{ padding: '4px' }}>
                      {p.name} ({p.calories} ккал / {p.protein}Б {p.fat}Ж {p.carbs}У)
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Serving Grams */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label" htmlFor="serving-weight">Вес порции (г):</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    type="button"
                    onClick={() => setWeightGrams(100)}
                    className="btn btn-secondary"
                    style={{ padding: '2px 8px', fontSize: '10px', borderRadius: '4px' }}
                  >
                    100г
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeightGrams(200)}
                    className="btn btn-secondary"
                    style={{ padding: '2px 8px', fontSize: '10px', borderRadius: '4px' }}
                  >
                    200г
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeightGrams(300)}
                    className="btn btn-secondary"
                    style={{ padding: '2px 8px', fontSize: '10px', borderRadius: '4px' }}
                  >
                    300г
                  </button>
                </div>
              </div>

              <input
                type="number"
                id="serving-weight"
                value={weightGrams}
                onChange={(e) => setWeightGrams(Math.max(1, Math.min(5000, Number(e.target.value))))}
                placeholder="В граммах"
                className="form-input"
                min="1"
                max="5000"
                required
              />
            </div>

            {/* Live calculation preview */}
            {chosenProduct && (
              <div style={{
                backgroundColor: 'var(--primary-light)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '15px'
              }}>
                <p style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--primary-hover)', marginBottom: '8px' }}>
                  Пищевая ценность порции ({weightGrams}г):
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', textAlign: 'center' }}>
                  <div style={{ backgroundColor: '#fff', padding: '6px', borderRadius: '4px', border: '1px solid var(--slate-100)' }}>
                    <p style={{ fontSize: '9px', color: 'var(--slate-500)' }}>Ккал</p>
                    <p style={{ fontSize: '12px', fontWeight: 'bold' }}>{Math.round((chosenProduct.calories * weightGrams) / 100)}</p>
                  </div>
                  <div style={{ backgroundColor: '#fff', padding: '6px', borderRadius: '4px', border: '1px solid var(--slate-100)' }}>
                    <p style={{ fontSize: '9px', color: 'var(--slate-500)' }}>Белки</p>
                    <p style={{ fontSize: '12px', fontWeight: 'bold' }}>{((chosenProduct.protein * weightGrams) / 100).toFixed(1)}г</p>
                  </div>
                  <div style={{ backgroundColor: '#fff', padding: '6px', borderRadius: '4px', border: '1px solid var(--slate-100)' }}>
                    <p style={{ fontSize: '9px', color: 'var(--slate-500)' }}>Жиры</p>
                    <p style={{ fontSize: '12px', fontWeight: 'bold' }}>{((chosenProduct.fat * weightGrams) / 100).toFixed(1)}г</p>
                  </div>
                  <div style={{ backgroundColor: '#fff', padding: '6px', borderRadius: '4px', border: '1px solid var(--slate-100)' }}>
                    <p style={{ fontSize: '9px', color: 'var(--slate-500)' }}>Углев</p>
                    <p style={{ fontSize: '12px', fontWeight: 'bold' }}>{((chosenProduct.carbs * weightGrams) / 100).toFixed(1)}г</p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!selectedProductId}
              className="btn btn-primary"
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <span>+</span>
              <span>Добавить в дневник</span>
            </button>
          </form>

          <div style={{ display: 'flex', gap: '8px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--slate-100)', fontSize: '11px', color: 'var(--slate-500)' }}>
            <span>?</span>
            <p>
              Вы можете предложить новое блюдо админу на вкладке{' '}
              <Link to="/proposals" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'underline' }}>
                Предложить блюдо
              </Link>.
            </p>
          </div>
        </div>
      </div>

      {/* Diary logs view right panel */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 className="card-title">Записи за день ({selectedDate})</h2>
              <p className="card-subtitle">Список употребленной вами пищи за выбранную дату</p>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 'bold', backgroundColor: 'var(--slate-100)', color: 'var(--slate-500)', padding: '4px 8px', borderRadius: '10px' }}>
              {dailyLogItems.length} поз.
            </span>
          </div>

          {dailyLogItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🍽️</div>
              <p style={{ fontWeight: 'bold', color: 'var(--slate-500)' }}>Дневник пуст за этот день</p>
              <p style={{ fontSize: '12px', color: 'var(--slate-500)', marginTop: '4px' }}>
                Воспользуйтесь формой слева, чтобы добавить продукты, характеристики которых хотите учесть.
              </p>
            </div>
          ) : (
            <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
              {dailyLogItems.map((item) => (
                <div key={item.id} className="log-item">
                  <div className="log-item-details">
                    <p className="log-item-title">{item.productName}</p>
                    <div className="log-item-meta">
                      <span>Вес: <strong>{item.weightGrams}г</strong></span>
                      <span>Б: <strong>{item.protein}г</strong></span>
                      <span>Ж: <strong>{item.fat}г</strong></span>
                      <span>У: <strong>{item.carbs}г</strong></span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span className="log-item-calories">
                      {item.calories} ккал
                    </span>
                    <button
                      onClick={() => onDeleteLogItem(item.id)}
                      className="delete-icon-btn"
                      title="Удалить запись"
                    >
                      <span>-</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sum totals footer */}
        {dailyLogItems.length > 0 && (
          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid var(--slate-100)' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--slate-500)', textTransform: 'uppercase', marginBottom: '12px' }}>
              Всего вы набрали за день:
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '10px', borderRadius: '10px' }}>
                <span style={{ fontSize: '9px', textTransform: 'uppercase', opacity: '0.9', display: 'block' }}>Калории</span>
                <p style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '2px' }}>{Math.round(totals.calories)} ккал</p>
              </div>

              <div style={{ backgroundColor: 'var(--slate-100)', padding: '10px', borderRadius: '10px' }}>
                <span style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--slate-500)', display: 'block' }}>Белки</span>
                <p style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--dark)', marginTop: '2px' }}>{totals.protein.toFixed(1)} г</p>
              </div>

              <div style={{ backgroundColor: 'var(--slate-100)', padding: '10px', borderRadius: '10px' }}>
                <span style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--slate-500)', display: 'block' }}>Жиры</span>
                <p style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--dark)', marginTop: '2px' }}>{totals.fat.toFixed(1)} г</p>
              </div>

              <div style={{ backgroundColor: 'var(--slate-100)', padding: '10px', borderRadius: '10px' }}>
                <span style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--slate-500)', display: 'block' }}>Углеводы</span>
                <p style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--dark)', marginTop: '2px' }}>{totals.carbs.toFixed(1)} г</p>
              </div>
            </div>
            <p style={{ fontSize: '10px', color: 'var(--slate-500)', textAlign: 'right', marginTop: '8px' }}>
              Общий вес съеденного: <strong>{totals.weight}г</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}