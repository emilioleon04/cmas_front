import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import styles from '@/styles/Login.module.css';

const Login: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de inicio de sesión exitoso
    localStorage.setItem('isAuthenticated', 'true');
    router.push('/saldo');
  };

  const handleForgotPassword = () => {
    // TODO: Implementar lógica de recuperación de contraseña
  };

  const handleRegister = () => {
    router.push('/register');
  };

  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <Image
          src="/images/logo-cmas.png"
          alt="CMAS Logo"
          width={95}
          height={125}
          className={styles.logoImage}
        />
        <Image
          src="/images/logo-letras.png"
          alt="CMAS Letras"
          width={244}
          height={143}
          className={styles.logoLetters}
        />
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ingresa tu correo electrónico"
            className={styles.input}
            required
          />
          <div className={styles.inputLine} />
        </div>

        <div className={styles.inputGroup}>
          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              className={styles.input}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.showPasswordButton}
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            >
              <Image
                src={showPassword ? "/images/eye-off.svg" : "/images/eye.svg"}
                alt=""
                width={20}
                height={20}
              />
            </button>
          </div>
          <div className={styles.inputLine} />
        </div>

        <button
          type="button"
          onClick={handleForgotPassword}
          className={styles.forgotPassword}
        >
          ¿Olvidaste tu contraseña?
        </button>

        <button type="submit" className={styles.loginButton}>
          Iniciar Sesión
        </button>

        <div className={styles.socialLogin}>
          <p>Continuar con:</p>
          <div className={styles.socialButtons}>
            <button type="button" className={styles.socialButton} aria-label="Continuar con Facebook">
              <Image src="/images/facebook.png" alt="" width={32} height={32} />
            </button>
            <button type="button" className={styles.socialButton} aria-label="Continuar con Google">
              <Image src="/images/google.svg" alt="" width={32} height={32} />
            </button>
            <button type="button" className={styles.socialButton} aria-label="Continuar con Apple">
              <Image src="/images/apple.svg" alt="" width={32} height={32} />
            </button>
          </div>
        </div>

        <button type="button" className={styles.registerLink} onClick={handleRegister}>
          <span>¿Aún no tienes cuenta? </span>
          <span className={styles.registerText}>Registrate</span>
        </button>
      </form>
    </div>
  );
};

export default Login;