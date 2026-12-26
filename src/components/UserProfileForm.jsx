import React, { useState } from 'react';

export default function UserProfileForm({ profile, onUpdateProfile, targets }) {
  const [weight, setWeight] = useState(profile.weight || 70);
  const [height, setHeight] = useState(profile.height || 175);
  const [age, setAge] = useState(profile.age || 25);
  const [gender, setGender] = useState(profile.gender || 'male');
  const [activity, setActivity] = useState(profile.activity || 'moderate');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile({
      weight: Number(weight),
      height: Number(height),
      age: Number(age),
      gender,
      activity
    });
  };

  return (
    <div className="card">
      <div className="card-title-group">
        <div className="card-title-icon">👤</div>
        <div>
          <h2 className="card-title">Персональный калькулятор нормы</h2>
          <p className="card-subtitle">Настройте свои параметры для расчета нормы КБЖУ</p>
        </div>
      </div>

      <div className="split-layout">
        {/* Form Inputs */}
        <form onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="field-weight">Вес (кг):</label>
              <input
                type="number"
                id="field-weight"
                value={weight}
                onChange={(e) => setWeight(Math.max(10, Math.min(300, Number(e.target.value))))}
                className="form-input"
                min="20"
                max="300"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="field-height">Рост (см):</label>
              <input
                type="number"
                id="field-height"
                value={height}
                onChange={(e) => setHeight(Math.max(50, Math.min(250, Number(e.target.value))))}
                className="form-input"
                min="50"
                max="250"
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="field-age">Возраст (лет):</label>
              <input
                type="number"
                id="field-age"
                value={age}
                onChange={(e) => setAge(Math.max(1, Math.min(120, Number(e.target.value))))}
                className="form-input"
                min="1"
                max="120"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="field-gender">Пол:</label>
              <select
                id="field-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="form-select"
              >
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="field-activity">Уровень активности:</label>
            <select
              id="field-activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="form-select"
            >
              <option value="sedentary"> Диваный солдат (сидячая работа, редкие прогулки)</option>
              <option value="moderate"> Умеренный (тренировки 2-3 раза в неделю)</option>
              <option value="active"> Активный (интенсивный спорт, физический труд)</option>
            </select>
          </div>

          <button
            type="submit"
            id="update-profile-btn"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
          >
            Сохранить и рассчитать лимиты
          </button>
        </form>

        {/* Results Targets Box */}
        <div className="targets-box">
          <div>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--slate-500)', marginBottom: '12px' }}>
              Ваша расчетная суточная норма:
            </h3>

            <div className="calorie-target-display">
              <div>
                <h3>Калории</h3>
                <p id="norm-calories">{targets.calories} ккал</p>
              </div>
              <span style={{ fontSize: '24px' }}>🔥</span>
            </div>

            <div className="nutrients-summary-list">
              <div className="nutrient-row">
                <span className="nutrient-label">🥩 Белки </span>
                <span className="nutrient-value" id="norm-protein">{targets.protein} г</span>
              </div>
              <div className="nutrient-row">
                <span className="nutrient-label">🥑 Жиры </span>
                <span className="nutrient-value" id="norm-fat">{targets.fat} г</span>
              </div>
              <div className="nutrient-row">
                <span className="nutrient-label">🌾 Углеводы </span>
                <span className="nutrient-value" id="norm-carbs">{targets.carbs} г</span>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
}
