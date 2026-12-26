import React from 'react';

export default function AdminProposals({ proposals, onApprove, onReject }) {
  const pendingItems = proposals.filter((item) => item.status === 'pending');

  return (
    <div className="card">
      <div className="card-title-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="card-title">✉️ Заявки пользователей на добавление еды / блюд</h2>
        </div>
      </div>

      {pendingItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"></div>
          <p style={{ fontWeight: 'bold', color: 'var(--slate-500)', fontSize: '14px' }}>Все заявки обработаны!</p>
          <p style={{ fontSize: '12px', color: 'var(--slate-500)', marginTop: '4px' }}>
            Новых предложений блюд от пользователей пока не поступало.
          </p>
        </div>
      ) : (
        <div className="list-table-container">
          <table className="list-table">
            <thead>
              <tr>
                <th>Предложенное блюдо</th>
                <th style={{ textAlign: 'center' }}>Калории</th>
                <th style={{ textAlign: 'center' }}>Белки</th>
                <th style={{ textAlign: 'center' }}>Жиры</th>
                <th style={{ textAlign: 'center' }}>Углеводы</th>
                <th style={{ textAlign: 'center' }}>Автор</th>
                <th style={{ textAlign: 'right' }}>Решение</th>
              </tr>
            </thead>
            <tbody>
              {pendingItems.map((item) => (
                <tr key={item.id}>
                  <td className="name">{item.name}</td>
                  <td style={{ textAlign: 'center' }} className="number">{item.calories}</td>
                  <td style={{ textAlign: 'center' }} className="number">{item.protein}</td>
                  <td style={{ textAlign: 'center' }} className="number">{item.fat}</td>
                  <td style={{ textAlign: 'center' }} className="number">{item.carbs}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 'bold',
                      color: 'var(--primary)'
                    }}>
                      {item.submittedByName || item.submittedBy || 'Неизвестный'}
                    </span>
                    <br />
                    <span style={{ fontSize: '9px', color: 'var(--slate-500)' }}>
                      @{item.submittedBy}
                    </span>
                  </td>
                  <td className="actions">
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => onApprove(item.id)}
                        className="btn btn-primary"
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '11px',
                          gap: '4px'
                        }}
                        title="Одобрить и добавить в справочник"
                      >
                        + <span>Одобрить</span>
                      </button>
                      <button
                        onClick={() => onReject(item.id)}
                        className="btn btn-danger"
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '11px',
                          gap: '4px'
                        }}
                        title="Отклонить заявку"
                      >
                        - <span>Отклонить</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}