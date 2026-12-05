const CHAVE_STORAGE = 'reservasEstacionamento';

export const TOTAL_VAGAS = 20;

export function listarReservas() {
  const dados = localStorage.getItem(CHAVE_STORAGE);

  return dados ? JSON.parse(dados) : [];
}

export function salvarReserva(reserva) {
  const reservas = listarReservas();

  const novaReserva = {
    ...reserva,
    id: crypto.randomUUID()
  };

  reservas.push(novaReserva);

  localStorage.setItem(
    CHAVE_STORAGE,
    JSON.stringify(reservas)
  );

  return novaReserva;
}

export function removerReserva(id) {
  const reservas = listarReservas();

  const reservasAtualizadas = reservas.filter(
    reserva => reserva.id !== id
  );

  localStorage.setItem(
    CHAVE_STORAGE,
    JSON.stringify(reservasAtualizadas)
  );
}
export function listarVagasDisponiveis() {
  const reservas = listarReservas();

  const vagasOcupadas = reservas.map(
    reserva => Number(reserva.vaga)
  );

  const todasVagas = Array.from(
    { length: TOTAL_VAGAS },
    (_, indice) => indice + 1
  );

  return todasVagas.filter(
    vaga => !vagasOcupadas.includes(vaga)
  );
}