import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Kullanıcı adı zorunludur';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Kullanıcı adı en az 3 karakter olmalıdır';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email adresi zorunludur';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Geçerli bir email adresi girin';
    }

    if (!formData.password) {
      newErrors.password = 'Şifre zorunludur';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Şifre en az 6 karakter olmalıdır';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Şifre tekrarı zorunludur';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Şifreler uyuşmuyor';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5124/api/user/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword
        })
      });

      if (response.ok) {
        const userData = await response.json();
        localStorage.setItem('user', JSON.stringify(userData));
        navigate('/dashboard');
      } else {
        const errorData = await response.text();
        setErrors({ general: errorData || 'Kayıt işlemi başarısız oldu' });
      }
    } catch (err) {
      setErrors({ general: 'Bağlantı hatası. Lütfen tekrar deneyin.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="auth-card">
        <div className="logo-container">
          <div className="logo">
            <UserPlus size={32} />
          </div>
          <h1 className="title">Hesap Oluştur</h1>
          <p className="subtitle">SmartTodo'ya katıl ve görevlerini düzenle</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {errors.general && (
            <div className="error">
              {errors.general}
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
                className={`input input-with-icon ${errors.username ? 'error-input' : ''}`}
                placeholder="Bir kullanıcı adı seç"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            {errors.username && (
              <div className="error-field">{errors.username}</div>
            )}
          </div>

          <div className="form-group">
            <label className="label" htmlFor="email">
              Email Adresi
            </label>
            <div className="input-container">
              <Mail size={20} className="input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                className={`input input-with-icon ${errors.email ? 'error-input' : ''}`}
                placeholder="Email adresini gir"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            {errors.email && (
              <div className="error-field">{errors.email}</div>
            )}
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
                className={`input input-with-icon ${errors.password ? 'error-input' : ''}`}
                placeholder="Bir şifre oluştur"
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
            {errors.password && (
              <div className="error-field">{errors.password}</div>
            )}
          </div>

          <div className="form-group">
            <label className="label" htmlFor="confirmPassword">
              Şifre Tekrarı
            </label>
            <div className="input-container">
              <Lock size={20} className="input-icon" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                className={`input input-with-icon ${errors.confirmPassword ? 'error-input' : ''}`}
                placeholder="Şifreni tekrar gir"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                style={{ paddingRight: '48px' }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <div className="error-field">{errors.confirmPassword}</div>
            )}
          </div>

          <button 
            type="submit" 
            className="btn"
            disabled={loading}
          >
            {loading ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'}
          </button>
        </form>

        <div className="link-container">
          <p>
            Zaten bir hesabın var mı?{' '}
            <Link to="/login" className="link">
              Giriş yap
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
