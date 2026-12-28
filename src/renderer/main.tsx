import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { connect } from './client';
import { language } from './i18n';
import './styles.css';

document.documentElement.lang = language;

void connect().then((connection) => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App {...connection} />
    </StrictMode>,
  );
});
