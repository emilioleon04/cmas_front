import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import styles from '../../styles/SuccessScreen.module.css';

const SuccessScreen: React.FC = () => {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.checkmarkContainer}>
          <Image
            src="/images/checkmark.svg"
            alt="Pago exitoso"
            width={80}
            height={80}
          />
        </div>
        <h1 className={styles.title}>¡Pago exitoso!</h1>
        <p className={styles.description}>
          Tu pago ha sido procesado correctamente
        </p>
        <button
          className={styles.button}
          onClick={() => router.push('/payment/home')}
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

export default SuccessScreen;