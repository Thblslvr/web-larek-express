<<<<<<< HEAD
import React from 'react';
=======
>>>>>>> d73b935 (Initialize admin)
import * as ReactDOMClient from 'react-dom/client';
import App from './components/app/app';
import './scss/styles.scss';

const container = document.getElementById('root') as HTMLElement;
const root = ReactDOMClient.createRoot(container!);

root.render(
<<<<<<< HEAD
  <React.StrictMode>
    <App />
  </React.StrictMode>
=======
    <App />
>>>>>>> d73b935 (Initialize admin)
);
