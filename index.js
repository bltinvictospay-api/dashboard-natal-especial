const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const { MercadoPagoConfig, Payment } = require("mercadopago");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const accessToken = process.env.MP_ACCESS_TOKEN;

if (!accessToken) {
  console.warn("Aviso: MP_ACCESS_TOKEN não configurado nas variáveis de ambiente.");
}

const client = new MercadoPagoConfig({
  accessToken: accessToken || ""
});
const payment = new Payment(client);

const HTML_SITE = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Natal Feliz — Campanha de Arrecadação</title>
  <style>
    :root {
      --vermelho-natal: #b91c1c;
      --vermelho-escuro: #7f1d1d;
      --azul-bonito: #0284c7;
      --azul-escuro: #0369a1;
      --azul-claro: #38bdf8;
      --dourado: #eab308;
      --creme: #fffbeb;
      --texto: #1f2937;
      --borda: #e5e7eb;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(180deg, var(--vermelho-escuro) 0%, var(--vermelho-natal) 260px, var(--creme) 260px, var(--creme) 100%);
      color: var(--texto);
      min-height: 100vh;
      line-height: 1.5;
    }

    header {
      max-width: 860px;
      margin: 0 auto;
      padding: 2.25rem 1.25rem 3.5rem;
      text-align: center;
      color: #ffffff;
    }

    .badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: #fef08a;
      padding: 0.3rem 0.85rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 0.8rem;
    }

    header h1 {
      font-size: clamp(2rem, 5vw, 3rem);
      letter-spacing: -0.02em;
      margin-bottom: 0.5rem;
    }

    header p {
      max-width: 580px;
      margin: 0 auto 1rem;
      color: #fee2e2;
      font-size: 1.05rem;
    }

    .contador-natal {
      display: inline-block;
      background: rgba(0, 0, 0, 0.24);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 12px;
      padding: 0.6rem 1.1rem;
      font-size: 0.98rem;
      font-weight: 600;
      color: #ffffff;
    }

    .relogio {
      font-variant-numeric: tabular-nums;
      color: #fef08a;
      font-weight: 800;
    }

    main {
      max-width: 860px;
      margin: -2rem auto 4.5rem;
      padding: 0 1.25rem;
      display: grid;
      gap: 1.5rem;
    }

    .card {
      background: #ffffff;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
      border: 1px solid var(--borda);
    }

    .motivo-box {
      background: #f0f9ff;
      border-left: 4px solid var(--azul-bonito);
      border-radius: 10px;
      padding: 0.9rem 1.1rem;
      margin-bottom: 1.25rem;
    }

    .motivo-label {
      display: block;
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 700;
      color: var(--azul-escuro);
      margin-bottom: 0.2rem;
    }

    .motivo-texto {
      font-size: 1rem;
      font-weight: 600;
      color: #0f172a;
    }

    .meta-topo {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .valor-arrecadado {
      font-size: 1.85rem;
      font-weight: 800;
      color: var(--azul-escuro);
    }

    .valor-arrecadado span {
      font-size: 0.95rem;
      font-weight: 500;
      color: #4b5563;
    }

    .porcentagem {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--azul-bonito);
    }

    .barra-container {
      width: 100%;
      height: 12px;
      background: #e0f2fe;
      border-radius: 999px;
      overflow: hidden;
      position: relative;
      box-shadow: inset 0 1px 3px rgba(2, 132, 199, 0.2);
    }

    .barra-progresso {
      width: 0%;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--azul-escuro), var(--azul-bonito), var(--azul-claro));
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.75);
      transition: width 1.1s cubic-bezier(0.22, 1, 0.36, 1);
      position: relative;
      overflow: hidden;
      animation: pulso-eletrico 1.6s ease-in-out infinite;
    }

    .barra-progresso::before {
      content: "";
      position: absolute;
      top: -4px;
      bottom: -4px;
      width: 55px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(224, 242, 254, 0.35) 30%,
        #ffffff 50%,
        rgba(56, 189, 248, 0.45) 70%,
        transparent 100%
      );
      transform: skewX(-32deg) translateX(-180%);
      animation: raio-correndo 1.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    .barra-progresso::after {
      content: "";
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        -55deg,
        transparent 0px,
        transparent 8px,
        rgba(255, 255, 255, 0.35) 9px,
        transparent 11px
      );
      background-size: 26px 26px;
      animation: descarga-rapida 0.65s linear infinite;
    }

    @keyframes raio-correndo {
      0% { left: -25%; opacity: 0.2; }
      15% { opacity: 1; }
      75% { opacity: 1; }
      100% { left: 115%; opacity: 0; }
    }

    @keyframes descarga-rapida {
      0% { background-position: 0 0; }
      100% { background-position: 26px 0; }
    }

    @keyframes pulso-eletrico {
      0%, 100% { filter: brightness(1); }
      45% { filter: brightness(1.18); }
      50% { filter: brightness(0.96); }
      55% { filter: brightness(1.22); }
    }

    .info-rodape-barra {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.65rem;
      font-size: 0.9rem;
      color: #4b5563;
    }

    .grid-acoes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    h2 {
      font-size: 1.2rem;
      margin-bottom: 0.85rem;
      color: var(--vermelho-escuro);
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      margin-bottom: 0.9rem;
    }

    label {
      font-size: 0.9rem;
      font-weight: 600;
      color: #374151;
    }

    .dica-formato {
      font-size: 0.78rem;
      color: #475569;
    }

    input {
      padding: 0.65rem 0.8rem;
      border: 1px solid #d1d5db;
      border-radius: 10px;
      font-size: 1rem;
      width: 100%;
    }

    input:focus {
      outline: 2px solid var(--azul-bonito);
      border-color: var(--azul-bonito);
    }

    .valores-rapidos {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .chip {
      border: 1px solid #d1d5db;
      background: #f9fafb;
      padding: 0.5rem 0.65rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
    }

    .chip:hover {
      background: #f0f9ff;
      border-color: var(--azul-bonito);
      color: var(--azul-escuro);
    }

    .chip.ativo {
      background: var(--azul-bonito);
      border-color: var(--azul-escuro);
      color: #ffffff;
    }

    .chip-outro {
      grid-column: 1 / -1;
      background: var(--azul-bonito);
      border: 2px solid var(--azul-escuro);
      color: #ffffff;
    }

    .chip-outro:hover,
    .chip-outro.ativo {
      background: var(--azul-escuro);
      border-color: var(--azul-claro);
      color: #ffffff;
    }

    .campo-outro-valor { display: none; }
    .campo-outro-valor.visivel { display: flex; }

    button.btn-principal {
      width: 100%;
      padding: 0.8rem 1rem;
      border: none;
      border-radius: 10px;
      background: var(--azul-bonito);
      color: #ffffff;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
    }

    button.btn-principal:hover:not(:disabled) {
      background: var(--azul-escuro);
    }

    button.btn-principal:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .mensagem-feedback {
      margin-top: 0.75rem;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--vermelho-escuro);
      min-height: 1.35rem;
    }

    .lista-apoiadores {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      max-height: 290px;
      overflow-y: auto;
    }

    .item-apoiador {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.65rem 0.85rem;
      background: #f9fafb;
      border-radius: 10px;
      border: 1px solid #f3f4f6;
      font-size: 0.95rem;
    }

    .item-apoiador small {
      display: block;
      color: #6b7280;
      font-size: 0.8rem;
    }

    .valor-item {
      font-weight: 700;
      color: var(--azul-escuro);
    }

    .loading-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
      z-index: 900;
    }

    .loading-overlay.visivel { display: flex; }

    .loading-box {
      background: #ffffff;
      border-radius: 18px;
      padding: 2rem 1.75rem;
      max-width: 390px;
      width: 100%;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
    }

    .spinner {
      width: 48px;
      height: 48px;
      margin: 0 auto 1rem;
      border-radius: 50%;
      border: 4px solid #e0f2fe;
      border-top-color: var(--azul-bonito);
      animation: girar 0.85s linear infinite;
    }

    @keyframes girar { to { transform: rotate(360deg); } }

    .loading-texto {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--azul-escuro);
      margin-bottom: 0.85rem;
    }

    .loading-barra-fundo {
      width: 100%;
      height: 8px;
      background: #e0f2fe;
      border-radius: 999px;
      overflow: hidden;
    }

    .loading-barra-progresso {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, var(--azul-escuro), var(--azul-bonito), var(--azul-claro));
      transition: width 5s linear;
    }

    .pix-tela {
      position: fixed;
      inset: 0;
      background: linear-gradient(160deg, #0f172a 0%, #0369a1 55%, #0284c7 100%);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1.5rem 1rem;
      overflow-y: auto;
      z-index: 950;
    }

    .pix-tela.visivel { display: flex; }

    .pix-card {
      background: #ffffff;
      border-radius: 20px;
      max-width: 580px;
      width: 100%;
      padding: 2rem 1.75rem;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }

    .pix-topo {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }

    .pix-selo {
      background: #e0f2fe;
      color: var(--azul-escuro);
      font-size: 0.8rem;
      font-weight: 800;
      padding: 0.3rem 0.75rem;
      border-radius: 999px;
    }

    .pix-valor-destaque {
      font-size: 1rem;
      font-weight: 800;
      color: var(--vermelho-natal);
      background: #fef2f2;
      padding: 0.3rem 0.75rem;
      border-radius: 999px;
    }

    .pix-boas-vindas {
      font-size: 1.3rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 0.65rem;
    }

    .pix-sucesso {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      color: #166534;
      border-radius: 12px;
      padding: 0.85rem 1rem;
      font-size: 0.96rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .pix-instrucao {
      font-size: 0.94rem;
      color: #334155;
      margin-bottom: 0.85rem;
    }

    .qr-area {
      display: none;
      flex-direction: column;
      align-items: center;
      gap: 0.45rem;
      margin-bottom: 1rem;
      padding: 0.85rem;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 14px;
    }

    .qr-area.visivel { display: flex; }

    .qr-area img {
      width: 190px;
      height: 190px;
      border-radius: 10px;
      background: #ffffff;
      padding: 6px;
      border: 1px solid #cbd5e1;
    }

    .qr-legenda {
      font-size: 0.8rem;
      font-weight: 600;
      color: #475569;
    }

    .pix-chave-caixa {
      background: #f8fafc;
      border: 2px solid var(--azul-bonito);
      border-radius: 14px;
      padding: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-bottom: 1.1rem;
    }

    .pix-chave-texto {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.92rem;
      font-weight: 700;
      color: #0f172a;
      word-break: break-all;
      flex: 1 1 240px;
    }

    .btn-copiar {
      background: var(--azul-bonito);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 0.65rem 1rem;
      font-size: 0.92rem;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-copiar:hover { background: var(--azul-escuro); }

    .status-copia {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--azul-escuro);
      min-height: 1.2rem;
      margin-bottom: 0.9rem;
    }

    .btn-voltar {
      width: 100%;
      background: #f1f5f9;
      color: #1e293b;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 0.8rem 1rem;
      font-size: 0.98rem;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-voltar:hover { background: #e2e8f0; }

    .natal-ai-widget {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 800;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.65rem;
    }

    .natal-ai-toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      background: linear-gradient(135deg, var(--azul-escuro), var(--azul-bonito));
      color: #ffffff;
      border: 2px solid #ffffff;
      border-radius: 999px;
      padding: 0.7rem 1.05rem;
      font-size: 0.92rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(2, 132, 199, 0.35);
    }

    .natal-ai-ponto {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #fef08a;
    }

    .natal-ai-janela {
      width: min(360px, calc(100vw - 36px));
      height: 450px;
      background: #ffffff;
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.28);
      border: 1px solid #cbd5e1;
      display: none;
      flex-direction: column;
      overflow: hidden;
    }

    .natal-ai-janela.aberta { display: flex; }

    .natal-ai-header {
      background: linear-gradient(135deg, var(--vermelho-escuro), var(--vermelho-natal));
      color: #ffffff;
      padding: 0.85rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .natal-ai-titulo {
      font-size: 0.98rem;
      font-weight: 800;
      color: #fef08a;
      display: block;
    }

    .natal-ai-subtitulo {
      font-size: 0.74rem;
      color: #fee2e2;
    }

    .natal-ai-fechar {
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: #ffffff;
      border-radius: 8px;
      width: 28px;
      height: 28px;
      font-weight: 700;
      cursor: pointer;
    }

    .natal-ai-atalhos {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      padding: 0.55rem 0.75rem;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }

    .natal-ai-atalho {
      background: #e0f2fe;
      color: var(--azul-escuro);
      border: 1px solid #bae6fd;
      border-radius: 999px;
      padding: 0.24rem 0.55rem;
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
    }

    .natal-ai-mensagens {
      flex: 1;
      padding: 0.85rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      background: #fffbeb;
    }

    .msg-linha {
      display: flex;
      flex-direction: column;
      max-width: 88%;
    }

    .msg-linha.usuario { align-self: flex-end; align-items: flex-end; }
    .msg-linha.bot { align-self: flex-start; align-items: flex-start; }

    .msg-autor {
      font-size: 0.68rem;
      font-weight: 700;
      color: #64748b;
      margin-bottom: 0.15rem;
    }

    .msg-bolha {
      padding: 0.55rem 0.75rem;
      border-radius: 12px;
      font-size: 0.84rem;
      line-height: 1.42;
      white-space: pre-line;
    }

    .msg-linha.usuario .msg-bolha {
      background: var(--azul-bonito);
      color: #ffffff;
    }

    .msg-linha.bot .msg-bolha {
      background: #ffffff;
      color: #1e293b;
      border: 1px solid #e2e8f0;
    }

    .digitando-bolha {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: #ffffff;
      border: 1px solid #bae6fd;
      color: var(--azul-escuro);
      padding: 0.5rem 0.75rem;
      border-radius: 12px;
      font-size: 0.78rem;
      font-weight: 700;
    }

    .pontos-animados { display: inline-flex; gap: 3px; }
    .pontos-animados span {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--azul-bonito);
      animation: pular-ponto 1.1s infinite ease-in-out;
    }
    .pontos-animados span:nth-child(2) { animation-delay: 0.2s; }
    .pontos-animados span:nth-child(3) { animation-delay: 0.4s; }

    @keyframes pular-ponto {
      0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
      40% { transform: translateY(-4px); opacity: 1; }
    }

    .natal-ai-form {
      display: flex;
      gap: 0.45rem;
      padding: 0.65rem;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
    }

    .natal-ai-form input {
      padding: 0.5rem 0.65rem;
      font-size: 0.85rem;
      border-radius: 9px;
    }

    .natal-ai-enviar {
      background: var(--azul-bonito);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 0 0.8rem;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
    }

    footer {
      text-align: center;
      padding: 1.5rem 1rem 2.5rem;
      color: #6b7280;
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="badge">Campanha Solidária de Fim de Ano</div>
    <h1>Natal Feliz</h1>
    <p>Acompanhe nossa arrecadação e ajude a impulsionar o projeto.</p>
    <div class="contador-natal" id="contadorNatal" aria-live="polite">
      Faltam <span class="relogio" id="relogioNatal">00:00:00</span> para começar o natal . Qualquer valor é bem vindo!
    </div>
  </header>

  <main>
    <section class="card" aria-label="Progresso da arrecadação">
      <div class="motivo-box">
        <span class="motivo-label">Motivo da arrecadação</span>
        <p class="motivo-texto" id="motivoArrecadacao">
          Investimento em 2026 Janeiro Micro empresa software criação de bots
        </p>
      </div>

      <div class="meta-topo">
        <div class="valor-arrecadado">
          <span id="valorAtualTexto">R$ 3.750,00</span>
          <span>arrecadados de <strong id="metaTexto">R$ 5.000,00</strong></span>
        </div>
        <div class="porcentagem" id="porcentagemTexto">75%</div>
      </div>

      <div
        class="barra-container"
        role="progressbar"
        id="barraAcessivel"
        aria-valuenow="75"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Progresso da meta de arrecadação"
      >
        <div class="barra-progresso" id="barraProgresso"></div>
      </div>

      <div class="info-rodape-barra">
        <span id="faltanteTexto">Faltam R$ 1.250,00 para atingir a meta</span>
        <span id="totalApoiadoresTexto">4 apoiadores registrados</span>
      </div>
    </section>

    <div class="grid-acoes">
      <section class="card" aria-label="Registrar contribuição">
        <h2>Escolha um valor para contribuir</h2>

        <div class="valores-rapidos" role="group" aria-label="Valores prontos de contribuição">
          <button type="button" class="chip" data-valor="2">+2,00</button>
          <button type="button" class="chip" data-valor="5">+5,00</button>
          <button type="button" class="chip" data-valor="10">+10,00</button>
          <button type="button" class="chip" data-valor="30">+30,00</button>
          <button type="button" class="chip" data-valor="50">+50,00</button>
          <button type="button" class="chip" data-valor="100">+100</button>
          <button type="button" class="chip chip-outro" id="btnOutroValor">outro valor</button>
        </div>

        <form id="formDoacao">
          <div class="form-group campo-outro-valor" id="grupoOutroValor">
            <label for="valorDoacao">outro valor (mínimo R$ 1,00)</label>
            <input
              type="text"
              id="valorDoacao"
              inputmode="decimal"
              placeholder="Ex.: 1,00 ou 1.000"
              autocomplete="off"
            />
            <span class="dica-formato">
              Use vírgula (,) para reais/centavos (ex.: 1,00) e ponto (.) para milhar (ex.: 1.000).
            </span>
          </div>

          <div class="form-group">
            <label for="nomeDoador">Nome ou apelido (opcional)</label>
            <input type="text" id="nomeDoador" maxlength="50" placeholder="Ex.: Colaborador Anônimo" />
          </div>

          <div class="form-group">
            <label for="mensagemDoador">Recado curto (opcional)</label>
            <input type="text" id="mensagemDoador" maxlength="80" placeholder="Ex.: Feliz Natal para todos!" />
          </div>

          <button type="submit" class="btn-principal" id="btnConfirmar">Confirmar contribuição</button>
          <div class="mensagem-feedback" id="feedback" aria-live="polite"></div>
        </form>
      </section>

      <section class="card" aria-label="Últimas contribuições">
        <h2>Contribuições Recentes</h2>
        <ul class="lista-apoiadores" id="listaApoiadores"></ul>
      </section>
    </div>
  </main>

  <div class="loading-overlay" id="loadingOverlay" role="dialog" aria-modal="true" aria-live="assertive">
    <div class="loading-box">
      <div class="spinner" aria-hidden="true"></div>
      <p class="loading-texto">Gerando chave Pix aguarde ...</p>
      <div class="loading-barra-fundo">
        <div class="loading-barra-progresso" id="loadingBarra"></div>
      </div>
    </div>
  </div>

  <section class="pix-tela" id="telaPix" aria-label="Tela de chave Pix">
    <div class="pix-card">
      <div class="pix-topo">
        <span class="pix-selo">PIX • MERCADO PAGO • NATAL FELIZ 2026</span>
        <span class="pix-valor-destaque" id="pixValorResumo">Valor escolhido: R$ 0,00</span>
      </div>

      <h2 class="pix-boas-vindas">Olá , seja bem vindo Visitante ao nosso site de arrecadações especial 2026</h2>

      <div class="pix-sucesso">
        Chave Pix Geraldo com sucesso , copie logo a baixo e faça sua doação conforme o seu coração tocar.
      </div>

      <p class="pix-instrucao">
        Faça pagamento através de nossa chave Pix email com segurança e privacidade .
      </p>

      <div class="qr-area" id="qrArea">
        <img id="qrBase64Img" alt="QR Code Pix gerado em Base64" />
        <span class="qr-legenda">QR Code Pix (Base64)</span>
      </div>

      <div class="pix-chave-caixa">
        <span class="pix-chave-texto" id="chavePixTexto">Chave: especial.natal2026@gmail.com</span>
        <button type="button" class="btn-copiar" id="btnCopiarPix">Copiar chave Pix</button>
      </div>

      <div class="status-copia" id="statusCopia" aria-live="polite"></div>

      <button type="button" class="btn-voltar" id="btnVoltarCampanha">Voltar para o site Natal Feliz</button>
    </div>
  </section>

  <aside class="natal-ai-widget" aria-label="Assistente Natal AI">
    <div class="natal-ai-janela" id="janelaNatalAi">
      <div class="natal-ai-header">
        <div>
          <span class="natal-ai-titulo">Natal AI</span>
          <span class="natal-ai-subtitulo">Guia de arrecadações, valores e Pix</span>
        </div>
        <button type="button" class="natal-ai-fechar" id="btnFecharAi" aria-label="Fechar chat Natal AI">×</button>
      </div>

      <div class="natal-ai-atalhos">
        <button type="button" class="natal-ai-atalho" data-pergunta="Como funciona o envio de arrecadações?">Envio de arrecadações</button>
        <button type="button" class="natal-ai-atalho" data-pergunta="Quais são os valores e regras de formatação?">Valores e regras</button>
        <button type="button" class="natal-ai-atalho" data-pergunta="Qual o motivo da arrecadação e como funciona o Pix?">Motivo e Pix</button>
      </div>

      <div class="natal-ai-mensagens" id="mensagensNatalAi" aria-live="polite"></div>

      <form class="natal-ai-form" id="formNatalAi">
        <input type="text" id="inputNatalAi" placeholder="Pergunte ao Natal AI..." autocomplete="off" maxlength="180" />
        <button type="submit" class="natal-ai-enviar" id="btnEnviarAi">Enviar</button>
      </form>
    </div>

    <button type="button" class="natal-ai-toggle" id="btnAbrirAi" aria-expanded="false" aria-controls="janelaNatalAi">
      <span class="natal-ai-ponto" aria-hidden="true"></span>
      <span>Natal AI</span>
    </button>
  </aside>

  <footer>
    Natal Feliz — Página modelo de acompanhamento de arrecadação. Personalize metas e dados conforme sua campanha.
  </footer>

  <script>
    const CHAVE_PIX_EMAIL = "especial.natal2026@gmail.com";
    const META_CAMPANHA = 5000;

    let valorArrecadado = 3750;
    let valorSelecionado = null;
    let modoOutroValor = false;
    let chaveAtualParaCopiar = CHAVE_PIX_EMAIL;
    let temporizadorCarregamento = null;
    let natalAiOcupado = false;
    let temporizadorDigitacaoAi = null;

    const contribuicoes = [
      { nome: "Família Souza", recado: "Muita paz e luz neste Natal.", valor: 500 },
      { nome: "Apoiador da Comunidade", recado: "Para o projeto de bots.", valor: 250 },
      { nome: "Equipe Voluntária", recado: "Seguimos juntos!", valor: 1000 },
      { nome: "Amigo do Projeto", recado: "Feliz Natal Feliz!", valor: 2000 }
    ];

    const contadorNatalEl = document.getElementById("contadorNatal");
    const valorAtualTexto = document.getElementById("valorAtualTexto");
    const metaTexto = document.getElementById("metaTexto");
    const porcentagemTexto = document.getElementById("porcentagemTexto");
    const faltanteTexto = document.getElementById("faltanteTexto");
    const totalApoiadoresTexto = document.getElementById("totalApoiadoresTexto");
    const barraProgresso = document.getElementById("barraProgresso");
    const barraAcessivel = document.getElementById("barraAcessivel");
    const listaApoiadores = document.getElementById("listaApoiadores");
    const formDoacao = document.getElementById("formDoacao");
    const inputNome = document.getElementById("nomeDoador");
    const inputMensagem = document.getElementById("mensagemDoador");
    const inputValor = document.getElementById("valorDoacao");
    const grupoOutroValor = document.getElementById("grupoOutroValor");
    const btnOutroValor = document.getElementById("btnOutroValor");
    const btnConfirmar = document.getElementById("btnConfirmar");
    const chipsValor = document.querySelectorAll(".chip[data-valor]");
    const feedback = document.getElementById("feedback");

    const loadingOverlay = document.getElementById("loadingOverlay");
    const loadingBarra = document.getElementById("loadingBarra");
    const telaPix = document.getElementById("telaPix");
    const pixValorResumo = document.getElementById("pixValorResumo");
    const qrArea = document.getElementById("qrArea");
    const qrBase64Img = document.getElementById("qrBase64Img");
    const chavePixTexto = document.getElementById("chavePixTexto");
    const btnCopiarPix = document.getElementById("btnCopiarPix");
    const statusCopia = document.getElementById("statusCopia");
    const btnVoltarCampanha = document.getElementById("btnVoltarCampanha");

    const btnAbrirAi = document.getElementById("btnAbrirAi");
    const btnFecharAi = document.getElementById("btnFecharAi");
    const janelaNatalAi = document.getElementById("janelaNatalAi");
    const mensagensNatalAi = document.getElementById("mensagensNatalAi");
    const formNatalAi = document.getElementById("formNatalAi");
    const inputNatalAi = document.getElementById("inputNatalAi");
    const btnEnviarAi = document.getElementById("btnEnviarAi");
    const atalhosAi = document.querySelectorAll(".natal-ai-atalho");

    function obterProximoNatal() {
      const agora = new Date();
      let anoAlvo = agora.getFullYear();
      let alvo = new Date(anoAlvo, 11, 25, 0, 0, 0, 0);
      if (agora >= alvo) {
        alvo = new Date(anoAlvo + 1, 11, 25, 0, 0, 0, 0);
      }
      return alvo;
    }

    function atualizarContadorNatal() {
      const alvo = obterProximoNatal();
      const agora = new Date();
      const diffMs = Math.max(0, alvo - agora);

      const totalSegundos = Math.floor(diffMs / 1000);
      const horasTotais = Math.floor(totalSegundos / 3600);
      const minutos = Math.floor((totalSegundos % 3600) / 60);
      const segundos = totalSegundos % 60;

      const hh = String(horasTotais).padStart(2, "0");
      const mm = String(minutos).padStart(2, "0");
      const ss = String(segundos).padStart(2, "0");

      contadorNatalEl.innerHTML = \`Faltam <span class="relogio">\${hh}:\${mm}:\${ss}</span> para começar o natal . Qualquer valor é bem vindo!\`;
    }

    function formatarMoeda(valor) {
      return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }

    function interpretarOutroValor(textoBruto) {
      const limpo = textoBruto.trim();
      if (!limpo) {
        return { valido: false, erro: "Digite um valor usando vírgula (ex.: 1,00) ou ponto para milhar (ex.: 1.000)." };
      }
      if (!/[.,]/.test(limpo)) {
        return { valido: false, erro: "Use vírgula (,) para reais/centavos (ex.: 1,00) ou ponto (.) para milhar (ex.: 1.000)." };
      }
      if (!/^[0-9.,]+$/.test(limpo)) {
        return { valido: false, erro: "Use apenas números, vírgula e ponto." };
      }
      const partesVirgula = limpo.split(",");
      if (partesVirgula.length > 2) {
        return { valido: false, erro: "Use apenas uma vírgula para os centavos." };
      }
      const parteInteira = partesVirgula[0];
      const parteDecimal = partesVirgula.length === 2 ? partesVirgula[1] : null;

      if (parteDecimal !== null && !/^\\d{1,2}$/.test(parteDecimal)) {
        return { valido: false, erro: "Após a vírgula, informe 1 ou 2 dígitos (ex.: 1,00)." };
      }
      if (!parteInteira) {
        return { valido: false, erro: "Informe a parte inteira antes da vírgula (ex.: 0,50)." };
      }
      if (parteInteira.includes(".")) {
        if (!/^\\d{1,3}(\\.\\d{3})+$/.test(parteInteira)) {
          return { valido: false, erro: "Para milhar, use ponto no formato ex.: 1.000." };
        }
      } else if (!/^\\d+$/.test(parteInteira)) {
        return { valido: false, erro: "Valor inválido." };
      }

      const numeroNormalizado = Number(
        parteInteira.replace(/\\./g, "") + (parteDecimal !== null ? "." + parteDecimal : "")
      );

      if (!Number.isFinite(numeroNormalizado) || numeroNormalizado < 1) {
        return { valido: false, erro: "Em outro valor, o valor mínimo é 1,00." };
      }
      return { valido: true, valor: numeroNormalizado };
    }

    function renderizarLista() {
      listaApoiadores.innerHTML = "";
      contribuicoes.forEach((item) => {
        const li = document.createElement("li");
        li.className = "item-apoiador";

        const info = document.createElement("div");
        const nomeEl = document.createElement("strong");
        nomeEl.textContent = item.nome;
        info.appendChild(nomeEl);

        if (item.recado) {
          const recadoEl = document.createElement("small");
          recadoEl.textContent = item.recado;
          info.appendChild(recadoEl);
        }

        const valorEl = document.createElement("span");
        valorEl.className = "valor-item";
        valorEl.textContent = formatarMoeda(item.valor);

        li.appendChild(info);
        li.appendChild(valorEl);
        listaApoiadores.appendChild(li);
      });
    }

    function atualizarInterface(animar = true) {
      const percentualReal = (valorArrecadado / META_CAMPANHA) * 100;
      const larguraVisual = Math.min(100, Math.max(0, percentualReal));
      const percentualExibido = percentualReal.toFixed(percentualReal % 1 === 0 ? 0 : 1);
      const faltante = Math.max(0, META_CAMPANHA - valorArrecadado);

      valorAtualTexto.textContent = formatarMoeda(valorArrecadado);
      metaTexto.textContent = formatarMoeda(META_CAMPANHA);
      porcentagemTexto.textContent = \`\${percentualExibido}%\`;

      faltanteTexto.textContent =
        faltante > 0
          ? \`Faltam \${formatarMoeda(faltante)} para atingir a meta\`
          : "Meta atingida! Obrigado a todos os apoiadores.";

      totalApoiadoresTexto.textContent = \`\${contribuicoes.length} \${
        contribuicoes.length === 1 ? "contribuição registrada" : "contribuições registradas"
      }\`;

      barraAcessivel.setAttribute("aria-valuenow", Math.round(larguraVisual));

      if (!animar) barraProgresso.style.transition = "none";
      requestAnimationFrame(() => {
        barraProgresso.style.width = \`\${larguraVisual}%\`;
        if (!animar) {
          requestAnimationFrame(() => {
            barraProgresso.style.transition = "";
          });
        }
      });

      renderizarLista();
    }

    function limparSelecaoValores() {
      chipsValor.forEach((chip) => chip.classList.remove("ativo"));
      btnOutroValor.classList.remove("ativo");
    }

    chipsValor.forEach((botao) => {
      botao.addEventListener("click", () => {
        limparSelecaoValores();
        botao.classList.add("ativo");
        valorSelecionado = Number(botao.dataset.valor);
        modoOutroValor = false;
        grupoOutroValor.classList.remove("visivel");
        inputValor.required = false;
        inputValor.value = "";
        feedback.textContent = \`Valor selecionado: \${formatarMoeda(valorSelecionado)}\`;
      });
    });

    btnOutroValor.addEventListener("click", () => {
      limparSelecaoValores();
      btnOutroValor.classList.add("ativo");
      valorSelecionado = null;
      modoOutroValor = true;
      grupoOutroValor.classList.add("visivel");
      inputValor.required = true;
      feedback.textContent = "Digite com vírgula (ex.: 1,00) ou ponto para milhar (ex.: 1.000). Mínimo 1,00.";
      inputValor.focus();
    });

    async function solicitarPixMercadoPago(valorFinal, nome, recado) {
      try {
        const resposta = await fetch("/api/criar-pix", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ valor: valorFinal, nome, mensagem: recado })
        });
        if (!resposta.ok) return null;
        return await resposta.json();
      } catch (_) {
        return null;
      }
    }

    function iniciarGeracaoPix(valorFinal, nome, recado) {
      btnConfirmar.disabled = true;
      loadingBarra.style.transition = "none";
      loadingBarra.style.width = "0%";
      loadingOverlay.classList.add("visivel");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          loadingBarra.style.transition = "width 5s linear";
          loadingBarra.style.width = "100%";
        });
      });

      const promessaPix = solicitarPixMercadoPago(valorFinal, nome, recado);
      const promessaDelay = new Promise((resolve) => {
        if (temporizadorCarregamento) clearTimeout(temporizadorCarregamento);
        temporizadorCarregamento = setTimeout(resolve, 5000);
      });

      Promise.all([promessaPix, promessaDelay]).then(([dadosPix]) => {
        loadingOverlay.classList.remove("visivel");
        btnConfirmar.disabled = false;

        valorArrecadado += valorFinal;
        contribuicoes.unshift({ nome, recado, valor: valorFinal });
        atualizarInterface(true);

        pixValorResumo.textContent = \`Valor escolhido: \${formatarMoeda(valorFinal)}\`;
        statusCopia.textContent = "";

        if (dadosPix && dadosPix.qr_code_base64) {
          qrBase64Img.src = \`data:image/png;base64,\${dadosPix.qr_code_base64}\`;
          qrArea.classList.add("visivel");
        } else {
          qrBase64Img.removeAttribute("src");
          qrArea.classList.remove("visivel");
        }

        if (dadosPix && dadosPix.qr_code) {
          chaveAtualParaCopiar = dadosPix.qr_code;
          chavePixTexto.textContent = \`Pix Copia e Cola: \${dadosPix.qr_code}\`;
        } else {
          chaveAtualParaCopiar = CHAVE_PIX_EMAIL;
          chavePixTexto.textContent = \`Chave: \${CHAVE_PIX_EMAIL}\`;
        }

        telaPix.classList.add("visivel");

        formDoacao.reset();
        limparSelecaoValores();
        valorSelecionado = null;
        modoOutroValor = false;
        grupoOutroValor.classList.remove("visivel");
        inputValor.required = false;
        feedback.textContent = "";
      });
    }

    formDoacao.addEventListener("submit", (evento) => {
      evento.preventDefault();

      let valorFinal = valorSelecionado;
      if (modoOutroValor) {
        const resultado = interpretarOutroValor(inputValor.value);
        if (!resultado.valido) {
          feedback.textContent = resultado.erro;
          inputValor.focus();
          return;
        }
        valorFinal = resultado.valor;
      } else if (!Number.isFinite(valorFinal) || valorFinal <= 0) {
        feedback.textContent = "Escolha um valor pronto ou clique em 'outro valor'.";
        return;
      }

      const nome = inputNome.value.trim() || "Colaborador(a)";
      const recado = inputMensagem.value.trim();

      iniciarGeracaoPix(valorFinal, nome, recado);
    });

    btnCopiarPix.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(chaveAtualParaCopiar);
        statusCopia.textContent = "Chave / código Pix copiado com sucesso!";
      } catch (_) {
        const tempInput = document.createElement("input");
        tempInput.value = chaveAtualParaCopiar;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        statusCopia.textContent = "Chave / código Pix copiado com sucesso!";
      }
    });

    btnVoltarCampanha.addEventListener("click", () => {
      telaPix.classList.remove("visivel");
    });

    function adicionarMensagemChat(autor, texto, tipo) {
      const linha = document.createElement("div");
      linha.className = \`msg-linha \${tipo}\`;

      const autorEl = document.createElement("span");
      autorEl.className = "msg-autor";
      autorEl.textContent = autor;

      const bolha = document.createElement("div");
      bolha.className = "msg-bolha";
      bolha.textContent = texto;

      linha.appendChild(autorEl);
      linha.appendChild(bolha);
      mensagensNatalAi.appendChild(linha);
      mensagensNatalAi.scrollTop = mensagensNatalAi.scrollHeight;
    }

    function criarIndicadorDigitacao() {
      const linha = document.createElement("div");
      linha.className = "msg-linha bot";
      linha.id = "digitandoNatalAi";

      const autorEl = document.createElement("span");
      autorEl.className = "msg-autor";
      autorEl.textContent = "Natal AI";

      const bolha = document.createElement("div");
      bolha.className = "digitando-bolha";
      bolha.innerHTML = \`
        <span>Natal AI está digitando</span>
        <span class="pontos-animados" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
      \`;

      linha.appendChild(autorEl);
      linha.appendChild(bolha);
      mensagensNatalAi.appendChild(linha);
      mensagensNatalAi.scrollTop = mensagensNatalAi.scrollHeight;
    }

    function removerIndicadorDigitacao() {
      const el = document.getElementById("digitandoNatalAi");
      if (el) el.remove();
    }

    function responderNatalAi(pergunta) {
      const p = pergunta.toLowerCase();
      if (p.includes("envio") || p.includes("como funciona") || p.includes("arrecada") || p.includes("render")) {
        return (
          "Como funciona o envio de arrecadações:\\n" +
          "1. Escolha um valor ou digite em 'outro valor' (mínimo 1,00).\\n" +
          "2. Clique em 'Confirmar contribuição' e aguarde o carregamento de 5 segundos.\\n" +
          "3. O servidor no Render usa a chave privada do Mercado Pago para gerar o Pix e o QR Code base64."
        );
      }
      if (p.includes("valor") || p.includes("vírgula") || p.includes("virgula") || p.includes("ponto")) {
        return (
          "Regras de valores:\\n" +
          "• Prontos: +2,00, +5,00, +10,00, +30,00, +50,00 e +100.\\n" +
          "• Outro valor: mínimo 1,00, com vírgula (,) para reais/centavos (ex.: 1,00) e ponto (.) para milhar (ex.: 1.000)."
        );
      }
      return (
        "Motivo e Pix:\\n" +
        "• Motivo: Investimento em 2026 Janeiro Micro empresa software criação de bots.\\n" +
        "• Chave Pix e-mail: especial.natal2026@gmail.com.\\n" +
        "• A chave privada do Mercado Pago fica nas variáveis de ambiente do Render."
      );
    }

    function enviarPerguntaComDelay(pergunta) {
      if (natalAiOcupado) return;
      const textoLimpo = pergunta.trim();
      if (!textoLimpo) return;

      adicionarMensagemChat("Você", textoLimpo, "usuario");
      inputNatalAi.value = "";

      natalAiOcupado = true;
      btnEnviarAi.disabled = true;
      atalhosAi.forEach((btn) => (btn.disabled = true));
      criarIndicadorDigitacao();

      if (temporizadorDigitacaoAi) clearTimeout(temporizadorDigitacaoAi);

      temporizadorDigitacaoAi = setTimeout(() => {
        removerIndicadorDigitacao();
        adicionarMensagemChat("Natal AI", responderNatalAi(textoLimpo), "bot");
        natalAiOcupado = false;
        btnEnviarAi.disabled = false;
        atalhosAi.forEach((btn) => (btn.disabled = false));
        inputNatalAi.focus();
      }, 5000);
    }

    btnAbrirAi.addEventListener("click", () => {
      const estaAberta = janelaNatalAi.classList.toggle("aberta");
      btnAbrirAi.setAttribute("aria-expanded", String(estaAberta));
      if (estaAberta) {
        mensagensNatalAi.scrollTop = mensagensNatalAi.scrollHeight;
        inputNatalAi.focus();
      }
    });

    btnFecharAi.addEventListener("click", () => {
      janelaNatalAi.classList.remove("aberta");
      btnAbrirAi.setAttribute("aria-expanded", "false");
    });

    atalhosAi.forEach((botao) => {
      botao.addEventListener("click", () => enviarPerguntaComDelay(botao.dataset.pergunta));
    });

    formNatalAi.addEventListener("submit", (evento) => {
      evento.preventDefault();
      enviarPerguntaComDelay(inputNatalAi.value);
    });

    adicionarMensagemChat(
      "Natal AI",
      "Olá! Sou o Natal AI. Pergunte sobre envio de arrecadações, valores, Mercado Pago no Render ou chave Pix.",
      "bot"
    );

    atualizarContadorNatal();
    setInterval(atualizarContadorNatal, 1000);

    window.addEventListener("DOMContentLoaded", () => {
      atualizarInterface(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          atualizarInterface(true);
        });
      });
    });
  </script>
</body>
</html>`;

app.get("/", (_req, res) => {
  res.type("html").send(HTML_SITE);
});

app.post("/api/criar-pix", async (req, res) => {
  try {
    if (!accessToken) {
      return res.status(500).json({
        erro: "Chave privada MP_ACCESS_TOKEN não configurada nas variáveis de ambiente."
      });
    }

    const { valor, nome, mensagem } = req.body || {};
    const valorNumerico = Number(valor);

    if (!Number.isFinite(valorNumerico) || valorNumerico < 1) {
      return res.status(400).json({
        erro: "Valor inválido. O valor mínimo é R$ 1,00."
      });
    }

    const idempotencyKey = crypto.randomUUID();
    const descricao = mensagem
      ? `Natal Feliz - ${String(mensagem).slice(0, 80)}`
      : "Natal Feliz - Investimento 2026 Janeiro Micro empresa software criacao de bots";

    const resposta = await payment.create({
      body: {
        transaction_amount: Number(valorNumerico.toFixed(2)),
        description: descricao,
        payment_method_id: "pix",
        payer: {
          email: "apoiador.natal2026@exemplo.com",
          first_name: nome ? String(nome).slice(0, 40) : "Visitante"
        }
      },
      requestOptions: {
        idempotencyKey
      }
    });

    const dadosPix =
      resposta?.point_of_interaction?.transaction_data || {};

    return res.status(201).json({
      id: resposta.id,
      status: resposta.status,
      qr_code: dadosPix.qr_code || "",
      qr_code_base64: dadosPix.qr_code_base64 || ""
    });
  } catch (err) {
    console.error("Erro ao gerar Pix no Mercado Pago:", err);
    return res.status(500).json({
      erro: "Não foi possível gerar o Pix no momento."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});