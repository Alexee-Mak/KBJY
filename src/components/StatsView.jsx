import React from 'react';

export default function StatsView({ log, selectedDate, targets }) {
  const dailyItems = log.filter(item => item.date === selectedDate);

  const stats = dailyItems.reduce(
    (acc, curr) => {
      acc.calories += curr.calories;
      acc.protein += curr.protein;
      acc.fat += curr.fat;
      acc.carbs += curr.carbs;
      return acc;
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  );

  const elements = [
    {
      name: 'Калории',
      sub: 'Энергетическая ценность',
      current: Math.round(stats.calories),
      target: targets.calories,
      unit: 'ккал',
      icon: '🔥'
    },
    {
      name: 'Белки',
      sub: 'Строительный материал',
      current: Math.round(stats.protein),
      target: targets.protein,
      unit: 'г',
      icon: '🥩'
    },
    {
      name: 'Жиры',
      sub: 'Регуляция и гормоны',
      current: Math.round(stats.fat),
      target: targets.fat,
      unit: 'г',
      icon: '🥑'
    },
    {
      name: 'Углеводы',
      sub: 'Основной источник энергии',
      current: Math.round(stats.carbs),
      target: targets.carbs,
      unit: 'г',
      icon: '🌾'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Date Header Summary */}
      <div style={{
        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
        borderRadius: '24px',
        padding: '24px',
        color: '#ffffff'
      }}>
        <span style={{ fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', opacity: '0.9', letterSpacing: '0.8px' }}>Анализ рациона</span>
        <h2 style={{ fontSize: '22px', fontWeight: '800', marginTop: '4px' }}>Статистика по питанию за {selectedDate}</h2>

      </div>

      {/* Progress metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        {elements.map((el) => {
          const percentage = el.target > 0 ? Math.round((el.current / el.target) * 100) : 0;
          const deficit = Math.max(0, el.target - el.current);
          const surplus = Math.max(0, el.current - el.target);

          return (
            <div key={el.name} className="card" style={{ marginBottom: '0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '20px' }}>{el.icon}</span>
                    <div>
                      <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: 'var(--dark)' }}>{el.name}</h3>
                      <p style={{ fontSize: '10px', color: 'var(--slate-500)' }}>{el.sub}</p>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 'bold',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    padding: '2px 8px',
                    borderRadius: '10px'
                  }}>
                    {percentage}%
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', margin: '14px 0 8px 0' }}>
                  <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--dark)' }}>{el.current}</span>
                  <span style={{ fontSize: '11px', color: 'var(--slate-500)' }}>/ {el.target} {el.unit}</span>
                </div>

                <div className="progress-bar-bg" style={{ marginBottom: '12px' }}>
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${Math.min(100, percentage)}%` }}
                  />
                </div>
              </div>

              {/* Status information */}
              <div style={{ borderTop: '1px solid var(--slate-100)', paddingTop: '10px', marginTop: '10px', fontSize: '12px' }}>
                {deficit > 0 ? (
                  <span style={{ color: 'var(--slate-500)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>📉</span>
                    <span>Недоел от нормы: <strong>{deficit} {el.unit}</strong></span>
                  </span>
                ) : surplus > 0 ? (
                  <span style={{ color: 'var(--slate-500)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>📈</span>
                    <span>Превышено на: <strong>+{surplus} {el.unit}</strong></span>
                  </span>
                ) : (
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
                    👌 Норма выполнена!
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}