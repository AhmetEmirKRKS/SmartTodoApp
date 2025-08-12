import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, CheckSquare, Clock, List, LogOut, User } from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalTodos: 0,
    completedTodos: 0,
    pendingTodos: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    loadStats(parsedUser.id);
  }, [navigate]);

  const loadStats = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5124/api/todo/user/${userId}`);
      if (response.ok) {
        const todos = await response.json();
        const completed = todos.filter(todo => todo.isCompleted).length;
        const pending = todos.filter(todo => !todo.isCompleted).length;

        setStats({
          totalTodos: todos.length,
          completedTodos: completed,
          pendingTodos: pending
        });
      }
    } catch (error) {
      console.error('İstatistikler yüklenirken hata oluştu:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleCreateTodo = () => {
    navigate('/todos');
  };

  const handleViewTodos = () => {
    navigate('/todos');
  };

  if (!user) {
    return (
      <div className="dashboard-container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          <div>Yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {}
      <nav className="navbar">
        <div className="navbar-brand">
          SmartTodo
        </div>
        <div className="navbar-user">
          <div className="user-info">
            <User size={20} />
            <span>Merhaba, {user.username}!</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={16} style={{ marginRight: '4px' }} />
            Çıkış Yap
          </button>
        </div>
      </nav>

      {}
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Kontrol Paneli</h1>
          <p className="dashboard-subtitle">

          </p>
        </div>

        {}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon todos">
              <List size={24} />
            </div>
            <div className="stat-number">{stats.totalTodos}</div>
            <div className="stat-label">Toplam Görev</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed">
              <CheckSquare size={24} />
            </div>
            <div className="stat-number">{stats.completedTodos}</div>
            <div className="stat-label">Tamamlanan</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending">
              <Clock size={24} />
            </div>
            <div className="stat-number">{stats.pendingTodos}</div>
            <div className="stat-label">Bekleyen</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Hızlı Eylemler</h3>
          <div className="action-buttons">
            <button onClick={handleCreateTodo} className="action-btn">
              <Plus size={20} />
              Yeni Görev Oluştur
            </button>
            <button onClick={handleViewTodos} className="action-btn secondary">
              <List size={20} />
              Tüm Görevleri Görüntüle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
