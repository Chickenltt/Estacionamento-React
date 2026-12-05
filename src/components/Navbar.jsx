import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <h1>Controle de Estacionamento</h1>

      <nav>
        <NavLink to="/cadastro">
          Cadastro de Reserva
        </NavLink>

        <NavLink to="/vagas">
          Vagas Cadastradas
        </NavLink>

        <NavLink to="/disponiveis">
          Vagas Disponíveis
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;