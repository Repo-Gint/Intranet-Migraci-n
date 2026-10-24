// src/App.jsx
import React from 'react';
import { YetiLoginForm } from './components/auth/YetiLoginForm/YetiLoginForm';
import bgImage from './assets/fondo.jpg'; 

function App() {
  const handleLoginSubmit = (credentials) => {
    console.log('Credenciales enviadas a la API:', credentials);
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      <YetiLoginForm onSubmit={handleLoginSubmit} />

      <footer
        style={{
          position: 'absolute',
          bottom: '12px',
          width: '100%',
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '0.8rem',
          fontFamily: 'sans-serif',
          textShadow: '0 1px 3px rgba(0,0,0,0.6)',
          zIndex: 10,
        }}
      >
        © 2026 GI LATAM. Todos los derechos reservados. | [ES] [EN] [PT]
      </footer>
    </div>
  );
}

export default App;