# Sistema de Controle de Estacionamento

## Sobre o projeto

O Sistema de Controle de Estacionamento é uma aplicação web
desenvolvida em React para gerenciar reservas de vagas de
estacionamento de um condomínio.

O sistema permite cadastrar veículos, consultar reservas
realizadas, remover reservas e visualizar as vagas disponíveis
de maneira simples, organizada e responsiva.

## Objetivo

Facilitar o gerenciamento das vagas de estacionamento,
evitando reservas duplicadas e permitindo o acompanhamento
das vagas disponíveis e ocupadas.

## Funcionalidades

- Cadastro de reservas de estacionamento.
- Listagem das reservas cadastradas.
- Remoção de reservas com confirmação.
- Consulta de vagas disponíveis.
- Contabilização de vagas disponíveis e ocupadas.
- Validação de campos obrigatórios.
- Bloqueio de reservas em vagas ocupadas.
- Persistência dos dados no navegador.
- Interface responsiva para diferentes tamanhos de tela.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- React Router
- Vite
- LocalStorage
- Node.js
- npm

## Estrutura do projeto

```text
estacionamento-react/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   │   └── reservaService.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Como executar o projeto

### Pré-requisitos

- Node.js em versão compatível com o Vite.
- npm.
- Git (opcional).

### Instalação das dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

### Execução em ambiente de desenvolvimento

```bash
npm run dev
```

Acesse o endereço:

http://localhost:5173

No Windows, caso exista uma restrição de execução de scripts
no PowerShell, utilize `npm.cmd` no lugar de `npm`.

### Build de produção

Para gerar a versão de produção, execute:

```bash
npm run build
```

Os arquivos compilados serão disponibilizados na pasta `dist`.

## Regras de negócio

- O estacionamento possui 20 vagas.
- As vagas são numeradas de 1 a 20.
- Todos os campos do formulário são obrigatórios.
- Não é permitido reservar uma vaga já ocupada.
- Não é permitido cadastrar vagas fora do intervalo de 1 a 20.
- A remoção de uma reserva exige confirmação do usuário.
- Uma vaga volta a ficar disponível após a remoção da reserva.
- Os dados são armazenados localmente no navegador.

## Páginas do sistema

### Cadastro de Reserva

Permite cadastrar uma reserva informando:

- Placa do veículo.
- Nome do proprietário.
- Número do apartamento.
- Bloco do apartamento.
- Modelo do veículo.
- Cor do veículo.
- Número da vaga.

### Vagas Cadastradas

Apresenta as reservas realizadas e permite remover
uma reserva mediante confirmação do usuário.

### Vagas Disponíveis

Apresenta as vagas livres para reserva, juntamente com
a quantidade total de vagas, vagas disponíveis e vagas
ocupadas.

## Capturas de tela

### Cadastro de Reserva

![Tela de Cadastro de Reserva](screenshots/cadastro.png)

### Vagas Cadastradas

![Tela de Vagas Cadastradas](screenshots/vagas-cadastradas.png)

### Vagas Disponíveis

![Tela de Vagas Disponíveis](screenshots/vagas-disponiveis.png)

## Responsividade

A interface foi desenvolvida para se adaptar a diferentes
tamanhos de tela, incluindo:

- Computadores.
- Tablets.
- Smartphones.

## Testes realizados

| Teste | Resultado |
|---|---|
| Persistência dos dados | Aprovado |
| Validação dos campos obrigatórios | Aprovado |
| Validação dos limites de vagas | Aprovado |
| Bloqueio de reservas duplicadas | Aprovado |
| Cancelamento da remoção | Aprovado |
| Remoção definitiva da reserva | Aprovado |
| Atualização das vagas disponíveis | Aprovado |
| Build de produção | Aprovado |

Todos os oito testes realizados foram aprovados.

## Limitações

O sistema utiliza armazenamento local no navegador,
não possuindo integração com um banco de dados externo.

Os dados não são compartilhados automaticamente entre
diferentes dispositivos ou navegadores.

## Finalidade acadêmica

Este projeto foi desenvolvido para fins acadêmicos,
aplicando conhecimentos de desenvolvimento web,
componentização, gerenciamento de estado, navegação
entre páginas e responsividade utilizando React.

## Autor

- **Nome:** Eduardo Peixoto dos Passos da Silva
- **Instituição:** SENAI
- **Curso:** Curso Superior de Tecnologia em Analise e Desenvolvimento de Sistemas
- **Disciplina:** Desenvolvimento Web
- **Ano:** 2026
- **GitHub:** [Chickenltt](https://github.com/Chickenltt)
