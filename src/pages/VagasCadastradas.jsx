import { useState } from 'react';
import {
  listarReservas,
  removerReserva
} from '../services/reservaService';

function VagasCadastradas() {
  const [reservas, setReservas] = useState(listarReservas);

  function handleRemover(id) {
    const confirmado = window.confirm(
      'Deseja realmente remover esta reserva?'
    );

    if (confirmado) {
      removerReserva(id);
      setReservas(listarReservas());
    }
  }

  return (
    <section className="pagina">
      <h2>Vagas Cadastradas</h2>
      <p>Consulte e gerencie as reservas realizadas.</p>

      {reservas.length === 0 ? (
        <p>Nenhuma reserva cadastrada.</p>
      ) : (
        <div className="tabela-container">
          <table className="tabela">
            <thead>
              <tr>
                <th>Vaga</th>
                <th>Placa</th>
                <th>Proprietário</th>
                <th>Apartamento</th>
                <th>Bloco</th>
                <th>Modelo</th>
                <th>Cor</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {reservas.map(reserva => (
                <tr key={reserva.id}>
                  <td>{reserva.vaga}</td>
                  <td>{reserva.placa}</td>
                  <td>{reserva.proprietario}</td>
                  <td>{reserva.apartamento}</td>
                  <td>{reserva.bloco}</td>
                  <td>{reserva.modelo}</td>
                  <td>{reserva.cor}</td>
                  <td>
                    <button
                      className="botao-remover"
                      onClick={() => handleRemover(reserva.id)}
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default VagasCadastradas;