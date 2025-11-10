import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';

// Iconos SVG inline para reemplazar las imágenes faltantes
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H21M3 6H21M3 18H21" stroke="#026795" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5V19M5 12H19" stroke="#026795" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DropIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.713L18.01 9.70296L16.597 8.28796L12 12.888L7.40399 8.28796L5.98999 9.70196L12 15.713Z" fill="#026795"/>
  </svg>
);

const IMAGES = {
    imgVector3: "https://www.figma.com/api/mcp/asset/1f3f3f3e-B7e0-4f4c-8f4a-1e5f6d7c8e9f",
    imgVector4: "https://www.figma.com/api/mcp/asset/7b9451fb-321d-47fe-903a-f91a6abaaabd",
    imgProperty1Variant2: "https://www.figma.com/api/mcp/asset/d0edd289-decc-4e34-b9c3-a33e8279cc4f",
    imgVector: "https://www.figma.com/api/mcp/asset/9b20a734-3aab-4290-adf3-107787b06128",
    imgProperty1Default: "https://www.figma.com/api/mcp/asset/6defb360-33bd-4c06-8285-6969745ce696",
    imgVector1: "https://www.figma.com/api/mcp/asset/9001221f-88ec-46ab-a958-daf83cf9510c",
    imgProperty1Variant3: "https://www.figma.com/api/mcp/asset/c604c41d-f7a3-4d23-a291-ef2cd69acd41",
    imgProperty1Default1: "https://www.figma.com/api/mcp/asset/3b603241-74ed-4ec7-a214-46c28abb6741",
    imgProperty1Variant4: "https://www.figma.com/api/mcp/asset/9d9d5a95-dfd0-45e3-9fdd-967fd40256e7",
    imgVector2: "https://www.figma.com/api/mcp/asset/951068ab-8148-4143-89f5-c5fbbe1cd557",
    imgVector287: "https://www.figma.com/api/mcp/asset/b141c3c2-ddc3-4256-a89c-c82759eaed6b",
    imgEllipse1: "https://www.figma.com/api/mcp/asset/6c65b79e-39e0-493b-a7fe-27433ceee905",
    imgVector5: "https://www.figma.com/api/mcp/asset/cb2e31fb-4a53-411d-95c0-f60fb529fcda",
    imgVector6: "https://www.figma.com/api/mcp/asset/3194da16-f7b9-43b1-b0aa-d84f508ba6f6",
    imgVector7: "https://www.figma.com/api/mcp/asset/6a0f4dc1-4b6b-475a-82ca-13712162068e",
    imgIconAttention: "https://www.figma.com/api/mcp/asset/14935a00-e64b-4e8a-a00b-f1dbb2dc6693",
    imgVector59: "https://www.figma.com/api/mcp/asset/09ee93cf-4fa7-4b49-8903-ea78e2f395b4",
    imgVector60: "https://www.figma.com/api/mcp/asset/c974f797-1079-4447-9499-a16be3143e20",
    imgVector286: "https://www.figma.com/api/mcp/asset/06905163-1207-4380-8857-3739e7dae1b8",
    imgVector8: "https://www.figma.com/api/mcp/asset/d2cec785-5c62-45c4-9abf-1769da814de4",
    imgEllipse43: "https://www.figma.com/api/mcp/asset/96112e68-7dd8-4e03-8e0a-e96c5cd3c277",
    imgVector9: "https://www.figma.com/api/mcp/asset/13592476-3961-4e7c-9705-94c82bbffe8e",
    imgMynauiChevronDown: "https://www.figma.com/api/mcp/asset/04d77bf1-65b6-4474-9762-bf424628f094",
    imgAccountDropdown: "https://www.figma.com/api/mcp/asset/6ebb8367-10ea-445b-9d87-fe6f19c1455e"
};

interface Account {
  id: string;
  name: string;
  balance: number;
  dueDate: string;
  period: string;
  delays: number;
}

const FrmSaldo: React.FC = () => {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account>({
    id: '73810',
    name: 'Cuenta 1',
    balance: 0.00,
    period: 'Noviembre 2025',
    dueDate: '30/11/2025',
    delays: 0
  });
  const [accounts, setAccounts] = useState<Account[]>([
    {
      id: '73810',
      name: 'Cuenta 1',
      balance: 0.00,
      period: 'Noviembre 2025',
      dueDate: '30/11/2025',
      delays: 0
    },
    {
      id: '73811',
      name: 'Cuenta 2',
      balance: 150.00,
      period: 'Noviembre 2025',
      dueDate: '30/11/2025',
      delays: 1
    }
  ]);

  const handleAccountSelect = (account: Account) => {
    setSelectedAccount(account);
    setIsDropdownOpen(false);
  };

  const handleAddAccount = () => {
    // Aquí iría la lógica para agregar una nueva cuenta
    alert('Funcionalidad para agregar cuenta');
  };

  const handlePay = () => {
    // Redirigir a la pantalla de selección de tarjeta con el monto a pagar
    router.push(`/payment/select-card?amount=${selectedAccount.balance}`);
  };

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <main style={{
        width: '100%',
        height: '100vh',
        position: 'relative',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <header style={{
          padding: '80px 0 20px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <h1 style={{
            fontFamily: 'Poppins',
            fontSize: '26px',
            fontWeight: 700,
            color: '#013046',
            margin: 0
          }}>
            Saldo
          </h1>
          <button
            style={{
              position: 'absolute',
              right: '12px',
              top: '72px',
              width: '50px',
              height: '50px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <MenuIcon />
          </button>
        </header>

        {/* Tarjeta de Saldo */}
        <div style={{
          margin: '0 16px',
          padding: '20px',
          backgroundColor: '#026795',
          borderRadius: '16px',
          position: 'relative',
          height: '220px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <h2 style={{
            fontFamily: 'Montserrat',
            fontSize: '48px',
            fontWeight: 700,
            color: '#E6F3F9',
            margin: 0
          }}>
            00.00
          </h2>
          <span style={{
            position: 'absolute',
            left: '32px',
            bottom: '20px',
            fontFamily: 'Montserrat',
            fontWeight: 700,
            fontSize: '13px',
            color: '#E6F3F9'
          }}>
            ###
          </span>
        </div>

        {/* Selector de Cuenta */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            style={{
              margin: '16px',
              width: 'calc(100% - 32px)',
              height: '66px',
              border: '1px solid #005882',
              borderRadius: '13px',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '0 14px',
              justifyContent: 'space-between'
            }}
          >
            <span style={{
              fontFamily: 'Poppins',
              fontWeight: 500,
              fontSize: '15px',
              color: '#026795'
            }}>
              {selectedAccount.name} - {selectedAccount.id}
            </span>
            <div style={{
              transform: isDropdownOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.3s ease'
            }}>
              <DropIcon />
            </div>
          </button>

          {isDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '16px',
              right: '16px',
              backgroundColor: '#FFFFFF',
              borderRadius: '13px',
              border: '1px solid #005882',
              zIndex: 10,
              boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              {accounts.map(account => (
                <button
                  key={account.id}
                  onClick={() => handleAccountSelect(account)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: 'none',
                    borderBottom: '1px solid #E6F3F9',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{
                    fontFamily: 'Poppins',
                    fontWeight: 500,
                    fontSize: '15px',
                    color: '#026795'
                  }}>
                    {account.name} - {account.id}
                  </span>
                  {account.balance > 0 && (
                    <span style={{
                      fontFamily: 'Montserrat',
                      fontWeight: 700,
                      fontSize: '15px',
                      color: '#026795'
                    }}>
                      ${account.balance.toFixed(2)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información de la Cuenta */}
        <div style={{
          margin: '0 16px',
          padding: '16px',
          backgroundColor: '#E6F3F9',
          borderRadius: '20px'
        }}>
          <div style={{ marginBottom: '16px' }}>
            {/* Periodo */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <img alt="" src={IMAGES.imgVector6} style={{ width: '24px', height: '24px', marginRight: '8px' }} />
              <span style={{ 
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '15px',
                color: '#026795'
              }}>Periodo:</span>
              <span style={{
                marginLeft: '8px',
                fontFamily: 'Poppins',
                fontWeight: 300,
                fontSize: '12px',
                color: '#026795'
              }}>Noviembre 2025</span>
            </div>

            {/* Fecha límite */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <img alt="" src={IMAGES.imgVector7} style={{ width: '24px', height: '24px', marginRight: '8px' }} />
              <span style={{
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '15px',
                color: '#026795'
              }}>Fecha límite de pago:</span>
              <span style={{
                marginLeft: '8px',
                fontFamily: 'Poppins',
                fontWeight: 300,
                fontSize: '12px',
                color: '#026795'
              }}>30/11/2025</span>
            </div>

            {/* Atrasos */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img alt="" src={IMAGES.imgIconAttention} style={{ width: '24px', height: '24px', marginRight: '8px' }} />
              <span style={{
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '15px',
                color: '#026795'
              }}>Atrasos:</span>
              <span style={{
                marginLeft: '8px',
                fontFamily: 'Poppins',
                fontWeight: 300,
                fontSize: '12px',
                color: '#026795'
              }}>0</span>
            </div>
          </div>
        </div>

        {/* Botón Agregar Cuenta */}
        <button 
          onClick={handleAddAccount}
          style={{
            margin: '16px auto',
            width: 'calc(100% - 32px)',
            height: '47px',
            backgroundColor: '#E6F3F9',
            borderRadius: '5px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            cursor: 'pointer'
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            marginRight: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <PlusIcon />
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <span style={{
              fontFamily: 'Poppins',
              fontWeight: 500,
              fontSize: '15px',
              color: '#026795',
              textAlign: 'left'
            }}>
              Agregar cuenta
            </span>
            <span style={{
              fontFamily: 'Poppins',
              fontWeight: 300,
              fontSize: '12px',
              color: '#026795',
              textAlign: 'left'
            }}>
              Agrega una nueva cuenta para pagar
            </span>
          </div>
          <img 
            alt="Expandir"
            src={IMAGES.imgMynauiChevronDown}
            style={{
              width: '39px',
              height: '39px',
              marginLeft: 'auto',
              transform: 'rotate(270deg)'
            }}
          />
        </button>

        {/* Botón Pagar */}
        <button 
          onClick={handlePay}
          disabled={selectedAccount.balance <= 0}
          style={{
            position: 'fixed',
            left: '50%',
            bottom: '90px',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 32px)',
            maxWidth: '361px',
            height: '50px',
            backgroundColor: selectedAccount.balance <= 0 ? '#cccccc' : '#005882',
            borderRadius: '13px',
            border: 'none',
            color: '#FFFFFF',
            fontFamily: 'Poppins',
            fontWeight: 600,
            fontSize: '17px',
            cursor: selectedAccount.balance <= 0 ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.3s ease'
          }}>
          Pagar {selectedAccount.balance > 0 && `$${selectedAccount.balance.toFixed(2)}`}
        </button>

        {/* Barra de Navegación */}
        <nav style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '71px',
          backgroundColor: '#FFFFFF',
          boxShadow: '0px -4px 4px 0px rgba(0,0,0,0.25)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '105px'
        }}>
          <button style={{ 
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            height: '31px',
            width: '23px'
          }}>
            <svg width="23" height="31" viewBox="0 0 23 31" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.4419 15.5C22.4419 23.7843 17.4843 30.5 11.4419 30.5C5.39953 30.5 0.441895 23.7843 0.441895 15.5C0.441895 7.21573 5.39953 0.5 11.4419 0.5C17.4843 0.5 22.4419 7.21573 22.4419 15.5Z" stroke="#026795"/>
            </svg>
          </button>
          <button style={{ 
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            height: '32px',
            width: '29px'
          }}>
            <img alt="" src={IMAGES.imgProperty1Variant3} style={{ width: '100%', height: '100%' }} />
          </button>
          <button style={{ 
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            height: '32px',
            width: '26px'
          }}>
            <img alt="" src={IMAGES.imgProperty1Default} style={{ width: '100%', height: '100%' }} />
          </button>
        </nav>
      </main>
    </>
  );
};

export default FrmSaldo;