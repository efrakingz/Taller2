import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/home.jsx';
import Implementacion from './components/Implementacion.jsx';
import Toolbarheader from './components/Toolbar.jsx';
  
function App() {
  return (
    <>
      <Toolbarheader/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/implementacion" element={<Implementacion />} />
      </Routes>
    </>
  );
}

export default App;

