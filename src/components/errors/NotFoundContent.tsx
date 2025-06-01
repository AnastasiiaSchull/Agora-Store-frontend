'use client';

import { useTranslations } from 'next-intl';

export default function NotFoundContent() {
  let t: (key: string) => string;

  try {
    t = useTranslations('notFound');
  } catch (err) {
    // fallback, если нет контекста перевода
    t = (key) => {
      if (key === 'title') return 'Page Not Found';
      return key;
    };
  }

  return (
    <main
      style={{
        backgroundImage: 'url("/404.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: '682px',
          height: '224px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '20rem',
            color: '#f3c044',
            margin: 0,
          }}
        >
          404
        </h1>
      </div>
      <p style={{ color: '#f3c044', fontSize: '2rem' }}>
        {t('title')}
      </p>
    </main>
  );
}
