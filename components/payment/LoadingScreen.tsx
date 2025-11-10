import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import styles from '../../styles/LoadingScreen.module.css';

const LoadingScreen: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/payment/success');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.spinner}>
          <Image
            src="/images/spinner.svg"
            alt="Cargando"
            width={60}
            height={60}
          />
        </div>
        <h1 className={styles.title}>Procesando pago</h1>
        <p className={styles.description}>
          Estamos procesando tu pago, por favor espera un momento...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;