import {
  listarVagasDisponiveis,
  TOTAL_VAGAS
} from '../services/reservaService';

function VagasDisponiveis() {
  const vagasDisponiveis = listarVagasDisponiveis();

  const totalDisponiveis = vagasDisponiveis.length;
  const totalOcupadas = TOTAL_VAGAS - totalDisponiveis;

  return (
    <section className="pagina">
      <h2>Vagas Disponíveis</h2>

      <p>Consulte as vagas livres para reserva.</p>

      <div className="resumo-vagas">
        <p>Total de vagas: {TOTAL_VAGAS}</p>
        <p>Vagas disponíveis: {totalDisponiveis}</p>
        <p>Vagas ocupadas: {totalOcupadas}</p>
      </div>

      {totalDisponiveis === 0 ? (
        <p>Nenhuma vaga disponível.</p>
      ) : (
        <div className="lista-vagas">
          {vagasDisponiveis.map(vaga => (
            <div key={vaga} className="vaga-disponivel">
              Vaga {vaga}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default VagasDisponiveis;