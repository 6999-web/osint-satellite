import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, ShieldCheck } from 'lucide-react';
import satelliteBg from '../assets/satellite_bg.png';
import osintLogo from '../assets/osint_logo.png';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation for demo
    if (username === 'admin') {
      onLogin();
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Left 60% - Background */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{ 
          flex: '0 0 60%', 
          backgroundImage: `url(${satelliteBg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          position: 'relative'
        }}
      >
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'linear-gradient(to right, rgba(7, 11, 20, 0.4), rgba(7, 11, 20, 0.8))' 
        }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', color: 'white' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', textShadow: '0 0 20px rgba(0,229,255,0.5)' }}>
            开源情报分析平台
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', opacity: 0.8 }}>
            OSINT PLATFORM V1.0 - SATELLITE ANALYSIS ENGINE
          </p>
        </div>
      </motion.div>

      {/* Right 40% - Login Form */}
      <div style={{ 
        flex: '0 0 40%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: 'var(--bg-dark)',
        padding: '2rem'
      }}>
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="glass"
          style={{ 
            width: '100%', 
            maxWidth: '450px', 
            padding: '3rem', 
            borderRadius: '16px',
            textAlign: 'center'
          }}
        >
          <img src={osintLogo} alt="Logo" style={{ width: '120px', marginBottom: '2rem', filter: 'drop-shadow(0 0 10px var(--accent-primary))' }} />
          
          <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem', letterSpacing: '2px' }}>系统登录</h2>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ position: 'relative' }}>
              <User size={20} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--accent-primary)' }} />
              <input 
                type="text" 
                placeholder="请输入账号" 
                className="cyber-input" 
                style={{ width: '100%', paddingLeft: '40px' }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--accent-primary)' }} />
              <input 
                type="password" 
                placeholder="请输入密码" 
                className="cyber-input" 
                style={{ width: '100%', paddingLeft: '40px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="cyber-button" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <ShieldCheck size={20} />
              进入系统
            </button>
          </form>

          <p style={{ marginTop: '2rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            &copy; 2024 开源情报分析平台 版权所有
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
