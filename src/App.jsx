import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import CadastroReserva from './pages/CadastroReserva';
import VagasCadastradas from './pages/VagasCadastradas';
import VagasDisponiveis from './pages/VagasDisponiveis';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/cadastro" replace />} />

          <Route path="/cadastro" element={<CadastroReserva />} />

          <Route path="/vagas" element={<VagasCadastradas />} />

          <Route path="/disponiveis" element={<VagasDisponiveis />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;