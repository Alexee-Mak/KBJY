import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { INITIAL_PRODUCTS } from './initialFoods';
import { calculateDailyTargets } from './calc';
import Navbar from './components/Navbar';
import Login from './Login';
import Register from './Register';
import UserProfileForm from './components/UserProfileForm';
import DailyLog from './components/DailyLog';
import StatsView from './components/StatsView';
import UserProposals from './components/UserProposals';
import AdminCatalog from './components/AdminCatalog';
import AdminAddProduct from './components/AdminAddProduct';
import AdminProposals from './components/AdminProposals';

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('user');
  const [user, setUser] = useState(null);

  // Check auth on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('meal_planner_auth');
    if (savedAuth) {
      try {
        const auth = JSON.parse(savedAuth);
        if (auth.isAuthenticated) {
          setIsAuthenticated(true);
          setRole(auth.role);
          setUser({ id: auth.userId, username: auth.username, name: auth.name });
        }
      } catch (e) {}
    }
  }, []);

  // 2. User Profile state (привязан к userId)
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('meal_planner_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      weight: 70,
      height: 174,
      age: 26,
      gender: 'male',
      activity: 'moderate',
    };
  });

  const targets = calculateDailyTargets(profile);

  // 3. Products master catalogue state (общий для всех)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('meal_planner_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_PRODUCTS;
  });

  // 4. Meal log state (привязан к userId)
  const [log, setLog] = useState(() => {
    const saved = localStorage.getItem('meal_planner_log');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  // 5. Food Proposals (добавляем userId и userName)
  const [proposals, setProposals] = useState(() => {
    const saved = localStorage.getItem('meal_planner_proposals');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      {
        id: 'prop-sample-1',
        name: 'Сырники из фермерского творога',
        calories: 215,
        protein: 16.5,
        fat: 9.0,
        carbs: 15.0,
        status: 'pending',
        submittedBy: 'user1',
        submittedByName: 'Иван Петров',
        submittedAt: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: 'prop-sample-2',
        name: 'Куриный суп с лапшой',
        calories: 78,
        protein: 5.2,
        fat: 2.8,
        carbs: 8.0,
        status: 'pending',
        submittedBy: 'user1',
        submittedByName: 'Иван Петров',
        submittedAt: new Date(Date.now() - 3600000).toISOString()
      }
    ];
  });

  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });

  // Сохраняем данные в localStorage с привязкой к пользователю
  useEffect(() => {
    if (user) {
      localStorage.setItem(`meal_planner_profile_${user.id}`, JSON.stringify(profile));
    }
  }, [profile, user]);

  useEffect(() => {
    localStorage.setItem('meal_planner_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`meal_planner_log_${user.id}`, JSON.stringify(log));
    }
  }, [log, user]);

  useEffect(() => {
    localStorage.setItem('meal_planner_proposals', JSON.stringify(proposals));
  }, [proposals]);

  // Handlers
  const handleLogin = (userRole, userData) => {
    setIsAuthenticated(true);
    setRole(userRole);
    setUser(userData);
    
    // Загружаем профиль пользователя
    const savedProfile = localStorage.getItem(`meal_planner_profile_${userData.id}`);
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {}
    }
    
    // Загружаем дневник пользователя
    const savedLog = localStorage.getItem(`meal_planner_log_${userData.id}`);
    if (savedLog) {
      try {
        setLog(JSON.parse(savedLog));
      } catch (e) {}
    }
  };

  const handleLogout = () => {
    // Сохраняем текущие данные перед выходом
    if (user) {
      localStorage.setItem(`meal_planner_profile_${user.id}`, JSON.stringify(profile));
      localStorage.setItem(`meal_planner_log_${user.id}`, JSON.stringify(log));
    }
    localStorage.removeItem('meal_planner_auth');
    setIsAuthenticated(false);
    setRole('user');
    setUser(null);
    // Сбрасываем состояние
    setProfile({
      weight: 70,
      height: 174,
      age: 26,
      gender: 'male',
      activity: 'moderate',
    });
    setLog([]);
  };

  const handleUpdateProfile = (newProfile) => {
    setProfile(newProfile);
  };

  const handleAddLogItem = (date, productId, weightGrams) => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const multiplier = weightGrams / 100;

    const newLogItem = {
      id: `log-${Date.now()}-${user?.id || 'unknown'}`,
      date,
      productId,
      productName: prod.name,
      weightGrams,
      calories: Math.round(prod.calories * multiplier),
      protein: Math.round(prod.protein * multiplier * 10) / 10,
      fat: Math.round(prod.fat * multiplier * 10) / 10,
      carbs: Math.round(prod.carbs * multiplier * 10) / 10,
      userId: user?.id,
      userName: user?.name
    };

    setLog(prev => [...prev, newLogItem]);
  };

  const handleDeleteLogItem = (id) => {
    setLog(prev => prev.filter(item => item.id !== id));
  };

  const handleAddProposal = (propData) => {
    const newProp = {
      id: `prop-${Date.now()}`,
      name: propData.name,
      calories: propData.calories,
      protein: propData.protein,
      fat: propData.fat,
      carbs: propData.carbs,
      status: 'pending',
      submittedBy: user?.username || 'unknown',
      submittedByName: user?.name || 'Неизвестный',
      submittedAt: new Date().toISOString()
    };
    setProposals(prev => [...prev, newProp]);
  };

  const handleApproveProposal = (id) => {
    const prop = proposals.find(p => p.id === id);
    if (!prop) return;

    setProposals(prev => prev.filter(p => p.id !== id));

    const newProduct = {
      id: `prod-${Date.now()}`,
      name: prop.name,
      calories: prop.calories,
      protein: prop.protein,
      fat: prop.fat,
      carbs: prop.carbs
    };

    setProducts(prev => {
      if (prev.some(p => p.name.toLowerCase() === prop.name.toLowerCase())) {
        return prev;
      }
      return [...prev, newProduct];
    });
  };

  const handleRejectProposal = (id) => {
    setProposals(prev => prev.filter(p => p.id !== id));
  };

  const handleAddProduct = (newProd) => {
    const product = {
      id: `prod-${Date.now()}`,
      name: newProd.name,
      calories: newProd.calories,
      protein: newProd.protein,
      fat: newProd.fat,
      carbs: newProd.carbs
    };
    setProducts(prev => [...prev, product]);
  };

  const handleEditProduct = (id, updatedFields) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedFields } : p))
    );

    setLog(prev =>
      prev.map(item => {
        if (item.productId === id) {
          const factor = item.weightGrams / 100;
          return {
            ...item,
            productName: updatedFields.name,
            calories: Math.round(updatedFields.calories * factor),
            protein: Math.round(updatedFields.protein * factor * 10) / 10,
            fat: Math.round(updatedFields.fat * factor * 10) / 10,
            carbs: Math.round(updatedFields.carbs * factor * 10) / 10
          };
        }
        return item;
      })
    );
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // Фильтруем логи только для текущего пользователя при отображении
  const userLog = log.filter(item => item.userId === user?.id);

  const pendingCount = proposals.filter(p => p.status === 'pending').length;

  // Если не авторизован - показываем страницу логина
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app-container">
      <Navbar 
        role={role} 
        user={user}
        onLogout={handleLogout}
        pendingCount={pendingCount} 
      />

      <main className="main-content">
        <Routes>
          {/* USER PATHS */}
          <Route
            path="/"  //b bbvbvbbbb
            element={
              role === 'user' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <UserProfileForm
                    profile={profile}
                    onUpdateProfile={handleUpdateProfile}
                    targets={targets}
                  />
                  <DailyLog
                    products={products}
                    log={userLog}
                    onAddLogItem={handleAddLogItem}
                    onDeleteLogItem={handleDeleteLogItem}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                  />
                </div>
              ) : (
                <Navigate to="/admin" replace />
              )
            }
          />

          <Route
            path="/stats"
            element={
              role === 'user' ? (
                <StatsView log={userLog} selectedDate={selectedDate} targets={targets} />
              ) : (
                <Navigate to="/admin" replace />
              )
            }
          />

          <Route
            path="/proposals"
            element={
              role === 'user' ? (
                <UserProposals onProposeProduct={handleAddProposal} />
              ) : (
                <Navigate to="/admin" replace />
              )
            }
          />

          {/* ADMIN PATHS */}
          <Route
            path="/admin"
            element={
              role === 'admin' ? (
                <AdminCatalog
                  products={products}
                  onDeleteProduct={handleDeleteProduct}
                  onEditProduct={handleEditProduct}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/admin-add"
            element={
              role === 'admin' ? (
                <AdminAddProduct onAddProduct={handleAddProduct} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="/admin-proposals"
            element={
              role === 'admin' ? (
                <AdminProposals
                  proposals={proposals}
                  onApprove={handleApproveProposal}
                  onReject={handleRejectProposal}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}