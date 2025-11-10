import type { AppProps } from 'next/app';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div style={{ 
      maxWidth: '393px', 
      height: '100vh',
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#FFFFFF'
    }}>
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;