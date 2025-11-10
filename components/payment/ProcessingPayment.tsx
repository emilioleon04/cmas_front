import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import styles from '../../styles/ProcessingPayment.module.css';

const ProcessingPayment: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    // Simular proceso de pago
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
            alt="Procesando"
            width={60}
            height={60}
          />
        </div>
        <h1 className={styles.title}>Procesando pago</h1>
        <p className={styles.description}>
          Por favor espera mientras procesamos tu pago
        </p>
      </div>
    </div>
  );
};

export default ProcessingPayment;