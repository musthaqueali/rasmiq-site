import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from '../src/App';

export { CONTACT, FOUNDER, SERVICES } from '../src/data/site';
export const renderPage = (path) => renderToStaticMarkup(<StaticRouter location={path}><App /></StaticRouter>);
