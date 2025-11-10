import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import styles from '../../styles/PaymentSuccess.module.css';

const PaymentSuccess: React.FC = () => {
  const router = useRouter();

  const handleFinish = () => {
    router.push('/saldo');
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.successIcon}>
          <Image
            src="/images/success-check.svg"
            alt="Éxito"
            width={80}
            height={80}
          />
        </div>

        <h1 className={styles.title}>¡Pago exitoso!</h1>
        
        <p className={styles.description}>
          Tu pago ha sido procesado correctamente
        </p>

        <div className={styles.amountContainer}>
          <p className={styles.amountLabel}>Monto pagado:</p>
          <p className={styles.amount}>
            ${router.query.amount || '0.00'}
          </p>
        </div>

        <button
          onClick={handleFinish}
          className={styles.finishButton}
        >
          Finalizar
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;