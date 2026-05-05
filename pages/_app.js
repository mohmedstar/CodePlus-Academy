import '../styles.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
export default function App({ Component, pageProps }) {
  const router = useRouter();
  // Set text direction based on locale for RTL support (arabic)
  useEffect(() => {
    const loc = router.locale || 'en';
    if (typeof document !== 'undefined') {
      document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr';
    }
  }, [router.locale]);
  return <Component {...pageProps} />;
}
