// Telas recriadas em HTML com dados 100% fictícios (empresas, produtos, pessoas e valores inventados).
(function () {
  const fmt = n => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const diff = n => `<span class="${n < 0 ? "neg-txt" : "pos-txt"}">${n > 0 ? "+" : ""}${n.toLocaleString("pt-BR", { minimumFractionDigits: 4 })}</span>`;

  const M = {};

  M.inventory = () => {
    const rows = [
      [1, 2041, "BASE ACRÍLICA BRANCO NEVE", "BA-110", "BASES", "KG", "201 - MATÉRIA-PRIMA", "L240611", 152.4, 152, 150],
      [2, 2044, "PIGMENTO AZUL FTALO", "PG-208", "PIGMENTOS", "KG", "201 - MATÉRIA-PRIMA", "L250103", 88.25, 88, 89],
      [3, 2050, "RESINA ALQUÍDICA LONGA", "RS-330", "RESINAS", "KG", "201 - MATÉRIA-PRIMA", "L250417", 1210, 1205, 1212],
      [4, 2063, "ESMALTE SINTÉTICO CINZA 3,6L", "ES-036", "ACABADOS", "UN", "301 - PRODUTO ACABADO", "L251020", 340, 338, 336],
      [5, 2071, "SOLVENTE AGUARRÁS 5L", "SV-005", "SOLVENTES", "UN", "301 - PRODUTO ACABADO", "L251102", 96, 97, 97]
    ];
    return `<div class="mock">
      <div class="mk-top">
        <div class="mk-field"><label>Empresa *</label><div>1 - TINTAS DEMO</div></div>
        <div class="mk-field"><label>Cópia de estoque *</label><div>05/12/2026 (1.240 linhas)</div></div>
        <div class="mk-field"><label>Data da contagem</label><div>05/12/2026 (2 contagens)</div></div>
        <span class="mk-btn">Abrir</span>
      </div>
      <div class="mk-note">A 2ª contagem é a última e foi marcada como <b>contagem final</b>. Próximo passo: <b>Gerar ajuste de estoque</b>.</div>
      <div class="mk-row">
        <div class="mk-tabs" style="margin:0"><span>1ª contagem</span><span class="on-green">2ª contagem · FINAL</span></div>
        <span style="flex:1"></span>
        <span class="mk-btn outline">Exportar Excel</span><span class="mk-btn amber">Desfazer contagem final</span><span class="mk-btn blue">Gerar ajuste de estoque</span>
      </div>
      <table class="mk-table"><tr><th>Ficha</th><th>Produto</th><th>Descrição</th><th>Grupo</th><th>Un.</th><th>Local</th><th>Controle</th><th class="num">Cópia</th><th class="num">1ª contagem</th><th class="num hl">2ª · FINAL</th><th class="num">Diferença</th></tr>
      ${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td><td class="num">${fmt(r[8])}</td><td class="num">${fmt(r[9])}</td><td class="num hl">${fmt(r[10])}</td><td class="num">${diff(+(r[10] - r[8]).toFixed(4))}</td></tr>`).join("")}
      </table>
      <div class="mk-foot">Itens: 5 · Contados na 2ª: 5 · Não contados: 0 · Com divergência: 5</div>
    </div>`;
  };

  M.adjust = () => `<div class="mock" style="background:#8c939a;padding:26px">
    <div style="background:#fff;border-radius:8px;max-width:720px;margin:auto;box-shadow:0 10px 30px rgba(0,0,0,.3)">
      <div style="padding:12px 16px;border-bottom:1px solid #e3e8ee;font-size:14px;display:flex;justify-content:space-between"><b style="font-weight:500">Gerar ajuste de estoque</b><span>×</span></div>
      <div style="padding:14px 16px">
        <div style="margin-bottom:10px">Confronto: <b>cópia 05/12/2026 × 2ª contagem (final)</b></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          <div class="mk-kpi"><b>2</b><small>item(ns) com sobra (nota de entrada)</small></div>
          <div class="mk-kpi"><b>3</b><small>item(ns) com falta (nota de saída)</small></div>
          <div class="mk-kpi"><b>1.235</b><small>item(ns) da cópia não lançados</small></div>
        </div>
        <div class="mk-note" style="margin:10px 0">Serão ajustados <b>só os 5 itens lançados</b> na contagem.</div>
        <div class="mk-field" style="max-width:320px"><label>Preço unitário *</label><div>Último custo médio sem ICMS ▾</div></div>
        <div style="margin-top:10px;padding:8px 11px;border-radius:5px;background:#fff8e1;border:1px solid #f0d27a;color:#6d5200">As notas são geradas no estoque. Não gere o ajuste mais de uma vez para o mesmo inventário.</div>
      </div>
      <div style="padding:10px 16px;border-top:1px solid #e3e8ee;text-align:right"><span class="mk-btn gray" style="background:#fff;color:#333;border:1px solid #ccc">Cancelar</span> <span class="mk-btn blue">Gerar ajuste</span></div>
    </div></div>`;

  M.stockDash = () => {
    const pos = [42, 38, 12, 2, 30, 4, 26, 5, 2, 55, 14, 3], neg = [48, 30, 28, 1, 12, 18, 14, 4, 1, 5, 6, 1];
    const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    return `<div class="mock">
      <div class="mk-header"><span class="logo">◔</span><div><b>Gestão de Estoque e Inventários</b><small>Todas as empresas · ajustes de jan/26 a dez/26</small></div></div>
      <div class="mk-kpis" style="grid-template-columns:repeat(4,1fr)">
        <div class="mk-kpi"><small>● Valor total em estoque</small><b>R$ 8.412.390,10</b><em>3.210 SKUs · 4.880 posições</em></div>
        <div class="mk-kpi"><small>● Inventários concluídos</small><b>64 <span style="font-size:11px;font-weight:400">em 12 meses</span></b><em class="neg-txt">▼ −5,9% vs período anterior</em></div>
        <div class="mk-kpi"><small>● Saldo líquido de ajustes</small><b class="pos-txt">+R$ 31.540,22</b><em>sobras R$ 188 mil · faltas R$ 156 mil</em></div>
        <div class="mk-kpi"><small>● Acuracidade de estoque</small><b>94,7%</b><em>9.812 de 10.360 itens sem divergência</em></div>
      </div>
      <div class="mk-split" style="grid-template-columns:1.2fr 1fr">
        <div class="mk-chart"><h5>Evolução mensal de ajustes <span style="color:#b85c12">■ Sobras</span> <span style="color:#c0392b">■ Faltas</span></h5>
          <div style="display:flex;gap:6px;height:140px;align-items:center;position:relative;border-top:0">
            ${pos.map((p, i) => `<div style="flex:1;height:100%;display:flex;flex-direction:column"><div style="height:50%;display:flex;align-items:flex-end"><i style="display:block;width:100%;height:${p * 1.2}%;background:#b85c12;border-radius:2px 2px 0 0"></i></div><div style="height:50%;border-top:1px solid #ccd3da"><i style="display:block;width:100%;height:${neg[i] * 1.2}%;background:#c0392b;border-radius:0 0 2px 2px"></i></div></div>`).join("")}
          </div>
          <div class="mk-axis">${months.map(m => `<span>${m}</span>`).join("")}</div>
        </div>
        <div class="mk-chart"><h5>Curva ABC do estoque</h5>
          ${[["A", "64 SKUs", "2,0%", "61,3%", "#198754"], ["B", "201 SKUs", "6,3%", "19,8%", "#4fae7c"], ["C", "2.945 SKUs", "91,7%", "18,9%", "#9fd6b5"]].map(r =>
            `<div style="display:flex;align-items:center;gap:8px;margin:10px 0"><span class="mk-badge" style="background:${r[4]};color:#fff">${r[0]}</span><b>${r[1]}</b><small style="color:#6b7785">(${r[2]} dos SKUs)</small><span style="flex:1;height:8px;background:#eef1f4;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:${r[3].replace(",", ".")};background:${r[4]}"></i></span><b>${r[3]}</b></div>`).join("")}
        </div>
      </div></div>`;
  };

  M.email = () => `<div class="mk-mail">
    <div class="subj">Inventário diário - contagem de 10/12/2026 (cópia de 09/12/2026)</div>
    <div class="from"><span class="av">E</span><div><b style="color:#7fb4ff">erp@agro-demo.com.br</b><br>Para: Equipe de inventário</div></div>
    <div class="att">▦ InventarioDiario_Emp2_Contagem.xlsx · 4 KB</div>
    <div class="body"><h6>Inventário diário - contagem de 10/12/2026</h6><div class="in">
      Bom dia,<br>Segue a listagem dos produtos que movimentaram estoque e precisam ser contados hoje.
      <table><tr><th>Empresa</th><th>Produtos</th><th>Itens</th><th>Locais</th><th>Situação</th></tr>
        <tr><td>1 - FAZENDA SANTA AURORA</td><td>0</td><td>0</td><td>0</td><td>Sem movimentação</td></tr>
        <tr><td><b style="color:#fff">2 - FAZENDA BOA VISTA</b></td><td>4</td><td>5</td><td>2</td><td style="color:#4ade80">Contar</td></tr>
        <tr><td>3 - FAZENDA RIO CLARO</td><td>0</td><td>0</td><td>0</td><td>Sem movimentação</td></tr></table>
      <b>Como fazer a contagem</b><br>1. Imprima o Excel anexo da sua empresa.<br>2. Conte cada item e anote em <b>Qtd. contada</b> (contagem às cegas).<br>3. Lance as quantidades no dashboard <b>Inventário Diário</b>.
      <div class="warn"><b>Atenção:</b> os produtos da cópia só podem ser movimentados depois de contados.</div>
    </div></div></div>`;

  M.reinf = () => {
    const rows = [
      ["ANA PAULA RIBEIRO", "***.481.220-**", "10 — HOLDING ALFA", 412880.5, 15200, 397680.5, 401220.1, "Conferido"],
      ["BRUNO CARVALHO LIMA", "***.903.115-**", "10 — HOLDING ALFA / 2 — ALFA INVEST", 268140, 15200, 252940, 238410.55, "Divergente"],
      ["CARLA MENDES SOUZA", "***.217.648-**", "10 — HOLDING ALFA", 98420.32, 13500, 84920.32, 84920.32, "Conferido"],
      ["DIEGO FARIAS NUNES", "***.660.372-**", "10 — HOLDING ALFA", 154300, 15200, 139100, 0, "Fora da REINF"],
      ["EDUARDA COSTA PIRES", "***.128.904-**", "2 — ALFA INVEST", 61200.75, 0, 61200.75, 61200.75, "Conferido"],
      ["FELIPE ARAÚJO ROCHA", "***.774.051-**", "10 — HOLDING ALFA", 0, 0, 0, 7120, "Só REINF"]
    ];
    const badge = s => s === "Conferido" ? "green" : s === "Só REINF" ? "amber" : s === "Divergente" ? "amber" : "red";
    return `<div class="mock">
      <div class="mk-top"><div class="mk-field"><label>Ano</label><div>2026 ▾</div></div><div class="mk-field"><label>Empresa</label><div>Todas</div></div><div class="mk-field" style="flex:1"><label>Colaborador</label><div>Todos</div></div><span class="mk-btn">Pesquisar</span></div>
      <div class="mk-kpis" style="grid-template-columns:repeat(5,1fr)">
        <div class="mk-kpi"><small>Distribuição de lucros apurada</small><b>R$ 48.320.115,40</b></div>
        <div class="mk-kpi"><small>(−) Pró-labore</small><b>R$ 3.912.400,00</b></div>
        <div class="mk-kpi"><small>(=) Bruta ajustada</small><b>R$ 44.407.715,40</b></div>
        <div class="mk-kpi"><small>REINF R-4010</small><b>R$ 43.870.220,18</b></div>
        <div class="mk-kpi"><small>Diferença</small><b class="neg-txt">R$ 537.495,22</b><em>18 título(s) pendentes</em></div>
      </div>
      <div class="mk-tabs"><span class="on">Distribuição de lucros</span><span>Plano de saúde · competência</span><span>Plano de saúde · por CPF</span></div>
      <table class="mk-table"><tr><th>Beneficiário ▲</th><th>CPF</th><th>Empresa</th><th class="num">Lucro apurado</th><th class="num">(−) Pró-labore</th><th class="num">(=) Bruta ajustada</th><th class="num">REINF R-4010</th><th class="num">Diferença</th><th>Situação</th></tr>
      ${rows.map(r => { const d = r[5] - r[6]; return `<tr><td>› ${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${fmt(r[3])}</td><td class="num">${r[4] ? fmt(r[4]) : "—"}</td><td class="num"><b>${fmt(r[5])}</b></td><td class="num">${r[6] ? fmt(r[6]) : "—"}</td><td class="num ${d ? "neg-txt" : ""}">${fmt(d)}</td><td><span class="mk-badge ${badge(r[7])}">${r[7]}</span></td></tr>`; }).join("")}
      </table>
      <div class="mk-foot">Total (6 beneficiários de exemplo) · folha × título × REINF ligados pelo título financeiro</div>
    </div>`;
  };

  M.quote = () => `<div class="mk-paper"><div class="mk-sheet mock" style="background:#fff">
    <div class="rh"><div class="lg">QUIM<i>●</i>DEMO</div><div class="tt"><b>ORÇAMENTO DE VENDA</b><small>QUIMDEMO INDÚSTRIA DE PRODUTOS DE LIMPEZA LTDA<br>CNPJ 00.000.000/0001-00 · Rod. Exemplo, km 10 · Cidade Demo/UF</small></div><div class="nu"><small>Nº Único</small><b>581204</b></div></div>
    <div class="mk-box"><div><b>Cliente:</b> 4021 - LIMPA BEM DISTRIBUIDORA<br><b>Cidade:</b> CIDADE EXEMPLO/UF<br><b>Data abertura:</b> 02/12/2026</div><div><b>Vendedor:</b> MARCOS<br><b>Condições:</b> 28 DIAS<br><b>Proposta válida por:</b> 7 dias após a emissão.</div></div>
    <div class="mk-greenbar"><span>CÓD.</span><span>DESCRIÇÃO</span><span style="text-align:right">QTD</span><span style="text-align:right">UN</span><span style="text-align:right">VLR. UNIT.</span><span style="text-align:right">VLR. IPI</span><span style="text-align:right">TOTAL LÍQ.</span></div>
    <div class="mk-line"><span>210</span><span>DESENGORDURANTE 1:50 5L</span><span>30,00</span><span>GL</span><span>24,90</span><span>24,28</span><span>868,48</span></div>
    <div class="mk-line"><span>214</span><span>LIMPADOR MULTIUSO 5L</span><span>20,00</span><span>GL</span><span>19,40</span><span>12,61</span><span>442,81</span></div>
    <div class="mk-totals"><span>TOTAL IPI: <b>R$ 36,89</b></span><span>TOTAL ST: <b>R$ 89,40</b></span><span>TOTAL LÍQUIDO: <b>R$ 1.311,29</b></span></div>
  </div></div>`;

  M.production = () => `<div class="mk-paper"><div class="mk-sheet mock" style="background:#fff">
    <div class="rh" style="grid-template-columns:110px 1fr 160px"><div class="lg">QUIM<i>●</i>DEMO</div><div><b style="font-size:14px">Ordem de Produção</b><br><small>Nº da ordem: 20418 · Lote: 261205118 · Processo: Fórmulas</small></div><div style="text-align:center"><div class="barcode"></div><b style="font-size:15px">20418</b><br><span class="mk-badge gray">Inicializada</span></div></div>
    <div class="mk-sect">PRODUTOS (PAs)</div>
    <table><tr><th>Produto</th><th>Quantidade</th><th>U.N.</th><th>Lote</th></tr><tr><td>402 - DETERGENTE NEUTRO CONCENTRADO</td><td style="text-align:right">800,000</td><td>KG</td><td>261205118</td></tr></table>
    <div class="mk-sect">COMPOSIÇÃO DA PRODUÇÃO</div>
    <table><tr><th>Matéria-prima</th><th>UN</th><th>Previsto total</th><th>Real total</th></tr>
      <tr><td>Tensoativo aniônico 90%</td><td>KG</td><td style="text-align:right">72,000</td><td></td></tr>
      <tr><td>Essência floral</td><td>KG</td><td style="text-align:right">6,400</td><td></td></tr>
      <tr><td>Espessante</td><td>KG</td><td style="text-align:right">9,600</td><td></td></tr>
      <tr><td>Conservante</td><td>KG</td><td style="text-align:right">1,600</td><td></td></tr></table>
  </div></div>`;

  M.replenish = () => {
    const bars = [12, 18, 22, 30, 26, 34, 28, 40, 36, 31, 44, 38, 20, 12];
    return `<div class="mock">
      <div class="mk-top"><div><b style="font-size:13px">118 - CAIXA DE PAPELÃO 4X5L</b><br><small style="color:#6b7785">Giro do produto físico + apontamentos de produção</small></div><span style="flex:1"></span>
        <div class="mk-field"><label>Consumo médio</label><div>últimos 60 dias ▾</div></div><div class="mk-field"><label>Lead time</label><div style="min-width:60px">12 dias</div></div><div class="mk-field"><label>Cobertura</label><div style="min-width:60px">30 dias</div></div></div>
      <div class="mk-kpis" style="grid-template-columns:repeat(5,1fr)">
        <div class="mk-kpi"><small>GIRO 30 DIAS</small><b>640 cx</b></div><div class="mk-kpi"><small>CONSUMO MÉDIO</small><b>21,4 cx/dia</b></div>
        <div class="mk-kpi"><small>SALDO DISPONÍVEL</small><b>298 cx</b></div><div class="mk-kpi"><small>COBERTURA ATUAL</small><b>14 dias</b></div>
        <div class="mk-kpi top-green"><small>COMPRA ESTIMADA</small><b>700 cx</b><em>pedir até 18/12/2026</em></div></div>
      <div class="mk-split" style="grid-template-columns:1.3fr 1fr">
        <div class="mk-chart"><h5>Consumo mensal por origem</h5><div class="mk-bars">${bars.map((b, i) => `<div><i style="height:${b * 2}px;background:#1f5fbf"></i><i style="height:${(b % 7) * 2 + 4}px;background:#2fb36a"></i><i style="height:${(i % 3) * 3}px;background:#f0954a"></i></div>`).join("")}</div></div>
        <div class="mk-calc"><h5>Memória de cálculo</h5>
          <div><span>Consumo últimos 60 dias</span><b>1.284 cx</b></div><div class="sub"><span>Apontamento de produção</span><span>1.020</span></div><div class="sub"><span>Requisição interna</span><span>264</span></div>
          <div><span>Ponto de pedido (CMD × lead time)</span><b>256,8 cx</b></div><div><span>Necessidade (CMD × (LT + cobertura))</span><b>898,8 cx</b></div><div><span>(−) Saldo disponível</span><b>298 cx</b></div><div><span>Compra (múltiplo de 100)</span><b class="pos-txt">700 cx</b></div></div>
      </div></div>`;
  };

  M.assets = () => {
    const items = [["Bem 30112", "MISTURADOR INDUSTRIAL 500L", 1], ["Bem 30118", "EMPILHADEIRA ELÉTRICA 2T", 0], ["Bem 30125", "COMPRESSOR DE AR 40 PCM", 1], ["Bem 30131", "ENVASADORA AUTOMÁTICA", 0]];
    return `<div class="mock">
      <div class="mk-header"><span class="logo">◔</span><div><b>Auditoria Imobilizado</b><small>Posição do ativo e auditoria fotográfica · referência 30/11/2026 · 640 bens no escopo</small></div></div>
      <div class="mk-kpis" style="grid-template-columns:repeat(5,1fr)">
        <div class="mk-kpi top-green"><small>TOTAL DE BENS</small><b>640</b></div>
        <div class="mk-kpi top-green"><small>COBERTURA FOTOGRÁFICA</small><b>412 / 640</b><em>64,4% fotografados</em></div>
        <div class="mk-kpi top-red"><small>PENDENTES DE FOTO</small><b class="neg-txt">228</b></div>
        <div class="mk-kpi top-blue"><small>VALOR DE AQUISIÇÃO</small><b>R$ 38.204.118,90</b></div>
        <div class="mk-kpi top-orange"><small>DEPRECIAÇÃO ACUM.</small><b>R$ 9.882.450,12</b><em>25,9% do valor</em></div></div>
      <div class="mk-row"><b style="font-size:13px">Bens do imobilizado</b><span style="flex:1"></span><span class="mk-badge green">412 com foto</span><span class="mk-badge gray">228 sem foto</span></div>
      <div class="mk-cards">${items.map(i => `<div class="mk-asset"><div class="ph ${i[2] ? "ok" : ""}"><span class="mk-badge ${i[2] ? "green" : "gray"}">${i[2] ? "FOTO OK" : "PENDENTE"}</span>${i[2] ? "▣" : "SEM FOTO"}</div><div class="t"><small style="color:#6b7785">${i[0]}</small><b>${i[1]}</b></div></div>`).join("")}</div>
    </div>`;
  };

  M.sales = () => `<div class="mock">
    <div class="mk-alert">Limite de crédito: R$ 5.000,00 · Disponível: R$ 1.240,00 · Em aberto: R$ 3.760,00 · Atrasado: R$ 0,00</div>
    <div class="mk-sales">
      <div class="mk-panel"><div class="ph2">Consulta de Produtos <span>⤢</span></div><div class="mk-toolbar"><i></i><i></i><i class="r"></i><i class="g"></i><i></i><i></i></div>
        <table class="mk-table" style="margin:0;width:100%;border:0"><tr><th>Cód.</th><th>Descrição</th><th class="num">Preço</th><th class="num">Promo</th><th class="num">Estoque</th></tr>
          <tr class="green"><td>101</td><td>FORMA DE PAPEL Nº 5</td><td class="num">12,40</td><td class="num">0,00</td><td class="num">320,00</td></tr>
          <tr><td>108</td><td>CONFEITO COLORIDO 500G</td><td class="num">8,90</td><td class="num">0,00</td><td class="num">54,00</td></tr>
          <tr><td>115</td><td>GRANULADO CHOCOLATE 1KG</td><td class="num">21,30</td><td class="num">0,00</td><td class="num">18,00</td></tr>
          <tr class="sel"><td>122</td><td>PRATO DESCARTÁVEL 21CM</td><td class="num">9,80</td><td class="num">9,20</td><td class="num">64,00</td></tr>
          <tr><td>130</td><td>PALITO DE MADEIRA C/100</td><td class="num">2,45</td><td class="num">0,00</td><td class="num">220,00</td></tr></table></div>
      <div class="mk-panel"><div class="ph2">Itens do Carrinho <span>3</span></div>
        <div style="padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:10.5px">
          <div>Quantidade<br><b>12,00</b></div><div>Preço líq.<br><b>9,20</b></div><div>% desconto<br><b>6,12</b></div><div>Total líq.<br><b>110,40</b></div></div>
        <div style="margin:6px 8px;border:1px solid #d9dfe5;border-radius:4px;font-size:10.5px">
          ${["Pré-visualizar boleto", "Pré-visualizar expedição", "Refazer financeiro", "Recalcular impostos", "Distribuir desconto", "Rentabilidade da venda", "NF-e · Gerar XML"].map(a => `<div style="padding:4px 8px;border-bottom:1px solid #f0f2f5">${a}</div>`).join("")}</div>
      </div></div></div>`;

  M.checking = () => `<div class="mock" style="background:#5d646b;padding:30px">
    <div style="background:#fff;border-radius:6px;max-width:560px;margin:auto;box-shadow:0 10px 30px rgba(0,0,0,.35)">
      <div style="padding:12px 16px;font-size:15px;border-bottom:1px solid #eee">Não foi possível confirmar a nota 88214</div>
      <div style="padding:12px 16px">A conferência possui <b>2 item(ns) pendente(s)</b>. Conclua a conferência antes de faturar.
        <table class="mk-table" style="margin:10px 0 0;width:100%"><tr><th>Produto</th><th class="num">Pedido</th><th class="num">Conferido</th><th>Situação</th></tr>
          <tr><td>3310 - LUVA NITRÍLICA M</td><td class="num">40</td><td class="num">36</td><td><span class="mk-badge amber">Divergente</span></td></tr>
          <tr><td>3322 - ÁLCOOL 70% 1L</td><td class="num">24</td><td class="num">0</td><td><span class="mk-badge red">Não conferido</span></td></tr>
          <tr><td>3340 - PAPEL TOALHA FARDO</td><td class="num">10</td><td class="num">10</td><td><span class="mk-badge green">OK</span></td></tr></table></div>
      <div style="padding:10px 16px;text-align:center;border-top:1px solid #eee"><span class="mk-btn gray" style="background:#f1f3f5;color:#333;border:1px solid #ccc">Ok</span></div>
    </div></div>`;

  M.school = () => `<div class="mock"><div class="mk-app">
    <div class="mk-side"><b style="padding:6px 10px;font-size:12px">EduDemo</b><span>Home</span><span>Alunos</span><span>Cursos</span><span class="on">Matrícula</span><span>Níveis</span><span>Salas</span></div>
    <div><div class="mk-tiles">
      <div class="mk-tile" style="background:#22a55a"><b>148</b>Alunos<br><small>Ativos matriculados</small></div>
      <div class="mk-tile" style="background:#f08a24"><b>12</b>Turmas<br><small>Ativas no período</small></div></div>
      <div class="mk-split" style="grid-template-columns:1fr 1fr">
        <div class="mk-chart"><h5>Alunos × Curso</h5><div class="mk-bars" style="height:90px">${[60, 42, 28, 18].map(h => `<div><i style="height:${h}px;background:#36a2eb"></i></div>`).join("")}</div><div class="mk-axis"><span>Inglês</span><span>Espanhol</span><span>Francês</span><span>Alemão</span></div></div>
        <div class="mk-chart"><h5>Alunos × Nível</h5><div class="mk-bars" style="height:90px">${[50, 64, 34].map(h => `<div><i style="height:${h}px;background:#36a2eb"></i></div>`).join("")}</div><div class="mk-axis"><span>Básico</span><span>Interm.</span><span>Avançado</span></div></div>
      </div></div></div></div>`;

  M.terminal = () => `<div style="background:#0d1117;color:#c9d1d9;font-family:var(--mono);font-size:12px;padding:16px;line-height:1.7">
    <div style="color:#6e7681">$ tree cliente-demo/</div>
    <div>cliente-demo/<br>├── src/br/com/consultoria/cliente/<br>│&nbsp;&nbsp; ├── <span style="color:#79c0ff">actionbutton/</span> &nbsp;<span style="color:#6e7681"># 15 classes</span><br>│&nbsp;&nbsp; ├── <span style="color:#79c0ff">listeners/</span> &nbsp;&nbsp;&nbsp;<span style="color:#6e7681"># 7 classes</span><br>│&nbsp;&nbsp; ├── <span style="color:#79c0ff">jobs/</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#6e7681"># 6 classes</span><br>│&nbsp;&nbsp; └── <span style="color:#79c0ff">helpers/</span><br>├── <span style="color:#79c0ff">sql/</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#6e7681"># procedures e diagnósticos</span><br>├── <span style="color:#79c0ff">dashboards/</span> &nbsp;&nbsp;&nbsp;&nbsp;<span style="color:#6e7681"># HTML5 + README</span><br>├── <span style="color:#79c0ff">ireport/</span><br>└── <span style="color:#79c0ff">docs/</span></div>
    <div style="color:#6e7681;margin-top:8px">$ java -jar build-modulo.jar --modulo financeiro</div>
    <div><span style="color:#3fb950">✔</span> 12 classes compiladas<br><span style="color:#3fb950">✔</span> financeiro-1.8.0.jar gerado (48 KB)<br><span style="color:#3fb950">✔</span> pronto para publicar no módulo Java do ERP</div>
  </div>`;

  window.MOCKUPS = M;
  window.MOCKUP_CAPTIONS = {
    inventory: { pt: "Contagem com confronto cópia × contagem final", en: "Count screen comparing snapshot × final count" },
    adjust: { pt: "Geração do ajuste de estoque com travas", en: "Stock adjustment generation with safeguards" },
    stockDash: { pt: "Painel de gestão de estoque e curva ABC", en: "Stock management dashboard and ABC curve" },
    email: { pt: "E-mail automático gerado pelo job", en: "Automatic e-mail sent by the job" },
    reinf: { pt: "Conferência folha × título × REINF (CPFs mascarados)", en: "Payroll × payable × Reinf reconciliation (masked IDs)" },
    quote: { pt: "Orçamento de venda em iReport", en: "Sales quote in iReport" },
    production: { pt: "Ordem de produção com código de barras", en: "Production order with barcode" },
    replenish: { pt: "Reposição de embalagens com memória de cálculo", en: "Packaging replenishment with calculation breakdown" },
    assets: { pt: "Auditoria fotográfica do imobilizado", en: "Photographic fixed-asset audit" },
    sales: { pt: "Add-on de venda: consulta, carrinho e ações", en: "Sales add-on: search, cart and actions" },
    checking: { pt: "Bloqueio de faturamento por conferência pendente", en: "Billing blocked by pending checks" },
    school: { pt: "Painel do sistema escolar em Angular", en: "Angular school system dashboard" },
    terminal: { pt: "Padrão de repositório e build por módulo", en: "Repository layout and per-module build" }
  };
})();
