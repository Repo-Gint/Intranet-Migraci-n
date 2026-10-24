// src/components/auth/YetiLoginForm/YetiLoginForm.jsx
import { useState } from 'react';
import { useYetiAnimation } from './hooks/useYetiAnimation';
import { YetiAvatar } from './YetiAvatar';
import styles from './styles/yetiLoginForm.module.css';

export const YetiLoginForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { refs, actions } = useYetiAnimation();

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value }));
    actions.trackEmailInput(value.length);
  };

  const handlePasswordChange = (e) => {
    setFormData((prev) => ({ ...prev, password: e.target.value }));
  };

  const handleTogglePassword = (e) => {
    const isChecked = e.target.checked;
    setShowPassword(isChecked);
    actions.setPeeking(isChecked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <YetiAvatar animRefs={refs} />

      {/* Input Email */}
      <div className={styles.inputGroup}>
        <label htmlFor="loginEmail" className={styles.label}>
          Email
        </label>
        <input
          type="email"
          id="loginEmail"
          className={styles.input}
          value={formData.email}
          onChange={handleEmailChange}
          onFocus={() => actions.trackEmailInput(formData.email.length)}
          onBlur={actions.resetFace}
          required
          autoComplete="email"
        />
      </div>

      {/* Input Password */}
      <div className={styles.inputGroup}>
        <div className={styles.passwordHeader}>
          <label htmlFor="loginPassword" className={styles.label}>
            Contraseña
          </label>
          <label htmlFor="showPasswordCheck" className={styles.toggleLabel}>
            <span>Mostrar</span>
            <input
              id="showPasswordCheck"
              type="checkbox"
              className={styles.toggleInput}
              checked={showPassword}
              onChange={handleTogglePassword}
              onFocus={actions.coverEyes}
              onBlur={actions.uncoverEyes}
            />
            <div className={styles.indicator}></div>
          </label>
        </div>

        <input
          type={showPassword ? 'text' : 'password'}
          id="loginPassword"
          className={styles.input}
          value={formData.password}
          onChange={handlePasswordChange}
          onFocus={actions.coverEyes}
          onBlur={actions.uncoverEyes}
          required
          autoComplete="current-password"
        />
      </div>

      {/* Botón impactante con animación Radial */}
      <div className={styles.inputGroup}>
        <button type="submit" className={`${styles.btn} ${styles.fx8}`}>
          <span className={styles.btnLabel}>Iniciar Sesión</span>
        </button>
      </div>

      {/* Enlace opcional de recuperación */}
      <div className={styles.forgotPassword}>
        <a href="#forgot" onClick={(e) => e.preventDefault()}>
          ¿Olvidaste tu contraseña?
        </a>
      </div>
    </form>
  );
};