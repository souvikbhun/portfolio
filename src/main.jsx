import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'remixicon/fonts/remixicon.css';
import 'lenis/dist/lenis.css';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';

import './styles/variables.css';
import './styles/global.css';
import App from './App.jsx';
import './styles/accessibility.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
