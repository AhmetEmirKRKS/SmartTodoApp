import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Calendar, 
  Edit, 
  Trash2, 
  Check, 
  X,    
  User,
  LogOut
} from 'lucide-react';

const TodoList = () => {
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [subtasks, setSubtasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [showSubtaskModal, setShowSubtaskModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editingSubtask, setEditingSubtask] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();


  const [todoForm, setTodoForm] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: '' 
  });

  const [subtaskForm, setSubtaskForm] = useState({
    title: ''
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    loadTodos(parsedUser.id);
  }, [navigate]);

  const loadTodos = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5124/api/todo/user/${userId}`);
      if (response.ok) {
        const todosData = await response.json();
        setTodos(todosData);
      }
    } catch (error) {
      console.error('Görevler yüklenirken hata oluştu:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSubtasks = async (todoId) => {
    try {
      const response = await fetch(`http://localhost:5124/api/subtask/todo/${todoId}`);
      if (response.ok) {
        const subtasksData = await response.json();
        setSubtasks(subtasksData);
      }
    } catch (error) {
      console.error('Alt görevler yüklenirken hata oluştu:', error);
    }
  };

  const handleTodoSelect = (todo) => {
    setSelectedTodo(todo);
    loadSubtasks(todo.id);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const openTodoModal = (todo = null) => {
    if (todo) {
      setEditingTodo(todo);
      setTodoForm({
        title: todo.title || '',
        description: todo.description || '',
        deadline: todo.deadline ? new Date(todo.deadline).toISOString().split('T')[0] : '',
        priority: todo.priority || '' // Yeni eklenen alan
      });
    } else {
      setEditingTodo(null);
      setTodoForm({ title: '', description: '', deadline: '', priority: '' });
    }
    setShowTodoModal(true);
  };

  const closeTodoModal = () => {
    setShowTodoModal(false);
    setEditingTodo(null);
    setTodoForm({ title: '', description: '', deadline: '', priority: '' });
  };

  const handleTodoSubmit = async (e) => {
    e.preventDefault();
    
    try {
      
      const aiResponse = await fetch('http://localhost:8000/prioritize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: todoForm.title,
          description: todoForm.description,
          deadline: todoForm.deadline ? `${todoForm.deadline}T00:00:00Z` : null
        })
      });
      const aiData = await aiResponse.json();
      const priority = aiData.priority;

      const todoData = {
        title: todoForm.title,
        description: todoForm.description,
        deadline: todoForm.deadline ? new Date(todoForm.deadline).toISOString() : null,
        userId: user.id,
        priority 
      };

      let response;
      if (editingTodo) {
        response = await fetch('http://localhost:5124/api/todo', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingTodo.id,
            ...todoData,
            isCompleted: editingTodo.isCompleted
          })
        });
      } else {
        response = await fetch('http://localhost:5124/api/todo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(todoData)
        });
      }

      if (response.ok) {
        loadTodos(user.id);
        closeTodoModal();
      }
    } catch (error) {
      console.error('Görev kaydedilirken hata oluştu:', error);
    }
  };

  const handleTodoComplete = async (todo) => {
    try {
      const response = await fetch('http://localhost:5124/api/todo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: todo.id,
          title: todo.title,
          description: todo.description,
          deadline: todo.deadline,
          isCompleted: !todo.isCompleted,
          priority: todo.priority 
        })
      });

      if (response.ok) {
        loadTodos(user.id);
        if (selectedTodo && selectedTodo.id === todo.id) {
          setSelectedTodo({ ...todo, isCompleted: !todo.isCompleted });
        }
      }
    } catch (error) {
      console.error('Görev güncellenirken hata oluştu:', error);
    }
  };

  const handleTodoDelete = async (todo) => {
    if (window.confirm('Bu görevi silmek istediğinizden emin misiniz?')) {
      try {
        const response = await fetch(`http://localhost:5124/api/todo/${todo.id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          loadTodos(user.id);
          if (selectedTodo && selectedTodo.id === todo.id) {
            setSelectedTodo(null);
            setSubtasks([]);
          }
        }
      } catch (error) {
        console.error('Görev silinirken hata oluştu:', error);
      }
    }
  };

  const openSubtaskModal = (subtask = null) => {
    if (subtask) {
      setEditingSubtask(subtask);
      setSubtaskForm({ title: subtask.title });
    } else {
      setEditingSubtask(null);
      setSubtaskForm({ title: '' });
    }
    setShowSubtaskModal(true);
  };

  const closeSubtaskModal = () => {
    setShowSubtaskModal(false);
    setEditingSubtask(null);
    setSubtaskForm({ title: '' });
  };

  const handleSubtaskSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedTodo) return;

    try {
      let response;
      if (editingSubtask) {
        response = await fetch('http://localhost:5124/api/subtask', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingSubtask.id,
            title: subtaskForm.title,
            isCompleted: editingSubtask.isCompleted
          })
        });
      } else {
        response = await fetch('http://localhost:5124/api/subtask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: subtaskForm.title,
            todoId: selectedTodo.id
          })
        });
      }

      if (response.ok) {
        loadSubtasks(selectedTodo.id);
        closeSubtaskModal();
      }
    } catch (error) {
      console.error('Alt görev kaydedilirken hata oluştu:', error);
    }
  };

  const handleSubtaskComplete = async (subtask) => {
    try {
      const response = await fetch('http://localhost:5124/api/subtask', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: subtask.id,
          title: subtask.title,
          isCompleted: !subtask.isCompleted
        })
      });

      if (response.ok) {
        loadSubtasks(selectedTodo.id);
      }
    } catch (error) {
      console.error('Alt görev güncellenirken hata oluştu:', error);
    }
  };

  const handleSubtaskDelete = async (subtask) => {
    if (window.confirm('Bu alt görevi silmek istediğinizden emin misiniz?')) {
      try {
        const response = await fetch(`http://localhost:5124/api/subtask/${subtask.id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          loadSubtasks(selectedTodo.id);
        }
      } catch (error) {
        console.error('Alt görev silinirken hata oluştu:', error);
      }
    }
  };

  
  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case 'yüksek':
        return { backgroundColor: '#ef4444', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' };
      case 'orta':
        return { backgroundColor: '#f59e0b', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' };
      case 'düşük':
        return { backgroundColor: '#10b981', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' };
      default:
        return {};
    }
  };


  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         todo.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'completed') return matchesSearch && todo.isCompleted;
    if (filterStatus === 'pending') return matchesSearch && !todo.isCompleted;
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="todolist-container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          <div>Görevler yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="todolist-container">
      {}
      <nav className="navbar">
        <div className="navbar-brand">
          SmartTodo
        </div>
        <div className="navbar-user">
          <div className="user-info">
            <User size={20} />
            <span>Hoş geldin, {user?.username}!</span>
          </div>
          <button onClick={() => navigate('/dashboard')} className="logout-btn" style={{background: '#667eea', marginRight: '0.5rem'}}>
            Kontrol Paneli
          </button>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={16} style={{ marginRight: '4px' }} />
            Çıkış Yap
          </button>
        </div>
      </nav>

      <div className="todolist-content">
        {}
        <div className="todos-section">
          <div className="todos-header">
            <h2 className="todos-title">Görevlerim</h2>
            <button onClick={() => openTodoModal()} className="add-todo-btn">
              <Plus size={20} />
              Yeni Görev Ekle
            </button>
          </div>

          {}
          <div className="filters-section">
            <div style={{ position: 'relative', flex: 1 }}>
              <input
                type="text"
                placeholder="Görevlerde ara..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Search size={18} style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af'
              }} />
            </div>
            <select 
              className="filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Tüm Görevler</option>
              <option value="pending">Bekleyen</option>
              <option value="completed">Tamamlanan</option>
            </select>
          </div>

          {}
          <div className="todo-list">
            {filteredTodos.length === 0 ? (
              <div className="empty-state">
                <h3>Hiç görev bulunamadı</h3>
                <p>İlk görevinizi oluşturarak başlayın!</p>
              </div>
            ) : (
              filteredTodos.map(todo => (
                <div
                  key={todo.id}
                  className={`todo-item ${selectedTodo?.id === todo.id ? 'selected' : ''} ${todo.isCompleted ? 'completed' : ''}`}
                  onClick={() => handleTodoSelect(todo)}
                >
                  <h3 className={`todo-title ${todo.isCompleted ? 'completed' : ''}`}>
                    {todo.title}
                  </h3>
                  {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                  )}
                  <div className="todo-meta">
                    {todo.deadline && (
                      <div className={`todo-deadline ${todo.isCompleted ? 'completed' : ''}`}>
                        <Calendar size={14} />
                        {new Date(todo.deadline).toLocaleDateString('tr-TR')}
                      </div>
                    )}
                    {todo.priority && (
                      <div style={getPriorityBadgeStyle(todo.priority)}>
                        Öncelik: {todo.priority}
                      </div>
                    )}
                    <div className="todo-actions">
                      <button
                        className={`todo-action-btn ${todo.isCompleted ? 'complete' : 'complete'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTodoComplete(todo);
                        }}
                        title={todo.isCompleted ? 'Bekleyen olarak işaretle' : 'Tamamlandı olarak işaretle'}
                      >
                        {todo.isCompleted ? <X size={16} /> : <Check size={16} />}
                      </button>
                      <button
                        className="todo-action-btn edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          openTodoModal(todo);
                        }}
                        title="Görevi düzenle"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="todo-action-btn delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTodoDelete(todo);
                        }}
                        title="Görevi sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {}
        <div className="details-section">
          {selectedTodo ? (
            <>
              <div className="details-header">
                <h2 className="details-title">{selectedTodo.title}</h2>
                {selectedTodo.description && (
                  <p className="details-description">{selectedTodo.description}</p>
                )}
                {selectedTodo.deadline && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: '#718096' }}>
                    <Calendar size={16} />
                    <span>Son Tarih: {new Date(selectedTodo.deadline).toLocaleDateString('tr-TR')}</span>
                  </div>
                )}
                {selectedTodo.priority && (
                  <div style={{ ...getPriorityBadgeStyle(selectedTodo.priority), marginTop: '0.5rem' }}>
                    Öncelik: {selectedTodo.priority}
                  </div>
                )}
              </div>

              <div className="subtasks-section">
                <div className="section-title">
                  Alt Görevler ({subtasks.length})
                  <button onClick={() => openSubtaskModal()} className="add-subtask-btn">
                    <Plus size={14} />
                    Ekle
                  </button>
                </div>

                <div className="subtask-list">
                  {subtasks.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#718096', padding: '2rem' }}>
                      Henüz alt görev yok. Görevi bölmek için bir tane ekleyin!
                    </div>
                  ) : (
                    subtasks.map(subtask => (
                      <div key={subtask.id} className="subtask-item">
                        <input
                          type="checkbox"
                          className="subtask-checkbox"
                          checked={subtask.isCompleted}
                          onChange={() => handleSubtaskComplete(subtask)}
                        />
                        <span className={`subtask-text ${subtask.isCompleted ? 'completed' : ''}`}>
                          {subtask.title}
                        </span>
                        <div className="subtask-actions">
                          <button
                            className="subtask-action-btn edit"
                            onClick={() => openSubtaskModal(subtask)}
                            title="Alt görevi düzenle"
                          >
                            <Edit size={12} />
                          </button>
                          <button
                            className="subtask-action-btn delete"
                            onClick={() => handleSubtaskDelete(subtask)}
                            title="Alt görevi sil"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Bir görev seçin</h3>
              <p>Detayları görmek ve alt görevleri yönetmek için listeden bir görev seçin</p>
            </div>
          )}
        </div>
      </div>

      {}
      {showTodoModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingTodo ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'}
              </h3>
              <button onClick={closeTodoModal} className="modal-close">
                <X size={24} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleTodoSubmit}>
              <div className="modal-form-group">
                <label className="modal-label">Görev Başlığı</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Görev başlığını girin..."
                  value={todoForm.title}
                  onChange={(e) => setTodoForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Açıklama</label>
                <textarea
                  className="modal-textarea"
                  placeholder="Görev açıklamasını girin..."
                  value={todoForm.description}
                  onChange={(e) => setTodoForm(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Son Tarih</label>
                <input
                  type="date"
                  className="modal-input"
                  value={todoForm.deadline}
                  onChange={(e) => setTodoForm(prev => ({ ...prev, deadline: e.target.value }))}
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="modal-btn primary">
                  {editingTodo ? 'Görevi Güncelle' : 'Görevi Oluştur'}
                </button>
                <button type="button" onClick={closeTodoModal} className="modal-btn secondary">
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {}
      {showSubtaskModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingSubtask ? 'Alt Görevi Düzenle' : 'Yeni Alt Görev Ekle'}
              </h3>
              <button onClick={closeSubtaskModal} className="modal-close">
                <X size={24} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubtaskSubmit}>
              <div className="modal-form-group">
                <label className="modal-label">Alt Görev Başlığı</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Alt görev başlığını girin..."
                  value={subtaskForm.title}
                  onChange={(e) => setSubtaskForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="modal-btn primary">
                  {editingSubtask ? 'Alt Görevi Güncelle' : 'Alt Görev Ekle'}
                </button>
                <button type="button" onClick={closeSubtaskModal} className="modal-btn secondary">
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;