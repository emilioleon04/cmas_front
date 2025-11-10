import type { NextPage } from 'next';
import Head from 'next/head';
import Login from '../components/auth/Login';

const LoginPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Iniciar Sesión - CMAS</title>
        <meta name="description" content="Inicia sesión en tu cuenta de CMAS" />
      </Head>
      <Login />
    </>
  );
};

export default LoginPage;