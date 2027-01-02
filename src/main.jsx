import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/doto/wght.css';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/marcellus';
import '@fontsource-variable/figtree';
import './styles/base.css';
import './styles/company.css';
import './styles/products.css';
import App from './App';

/* /pos/ and /pos are the same page; show the short address. */
const { pathname, search, hash } = window.location;
if (/[^/]\/+$/.test(pathname)) window.history.replaceState(null, '', pathname.replace(/\/+$/, '') + search + hash);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </React.StrictMode>,
);
