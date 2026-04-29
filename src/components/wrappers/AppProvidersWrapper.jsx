'use client';

import { NotificationProvider } from '@/context/useNotificationContext';
import Aos from 'aos';
import { SessionProvider } from 'next-auth/react';
import { useEffect } from 'react';
const AppProvidersWrapper = ({
  children
}) => {
  useEffect(() => {
    Aos.init();
    if (document) {
      const e = document.querySelector('#__next_splash');
      if (e?.hasChildNodes()) {
        document.querySelector('#splash-screen')?.classList.add('remove');
      }
      e?.addEventListener('DOMNodeInserted', () => {
        document.querySelector('#splash-screen')?.classList.add('remove');
      });
    }
  }, []);
  return <SessionProvider>
      <NotificationProvider>{children}</NotificationProvider>
    </SessionProvider>;
};
export default AppProvidersWrapper;