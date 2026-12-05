
import { useState } from 'react';

import {
  listarReservas,
  salvarReserva,
  TOTAL_VAGAS
} from '../services/reservaService';

const dadosIniciais = {
  placa: '',
  proprietario: '',
  apartamento: '',
  bloco: '',
  modelo: '',
  cor: '',
  vaga: ''
};

function CadastroReserva() {
  const [reserva, setReserva] = useState(dadosIniciais);

  function handleChange(event) {
    const { name, value } = event.target;

    setReserva(anterior => ({
      ...anterior,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const numeroVaga = Number(reserva.vaga);

    if (
      !Number.isInteger(numeroVaga) ||
      numeroVaga < 1 ||
      numeroVaga > TOTAL_VAGAS
    ) {
      alert(`Informe uma vaga entre 1 e ${TOTAL_VAGAS}.`);
      return;
    }

    const reservas = listarReservas();

    const vagaOcupada = reservas.some(
      item => Number(item.vaga) === numeroVaga
    );

    if (vagaOcupada) {
      alert('Esta vaga já está ocupada!');
      return;
    }

    const novaReserva = salvarReserva(reserva);

    console.log('Reserva cadastrada:', novaReserva);

    alert('Cadastro realizado com sucesso!');

    setReserva(dadosIniciais);
  }

  return (
    <section className="pagina">
      <h2>Cadastro de Reserva</h2>

      <p>Preencha os dados para reservar uma vaga.</p>

      <form className="formulario" onSubmit={handleSubmit}>

        <label htmlFor="placa">Placa do veículo</label>
        <input
          id="placa"
          name="placa"
          type="text"
          value={reserva.placa}
          onChange={handleChange}
          required
        />

        <label htmlFor="proprietario">Nome do proprietário</label>
        <input
          id="proprietario"
          name="proprietario"
          type="text"
          value={reserva.proprietario}
          onChange={handleChange}
          required
        />

        <label htmlFor="apartamento">Número do apartamento</label>
        <input
          id="apartamento"
          name="apartamento"
          type="number"
          min="1"
          value={reserva.apartamento}
          onChange={handleChange}
          required
        />

        <label htmlFor="bloco">Bloco do apartamento</label>
        <input
          id="bloco"
          name="bloco"
          type="text"
          value={reserva.bloco}
          onChange={handleChange}
          required
        />

        <label htmlFor="modelo">Modelo do veículo</label>
        <input
          id="modelo"
          name="modelo"
          type="text"
          value={reserva.modelo}
          onChange={handleChange}
          required
        />

        <label htmlFor="cor">Cor do veículo</label>
        <input
          id="cor"
          name="cor"
          type="text"
          value={reserva.cor}
          onChange={handleChange}
          required
        />

        <label htmlFor="vaga">Número da vaga</label>
        <input
          id="vaga"
          name="vaga"
          type="number"
          min="1"
          max={TOTAL_VAGAS}
          value={reserva.vaga}
          onChange={handleChange}
          required
        />

        <button type="submit">Salvar Reserva</button>

      </form>
    </section>
  );
}

export default CadastroReserva;
