import React from 'react';
import Image from 'next/image';
import styles from '../../styles/SelectCard.module.css';
import { useRouter } from 'next/router';

interface CardInfo {
  id: string;
  alias: string;
  lastFourDigits: string;
  type: 'mastercard' | 'visa';
}

const SelectCard: React.FC = () => {
  const router = useRouter();
  // Mock data - replace with real data from your state management
  const cards: CardInfo[] = [
    {
      id: '1',
      alias: 'Tarjeta Principal',
      lastFourDigits: '4532',
      type: 'mastercard'
    }
  ];

  const handleCardSelect = (cardId: string) => {
    // Implementar lógica de selección de tarjeta
    router.push('/payment/cvv');
  };

  const handleAddCard = () => {
    router.push('/payment/add-card');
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
          width={20}
          height={20}
        />
      </button>

      <h1 className={styles.title}>Selecciona tarjeta</h1>

      <h2 className={styles.subtitle}>Tarjetas guardadas</h2>

      <div className={styles.cardList}>
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardSelect(card.id)}
            className={styles.cardButton}
          >
            <div className={styles.cardContent}>
              <div className={styles.cardIcon}>
                <Image
                  src={`/images/${card.type}.svg`}
                  alt={card.type}
                  width={40}
                  height={40}
                />
              </div>
              <div className={styles.cardInfo}>
                <p className={styles.cardAlias}>{card.alias}</p>
                <p className={styles.cardNumber}>
                  **** **** **** {card.lastFourDigits}
                </p>
              </div>
            </div>
          </button>
        ))}

        <button
          onClick={handleAddCard}
          className={styles.addCardButton}
        >
          <div className={styles.addCardContent}>
            <div className={styles.addCardIcon}>
              <Image
                src="/images/card-icon.svg"
                alt="Agregar tarjeta"
                width={24}
                height={24}
              />
            </div>
            <div className={styles.addCardText}>
              <p>Agregar nueva tarjeta</p>
            </div>
            <div className={styles.chevronIcon}>
              <Image
                src="/images/chevron-right.svg"
                alt=""
                width={20}
                height={20}
              />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default SelectCard;