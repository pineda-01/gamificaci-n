import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LogroList from './components/LogroList';
import TablaClasificacion from './components/TablaClasificacion';
import CreadorInsignias from './components/CreadorInsignias';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LogroList />} />
        <Route path="/clasificacion" element={<TablaClasificacion />} />
        <Route path="/insignias" element={<CreadorInsignias />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;