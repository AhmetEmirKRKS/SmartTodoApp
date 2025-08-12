import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      setError('Lütfen tüm alanları doldurun');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5124/api/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      if (response.ok) {
        const userData = await response.json();
        localStorage.setItem('user', JSON.stringify(userData));
        navigate('/dashboard');
      } else {
        const errorData = await response.text();
        setError(errorData || 'Giriş başarısız');
      }
    } catch (err) {
      setError('Bağlantı hatası. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="auth-card">
        <div className="logo-container">
          <div className="logo">ST</div>
          <h1 className="title">Tekrar Hoş Geldin!</h1>
          <p className="subtitle">SmartTodo'ya giriş yap</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="label" htmlFor="username">
              Kullanıcı Adı
            </label>
            <div className="input-container">
              <User size={20} className="input-icon" />
              <input
                type="text"
                id="username"
                name="username"
                className="input input-with-icon"
                placeholder="Kullanıcı adınızı girin"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="label" htmlFor="password">
              Şifre
            </label>
            <div className="input-container">
              <Lock size={20} className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                className="input input-with-icon"
                placeholder="Şifrenizi girin"
                value={formData.password}
                onChange={handleChange}
                required
                style={{ paddingRight: '48px' }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn"
            disabled={loading}
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="link-container">
          <p>
            Hesabın yok mu?{' '}
            <Link to="/register" className="link">
              Kayıt Ol
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;