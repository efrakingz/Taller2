import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PrimeReactProvider } from 'primereact/api';
import { BrowserRouter } from 'react-router-dom';
import './index.scss';
import App from './App.jsx';
import { DogProvider } from './context/DogProvider.jsx';
import 'primeicons/primeicons.css';

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <PrimeReactProvider>
      <BrowserRouter>
        <DogProvider>
          <App />
        </DogProvider>
      </BrowserRouter>
    </PrimeReactProvider>
  </StrictMode>


);
