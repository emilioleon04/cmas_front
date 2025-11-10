import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import styles from '../../styles/CVV.module.css';

const CVVScreen: React.FC = () => {
  const router = useRouter();
  const [cvv, setCvv] = useState('');

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setCvv(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cvv.length >= 3) {
      router.push('/payment/processing');
    }
  };

  return (
    <div className={styles.container}>
      <button 
        onClick={() => router.back()} 
        className={styles.backButton}
      >
        <Image
          src="/images/back-arrow.svg"
          alt="Regresar"
          width={24}
          height={24}
        />
      </button>

      <h1 className={styles.title}>Código de seguridad</h1>
      
      <h2 className={styles.subtitle}>CVV</h2>
      
      <p className={styles.description}>
        Ingresa el código de seguridad de 3 o 4 dígitos
      </p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputContainer}>
          <input
            type="password"
            value={cvv}
            onChange={handleCVVChange}
            className={styles.cvvInput}
            placeholder="●●●"
            maxLength={4}
            pattern="\d*"
            inputMode="numeric"
            required
          />
          <div className={styles.inputLine}></div>
        </div>

        <div className={styles.cardPreview}>
          <Image
            src="/images/card-preview.png"
            alt="Reverso de la tarjeta"
            width={350}
            height={222}
            priority
          />
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={cvv.length < 3}
        >
          Continuar
        </button>
      </form>
    </div>
  );
};

export default CVVScreen;