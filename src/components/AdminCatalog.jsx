import React, { useState } from 'react';

export default function AdminCatalog({ products, onDeleteProduct, onEditProduct }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Edit fields state
  const [editName, setEditName] = useState('');
  const [editCalories, setEditCalories] = useState('');
  const [editProtein, setEditProtein] = useState('');
  const [editFat, setEditFat] = useState('');
  const [editCarbs, setEditCarbs] = useState('');

  const handleStartEdit = (product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditCalories(product.calories);
    setEditProtein(product.protein);
    setEditFat(product.fat);
    setEditCarbs(product.carbs);
  };

  const handleSaveEdit = (id) => {
    if (!editName || editCalories === '' || editProtein === '' || editFat === '' || editCarbs === '') return;
    onEditProduct(id, {
      name: editName,
      calories: Number(editCalories),
      protein: Number(editProtein),
      fat: Number(editFat),
      carbs: Number(editCarbs)
    });
    setEditingId(null);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card">
      <div className="card-title-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="card-title">🛢️ Список продуктов и готовых блюд </h2>
          
        </div>
        <span style={{ fontSize: '11px', fontWeight: 'bold', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '12px' }}>
          Всего: {products.length} позиций
        </span>
      </div>

      {/* Filter and instructions */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Поиск по названию блюда или продукта..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '35px' }}
          />
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
        </div>
      </div>



      {/* Products table */}
      <div className="list-table-container">
        {filteredProducts.length === 0 ? (
          <div className="empty-state" style={{ border: 'none' }}>
            <p style={{ fontWeight: 'bold' }}>Ничего не найдено</p>
            <p style={{ fontSize: '12px', color: 'var(--slate-500)', marginTop: '4px' }}>
              Продуктов с таким названием нет в справочнике.
            </p>
          </div>
        ) : (
          <table className="list-table">
            <thead>
              <tr>
                <th style={{ width: '34%' }}>Название продукта</th>
                <th style={{ width: '13%', textAlign: 'center' }}>Калории (100г)</th>
                <th style={{ width: '13%', textAlign: 'center' }}>Белки (100г)</th>
                <th style={{ width: '13%', textAlign: 'center' }}>Жиры (100г)</th>
                <th style={{ width: '13%', textAlign: 'center' }}>Углеводы (100г)</th>
                <th style={{ width: '14%', textAlign: 'right' }}>Действие</th>
               </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => {
                const isEditing = editingId === p.id;
                return (
                  <tr key={p.id}>
                    {/* Product Name */}
                    <td className="name">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="form-input"
                          style={{ padding: '6px 10px', fontSize: '12px' }}
                          required
                        />
                      ) : (
                        <span>{p.name}</span>
                      )}
                    </td>

                    {/* Cal */}
                    <td style={{ textAlign: 'center' }} className="number">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editCalories}
                          onChange={(e) => setEditCalories(e.target.value >= 0 ? Number(e.target.value) : '')}
                          className="form-input"
                          style={{ padding: '6px', fontSize: '11px', textAlign: 'center', width: '70px', margin: '0 auto' }}
                          min="0"
                          required
                        />
                      ) : (
                        <span>{p.calories}</span>
                      )}
                    </td>

                    {/* Protein */}
                    <td style={{ textAlign: 'center' }} className="number">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editProtein}
                          onChange={(e) => setEditProtein(e.target.value >= 0 ? Number(e.target.value) : '')}
                          className="form-input"
                          style={{ padding: '6px', fontSize: '11px', textAlign: 'center', width: '60px', margin: '0 auto' }}
                          step="0.1"
                          min="0"
                          required
                        />
                      ) : (
                        <span>{p.protein.toFixed(1)}</span>
                      )}
                    </td>

                    {/* Fat */}
                    <td style={{ textAlign: 'center' }} className="number">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editFat}
                          onChange={(e) => setEditFat(e.target.value >= 0 ? Number(e.target.value) : '')}
                          className="form-input"
                          style={{ padding: '6px', fontSize: '11px', textAlign: 'center', width: '60px', margin: '0 auto' }}
                          step="0.1"
                          min="0"
                          required
                        />
                      ) : (
                        <span>{p.fat.toFixed(1)}</span>
                      )}
                    </td>

                    {/* Carbs */}
                    <td style={{ textAlign: 'center' }} className="number">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editCarbs}
                          onChange={(e) => setEditCarbs(e.target.value >= 0 ? Number(e.target.value) : '')}
                          className="form-input"
                          style={{ padding: '6px', fontSize: '11px', textAlign: 'center', width: '60px', margin: '0 auto' }}
                          step="0.1"
                          min="0"
                          required
                        />
                      ) : (
                        <span>{p.carbs.toFixed(1)}</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="actions">
                      {isEditing ? (
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => handleSaveEdit(p.id)}
                            className="btn btn-primary"
                            style={{ padding: '5px 8px', borderRadius: '6px', minWidth: 'auto' }}
                            title="Сохранить"
                          >
                            💾
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="btn btn-secondary"
                            style={{ padding: '5px 8px', borderRadius: '6px', minWidth: 'auto' }}
                            title="Отмена"
                          >
                            -
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => handleStartEdit(p)}
                            className="btn btn-secondary"
                            style={{ padding: '6px 8px', borderRadius: '6px', minWidth: 'auto', color: 'var(--primary)' }}
                            title="Редактировать"
                          >
                            t
                          </button>
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="btn btn-secondary"
                            style={{ padding: '6px 8px', borderRadius: '6px', minWidth: 'auto', color: 'var(--danger)' }}
                            title="Удалить"
                          >
                            -
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}