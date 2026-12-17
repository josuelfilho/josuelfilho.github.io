// Conteúdo do portfólio. Para incluir um projeto, acrescente um objeto em PROJECTS.
// Todos os clientes são anonimizados e os dados das telas (mockups.js) são fictícios.

const ICONS = {
  action: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="10" rx="3"/><path d="M10 12h4M12 10v4"/></svg>',
  listener: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  job: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  rules: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  plsql: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  addon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 3H5a2 2 0 0 0-2 2v5h3a2 2 0 1 1 0 4H3v5a2 2 0 0 0 2 2h5v-3a2 2 0 1 1 4 0v3h5a2 2 0 0 0 2-2v-5h-3a2 2 0 1 1 0-4h3V5a2 2 0 0 0-2-2h-5v3a2 2 0 1 1-4 0z"/></svg>',
  import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  config: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
};

window.CAPABILITIES = [
  { id: "action", pt: ["Botões de ação", "Rotinas disparadas pelo usuário na tela: refazer financeiro, gerar remessas, recalcular, copiar e corrigir registros em lote."],
    en: ["Action buttons", "User-triggered routines on ERP screens: rebuild financials, generate remittance files, recalculate, copy and fix records in bulk."] },
  { id: "listener", pt: ["Eventos (listeners)", "Regras automáticas ao incluir, alterar ou excluir registros: validações, preenchimentos e integrações em tempo real."],
    en: ["Event listeners", "Automatic rules on insert, update or delete: validations, auto-fill and real-time integrations."] },
  { id: "job", pt: ["Jobs agendados", "Processos em segundo plano: geração de financeiro, correções automáticas, cópias de estoque e envio de e-mails."],
    en: ["Scheduled jobs", "Background processes: financial generation, automatic fixes, stock snapshots and e-mail delivery."] },
  { id: "rules", pt: ["Regras de negócio", "Travas e validações de faturamento, conferência, crédito e cadastro alinhadas ao processo do cliente."],
    en: ["Business rules", "Billing, checking, credit and master-data validations aligned with each client's process."] },
  { id: "plsql", pt: ["PL/SQL e SQL", "Procedures, triggers, views e consultas de diagnóstico em Oracle e SQL Server; correções e replicação de dados."],
    en: ["PL/SQL & SQL", "Procedures, triggers, views and diagnostic queries on Oracle and SQL Server; data fixes and replication."] },
  { id: "report", pt: ["Relatórios iReport", "Relatórios Jasper com sub-relatórios, código de barras e layout de documento: orçamentos, OPs, balancetes."],
    en: ["iReport reports", "Jasper reports with subreports, barcodes and document layouts: quotes, production orders, trial balances."] },
  { id: "dashboard", pt: ["Dashboards HTML5", "Painéis gerenciais com indicadores, gráficos, filtros, exportação para Excel e ajuda na própria tela."],
    en: ["HTML5 dashboards", "Management dashboards with KPIs, charts, filters, Excel export and in-screen help."] },
  { id: "addon", pt: ["Extensões / Add-ons", "Telas e módulos sob medida que estendem o ERP com fluxos completos de operação."],
    en: ["Extensions / Add-ons", "Custom screens and modules that extend the ERP with complete operational flows."] },
  { id: "import", pt: ["Importações", "Carga de planilhas XLSX com validação linha a linha e relatório de inconsistências."],
    en: ["Data imports", "XLSX spreadsheet loads with row-level validation and inconsistency reports."] },
  { id: "api", pt: ["APIs e integrações", "Consumo e exposição de APIs REST, serviços do ERP, e-mail SMTP e integração com sistemas externos."],
    en: ["APIs & integrations", "Consuming and exposing REST APIs, ERP services, SMTP e-mail and external system integration."] },
  { id: "config", pt: ["Configuração e implantação", "Parametrização de módulos, TOPs, naturezas, impostos, permissões e apoio na entrada em produção."],
    en: ["Setup & go-live", "Module parameters, transaction types, tax setup, permissions and go-live support."] }
].map(c => ({ ...c, icon: ICONS[c.id] }));

window.STACK = [
  { name: "ERP Sankhya", level: "exp", w: 96,
    pt: "Customização completa da plataforma: SDK Java, eventos, ações agendadas, dicionário de dados, telas e dashboards.",
    en: "Full platform customization: Java SDK, events, scheduled actions, data dictionary, screens and dashboards.",
    chips: ["SDK Java", "Dashboards", "Dicionário de dados", "Fiscal", "RH / Folha", "Estoque"] },
  { name: "Java", level: "adv", w: 90,
    pt: "Regras de negócio no servidor, jobs, geração de arquivos (Excel, PDF, remessas) e bibliotecas reutilizáveis.",
    en: "Server-side business logic, jobs, file generation (Excel, PDF, remittances) and reusable libraries.",
    chips: ["Java 1.7 · 1.8 · 11 · 17", "Spring Boot", "JBoss / WildFly", "Apache POI", "JasperReports"] },
  { name: "PL/SQL · SQL", level: "adv", w: 90,
    pt: "Procedures, triggers, views e consultas analíticas pesadas, com foco em desempenho e consistência dos dados.",
    en: "Procedures, triggers, views and heavy analytical queries, focused on performance and data consistency.",
    chips: ["Oracle", "SQL Server", "PostgreSQL", "Firebird", "DBeaver / SQL Developer"] },
  { name: "JavaScript", level: "adv", w: 86,
    pt: "Dashboards HTML5 dentro do ERP: gráficos, tabelas dinâmicas, filtros e exportação, sem dependências pesadas.",
    en: "HTML5 dashboards inside the ERP: charts, dynamic tables, filters and exports with no heavy dependencies.",
    chips: ["ES2020+", "HTML5", "CSS3", "Charts", "SheetJS"] },
  { name: "AngularJS · Angular", level: "adv", w: 80,
    pt: "Extensões e add-ons do ERP em AngularJS com back-end Java e SQL Oracle, e aplicações web consumindo APIs REST.",
    en: "ERP extensions and add-ons in AngularJS with Java and Oracle SQL back ends, and web apps consuming REST APIs.",
    chips: ["AngularJS", "TypeScript", "HTML / CSS", "Bootstrap"] },
  { name: "APIs & Integrações", level: "adv", w: 84,
    pt: "Integrações por API e por arquivos (.txt, .xls/.xlsx, .xml): transportadoras, operadoras de cartão, e-commerce, financeiro e produção.",
    en: "API and file-based integrations (.txt, .xls/.xlsx, .xml): carriers, card processors, e-commerce, finance and production.",
    chips: ["REST", "JSON / XML", "Postman / Insomnia", "VTEX", "Tray", "Blip"] }
];

// Ferramentas e plataformas citadas no currículo.
window.TOOLS = ["Eclipse IDE", "DBeaver", "SQL Developer", "Postman", "Insomnia", "iReport / Jasper", "JBoss / WildFly",
  "Spring Boot", "Git / GitHub", "ERP Sankhya", "EccoSys", "SIGE", "VTEX", "Tray Commerce", "Blip Chat"];

window.EXPERIENCE = [
  { company: "Hability", from: "02/2025", to: null,
    pt: { role: "Desenvolvedor ERP", desc: "Atendimento e levantamento de processos com o cliente (financeiro, fiscal, comercial, produção) para implantar as melhores práticas. Configuração do sistema conforme o fluxo definido, dashboards e relatórios em SQL/Java, personalizações e integrações em PL/SQL e Java." },
    en: { role: "ERP Developer", desc: "Client discovery across finance, tax, sales and production to implement best practices. System setup according to the agreed flow, SQL/Java dashboards and reports, and PL/SQL and Java customizations and integrations." },
    tags: ["Java", "Spring Boot", "Oracle", "SQL Server", "API REST", "iReport"] },
  { company: "One System Group", from: "01/2024", to: "02/2025",
    pt: { role: "Squad Leader", desc: "Facilitador e líder técnico da equipe, garantindo alinhamento com objetivos e prazos." },
    en: { role: "Squad Leader", desc: "Team facilitator and technical lead, keeping the squad aligned with goals and deadlines." },
    tags: [{ pt: "Liderança técnica", en: "Technical leadership" }, { pt: "Gestão de prazos", en: "Delivery management" }] },
  { company: "One System Group", from: "09/2022", to: "01/2024",
    pt: { role: "Analista Desenvolvedor", desc: "Projeto e desenvolvimento de personalizações e integrações: dashboards, relatórios iReport, botões de ação, eventos, jobs, telas e extensões para distribuidoras, hospitais, escola, atacado e varejo." },
    en: { role: "Developer Analyst", desc: "Designed and built customizations and integrations: dashboards, iReport reports, action buttons, listeners, jobs, screens and extensions for distributors, hospitals, a school, wholesale and retail." },
    tags: ["AngularJS", "Java", "Oracle", "PostgreSQL", "Firebird", "JBoss / WildFly"] },
  { company: "Vonixx", from: "02/2022", to: "09/2022",
    pt: { role: "Analista de Desenvolvimento de Sistemas", desc: "Integrações entre sistemas, dashboards, relatórios, personalizações e extensões do ERP interno para e-commerce, comercial, financeiro, estoque, expedição, comex e gerencial." },
    en: { role: "Systems Development Analyst", desc: "System integrations, dashboards, reports, customizations and extensions of the in-house ERP for e-commerce, sales, finance, inventory, shipping, foreign trade and management." },
    tags: ["ERP Sankhya", "AngularJS", "Java", "SQL Server", "Tray Commerce"] },
  { company: "Gladius Equipment", from: "09/2020", to: "02/2022",
    pt: { role: "Analista de TI", desc: "Líder dos setores de TI e fiscal. Implantação e migração de ERP e de plataforma de atendimento (chatbot), dashboards de BI, extensões em Java e integrações com transportadoras e operadoras de cartão." },
    en: { role: "IT Analyst", desc: "Led the IT and tax areas. ERP and chatbot platform implementation and migration, BI dashboards, Java extensions and integrations with carriers and card processors." },
    tags: ["Java", "Oracle", "VTEX", "Blip", "Sankhya · EccoSys · SIGE"] },
  { company: "Gladius Equipment", from: "07/2018", to: "08/2020",
    pt: { role: "Assistente de TI", desc: "Suporte a todos os setores das empresas do grupo, gestão de sistemas e da plataforma de e-commerce, implantações e treinamentos." },
    en: { role: "IT Assistant", desc: "Support for every department across group companies, systems and e-commerce platform management, implementations and training." },
    tags: [{ pt: "Suporte", en: "Support" }, "E-commerce", { pt: "Treinamentos", en: "Training" }] }
];

window.EDUCATION = [
  { school: "Estácio", years: "2014 – 2018",
    pt: "Bacharelado em Sistemas de Informação", en: "B.Sc. in Information Systems" },
  { school: "Universidade Estadual do Ceará (UECE)", years: "2011",
    pt: "Técnico em Manutenção e Suporte em Informática", en: "Technical course in IT Maintenance and Support" }
];

window.CERTS = [
  { pt: "Sankhya BackOffice (Sankhya Om)", en: "Sankhya BackOffice (Sankhya Om)" },
  { pt: "Desenvolvedor Sankhya", en: "Sankhya Developer" },
  { pt: "Chatbot BLiP", en: "BLiP Chatbot" }
];

window.LANGS = [
  { pt: ["Português", "Nativo"], en: ["Portuguese", "Native"] },
  { pt: ["Inglês", "Intermediário"], en: ["English", "Limited working proficiency"] }
];

window.HIGHLIGHTS = {
  pt: ["Extensões / add-ons em Java, AngularJS e SQL Oracle", "Migração e implantação do ERP Sankhya",
       "Automações que agilizam rotinas internas no ecossistema Sankhya", "Dashboards e relatórios para tomada de decisão",
       "Integrações por API e arquivos (.txt, .xls/.xlsx, .xml): gerenciais, logísticas, financeiras, comerciais e de produção"],
  en: ["Extensions / add-ons in Java, AngularJS and Oracle SQL", "Sankhya ERP migration and implementation",
       "Automations that speed up internal routines in the Sankhya ecosystem", "Dashboards and reports for decision-making",
       "API and file integrations (.txt, .xls/.xlsx, .xml): management, logistics, finance, sales and production"]
};

window.PROJECTS = [
  {
    id: "inventory", segment: { pt: "Indústria de tintas", en: "Paint manufacturer" },
    caps: ["dashboard", "action", "plsql", "rules"], mockups: ["inventory", "adjust", "stockDash"],
    tech: ["JavaScript", "HTML5", "SQL", "Java", "Sankhya"],
    pt: {
      title: "Inventário com múltiplas contagens e ajuste automático",
      summary: "Tela de inventário com cópia do estoque, até 3 contagens, confronto de divergências e geração das notas de ajuste em um clique, mais um painel gerencial de estoque.",
      challenge: "O inventário era feito em planilhas, sem histórico das contagens. Os ajustes eram digitados à mão e as divergências só apareciam no fechamento.",
      solution: "Fluxo guiado dentro do ERP: a cópia do estoque congela a posição, cada contagem fica registrada e a tela confronta qualquer contagem com a cópia. O ajuste gera notas de entrada (sobras) e saída (faltas) pelos modelos de nota da empresa.",
      delivered: [
        "<b>Dashboard de contagem</b> com 1ª, 2ª e 3ª contagem, filtros de divergência e itens não contados",
        "<b>Botão Gerar ajuste</b> com escolha do preço unitário (custo médio, último custo) e trava contra ajuste duplicado",
        "<b>Impressão de fichas</b> e exportação para Excel",
        "<b>Painel de Gestão de Estoque</b>: valor em estoque, acuracidade, evolução de sobras e faltas e curva ABC",
        "Consultas SQL otimizadas para cópias com mais de 15 mil linhas"
      ],
      impact: [["−70%", "tempo de fechamento do inventário"], ["100%", "contagens rastreáveis"], ["ABC", "foco nos itens de maior valor"]]
    },
    en: {
      title: "Multi-count stock inventory with automatic adjustment",
      summary: "Inventory screen with stock snapshot, up to 3 counts, discrepancy comparison and one-click adjustment invoices, plus a stock management dashboard.",
      challenge: "Inventory was managed in spreadsheets with no count history. Adjustments were typed manually and discrepancies only surfaced at closing.",
      solution: "A guided flow inside the ERP: the snapshot freezes the stock position, every count is recorded and the screen compares any count against the snapshot. The adjustment creates inbound (surplus) and outbound (shortage) invoices using the company's templates.",
      delivered: [
        "<b>Counting dashboard</b> with 1st, 2nd and 3rd counts, discrepancy and not-counted filters",
        "<b>Generate adjustment button</b> with unit price choice (average or last cost) and a duplicate-adjustment lock",
        "<b>Count sheet printing</b> and Excel export",
        "<b>Stock Management dashboard</b>: inventory value, accuracy, surplus vs shortage trend and ABC curve",
        "Optimized SQL for snapshots with over 15k rows"
      ],
      impact: [["−70%", "inventory closing time"], ["100%", "traceable counts"], ["ABC", "focus on high-value items"]]
    }
  },
  {
    id: "dailycount", segment: { pt: "Agronegócio", en: "Agribusiness" },
    caps: ["job", "api", "plsql", "dashboard"], mockups: ["email"],
    tech: ["Java", "SMTP", "Apache POI", "SQL", "Sankhya"],
    pt: {
      title: "Inventário diário às cegas por e-mail",
      summary: "Job que copia o estoque toda noite, separa os produtos movimentados por fazenda e envia a lista de contagem em Excel para cada unidade.",
      challenge: "Com várias fazendas e almoxarifados, inventários completos eram raros e as diferenças se acumulavam ao longo do ano.",
      solution: "Contagem cíclica diária só do que movimentou: o job gera a cópia, monta um Excel por empresa sem mostrar o saldo (contagem às cegas) e envia o e-mail. Ao abrir o ERP, o usuário vê um aviso com o resumo do dia.",
      delivered: [
        "<b>Job agendado</b> de cópia de estoque e seleção dos itens movimentados no dia anterior",
        "<b>Geração de Excel</b> por empresa e <b>envio por SMTP</b> com layout HTML",
        "<b>Aviso no ERP</b> com o resumo do que contar em cada unidade",
        "Integração com o dashboard de contagem para lançamento das quantidades",
        "Trava de movimentação dos itens copiados até a contagem"
      ],
      impact: [["Diário", "inventário cíclico automático"], ["0", "planilhas manuais"], ["3+", "unidades atendidas"]]
    },
    en: {
      title: "Daily blind stock count by e-mail",
      summary: "A job that snapshots stock every night, picks the products that moved per farm and e-mails each site an Excel count sheet.",
      challenge: "With several farms and warehouses, full inventories were rare and discrepancies piled up during the year.",
      solution: "Daily cycle counting of moved items only: the job creates the snapshot, builds one Excel file per company without showing balances (blind count) and sends the e-mail. When users open the ERP they see a notice summarizing the day.",
      delivered: [
        "<b>Scheduled job</b> for stock snapshot and selection of items moved the previous day",
        "<b>Excel generation</b> per company and <b>SMTP delivery</b> with an HTML layout",
        "<b>In-ERP notice</b> summarizing what each site must count",
        "Integration with the counting dashboard to enter quantities",
        "Movement lock on snapshotted items until they are counted"
      ],
      impact: [["Daily", "automatic cycle count"], ["0", "manual spreadsheets"], ["3+", "sites covered"]]
    }
  },
  {
    id: "reinf", segment: { pt: "Holding de investimentos", en: "Investment holding" },
    caps: ["action", "listener", "job", "plsql", "dashboard", "report", "import"], mockups: ["reinf"],
    tech: ["Java", "PL/SQL", "JavaScript", "iReport", "Sankhya"],
    pt: {
      title: "Folha de dividendos, plano de saúde e conferência da EFD-Reinf",
      summary: "Conjunto de rotinas de RH, financeiro e fiscal para centenas de sócios em várias empresas do grupo, com conferência anual da Reinf.",
      challenge: "Distribuição de lucros, pró-labore e plano de saúde geravam lançamentos manuais e divergências entre folha, financeiro e o evento R-4010 da Reinf.",
      solution: "Automação do ciclo completo: eventos mantêm cadastros coerentes entre empresas, jobs geram e corrigem o financeiro, botões de ação tratam exceções e dashboards conferem folha × título × Reinf pelo mesmo caminho que o ERP usa para gerar o evento.",
      delivered: [
        "<b>15 botões de ação</b>: movimentação de sócios, refazer financeiro, remessa de NFS-e, balancete multiempresa",
        "<b>7 eventos</b> de cadastro, folha e financeiro e <b>6 jobs</b> de folha, plano de saúde e NFS-e",
        "<b>Procedures PL/SQL</b> de replicação de funcionários entre empresas e consultas de diagnóstico da Reinf",
        "<b>5 dashboards</b>: conferência da Reinf, contas a pagar e a receber, folha por período e folha de dividendos",
        "<b>Balancete em iReport</b> com sub-relatórios e <b>importação XLSX</b> de parceiros e quadro societário"
      ],
      impact: [["800+", "beneficiários conferidos por ano"], ["12", "competências em uma só tela"], ["−90%", "ajustes manuais"]]
    },
    en: {
      title: "Dividend payroll, health plan and EFD-Reinf reconciliation",
      summary: "HR, finance and tax routines for hundreds of partners across group companies, with a yearly Reinf (Brazilian withholding report) reconciliation.",
      challenge: "Profit distribution, partner pay and health plans required manual entries and caused mismatches between payroll, finance and the R-4010 Reinf event.",
      solution: "End-to-end automation: listeners keep records consistent across companies, jobs create and fix financial entries, action buttons handle exceptions and dashboards reconcile payroll × payable × Reinf following the same path the ERP uses to build the event.",
      delivered: [
        "<b>15 action buttons</b>: partner movements, rebuild financials, NFS-e remittance, multi-company trial balance",
        "<b>7 listeners</b> on master data, payroll and finance, and <b>6 jobs</b> for payroll, health plan and NFS-e",
        "<b>PL/SQL procedures</b> replicating employees across companies and Reinf diagnostic queries",
        "<b>5 dashboards</b>: Reinf reconciliation, payables and receivables, payroll by period and dividend payroll",
        "<b>iReport trial balance</b> with subreports and <b>XLSX import</b> of partners and shareholders"
      ],
      impact: [["800+", "beneficiaries reconciled yearly"], ["12", "periods on a single screen"], ["−90%", "manual adjustments"]]
    }
  },
  {
    id: "chemicals", segment: { pt: "Indústria química", en: "Chemical manufacturer" },
    caps: ["report", "dashboard", "plsql"], mockups: ["quote", "production", "replenish"],
    tech: ["iReport", "JasperReports", "JavaScript", "SQL", "Sankhya"],
    pt: {
      title: "Documentos comerciais, ordem de produção e reposição de embalagens",
      summary: "Orçamento de venda e ordem de produção com identidade visual do cliente, mais um painel que calcula quando e quanto comprar de cada embalagem.",
      challenge: "Os documentos padrão não mostravam impostos por item nem a composição da produção, e a compra de embalagens era feita no olho, com faltas na linha.",
      solution: "Relatórios em iReport com impostos detalhados, sub-relatórios de etapas, matérias-primas e tarifas, e código de barras da OP. Um dashboard calcula consumo médio, ponto de pedido e cobertura com a memória de cálculo visível.",
      delivered: [
        "<b>Orçamento de venda</b> com IPI, ICMS e ST por item e totais",
        "<b>Ordem de produção</b> com código de barras, etapas, composição prevista × real e tarifas",
        "<b>Painel de reposição</b>: giro de 30/60 dias, consumo por origem, lead time e compra sugerida",
        "Memória de cálculo transparente e exportação para Excel"
      ],
      impact: [["0", "paradas por falta de embalagem"], ["1 clique", "para emitir a OP"], ["100%", "impostos visíveis no orçamento"]]
    },
    en: {
      title: "Sales documents, production orders and packaging replenishment",
      summary: "Sales quote and production order with the client's branding, plus a dashboard that calculates when and how much packaging to buy.",
      challenge: "Standard documents showed neither per-item taxes nor production composition, and packaging was purchased by gut feeling, causing line stoppages.",
      solution: "iReport documents with detailed taxes, subreports for stages, raw materials and overhead rates, and a barcode on the order. A dashboard computes average consumption, reorder point and coverage with the calculation shown on screen.",
      delivered: [
        "<b>Sales quote</b> with per-item IPI, ICMS and ST taxes and totals",
        "<b>Production order</b> with barcode, stages, planned × actual composition and rates",
        "<b>Replenishment dashboard</b>: 30/60-day turnover, consumption by source, lead time and suggested purchase",
        "Transparent calculation breakdown and Excel export"
      ],
      impact: [["0", "stoppages for lack of packaging"], ["1 click", "to issue a production order"], ["100%", "taxes visible on quotes"]]
    }
  },
  {
    id: "assets", segment: { pt: "Grupo industrial", en: "Industrial group" },
    caps: ["dashboard", "addon"], mockups: ["assets"],
    tech: ["JavaScript", "HTML5", "SQL", "Sankhya"],
    pt: {
      title: "Auditoria fotográfica do imobilizado",
      summary: "Painel que cruza a posição contábil do ativo imobilizado com fotos de cada bem, acompanhando a cobertura da auditoria.",
      challenge: "A auditoria anual exigia comprovar a existência física de centenas de bens, com controle em planilhas e fotos soltas em pastas.",
      solution: "Dashboard com indicadores de valor de aquisição, depreciação e saldo contábil, e uma grade de bens com status de foto, filtros por empresa, categoria e situação.",
      delivered: [
        "<b>Indicadores</b> de total de bens, cobertura fotográfica, depreciação acumulada e saldo",
        "<b>Grade e lista</b> de bens com busca por código, patrimônio, marca ou departamento",
        "Filtro de pendentes e <b>exportação</b> para os auditores"
      ],
      impact: [["900+", "bens no escopo"], ["1", "tela para toda a auditoria"], ["Tempo real", "acompanhamento da cobertura"]]
    },
    en: {
      title: "Photographic fixed-asset audit",
      summary: "Dashboard that matches the fixed-asset ledger with photos of each item, tracking audit coverage.",
      challenge: "The yearly audit required proving the physical existence of hundreds of assets, tracked in spreadsheets with photos scattered in folders.",
      solution: "Dashboard with acquisition value, depreciation and book value KPIs, plus an asset grid with photo status and filters by company, category and status.",
      delivered: [
        "<b>KPIs</b> for total assets, photo coverage, accumulated depreciation and book value",
        "<b>Grid and list</b> views with search by code, tag, brand or department",
        "Pending-only filter and <b>export</b> for auditors"
      ],
      impact: [["900+", "assets in scope"], ["1", "screen for the whole audit"], ["Real time", "coverage tracking"]]
    }
  },
  {
    id: "sales", segment: { pt: "Distribuidora", en: "Distributor" },
    caps: ["addon", "rules", "listener"], mockups: ["sales"],
    tech: ["Java", "JavaScript", "SQL", "Sankhya"],
    pt: {
      title: "Add-on de venda balcão",
      summary: "Tela única de venda com consulta de produtos, carrinho, estoque por local, preços e ações financeiras e fiscais.",
      challenge: "O vendedor navegava por várias telas para consultar preço e estoque, montar o pedido e emitir boleto e nota.",
      solution: "Extensão que reúne consulta, carrinho e ações em uma tela, com alerta de crédito do cliente, destaque de promoções e menu de ações (pré-visualizar boleto, recalcular impostos, rentabilidade da venda, gerar XML).",
      delivered: [
        "<b>Consulta de produtos</b> com preço, promoção, estoque e detalhes por local",
        "<b>Carrinho</b> com descontos, impostos e referência do produto",
        "<b>Validação de limite de crédito</b> e títulos em atraso em tempo real",
        "<b>Menu de ações</b>: boleto, expedição, refazer financeiro, distribuir desconto, NF-e"
      ],
      impact: [["1", "tela para todo o atendimento"], ["−50%", "tempo por pedido"], ["Crédito", "validado antes do faturamento"]]
    },
    en: {
      title: "Counter sales add-on",
      summary: "Single sales screen with product search, cart, stock by location, pricing and finance/tax actions.",
      challenge: "Sales reps jumped between several screens to check price and stock, build the order and issue invoices and bank slips.",
      solution: "An extension that brings search, cart and actions into one screen, with customer credit alerts, promotion highlights and an action menu (bank slip preview, tax recalculation, sale profitability, XML generation).",
      delivered: [
        "<b>Product search</b> with price, promotion, stock and per-location details",
        "<b>Cart</b> with discounts, taxes and product reference",
        "<b>Real-time credit limit</b> and overdue checks",
        "<b>Action menu</b>: bank slip, shipping, rebuild financials, distribute discount, e-invoice"
      ],
      impact: [["1", "screen for the whole sale"], ["−50%", "time per order"], ["Credit", "checked before billing"]]
    }
  },
  {
    id: "checking", segment: { pt: "Atacado e logística", en: "Wholesale & logistics" },
    caps: ["listener", "rules", "plsql"], mockups: ["checking"],
    tech: ["Java", "SQL", "Sankhya"],
    pt: {
      title: "Regras de conferência e faturamento",
      summary: "Eventos que validam a conferência de cabeçalho e itens antes de liberar o faturamento da nota.",
      challenge: "Notas eram faturadas com itens não conferidos ou quantidades divergentes, gerando devoluções e retrabalho.",
      solution: "Eventos nas tabelas de conferência e de nota que bloqueiam a confirmação quando há itens pendentes ou divergentes, com mensagens claras para o usuário.",
      delivered: [
        "<b>Evento no cabeçalho</b> da conferência: status, conferente e datas",
        "<b>Evento nos itens</b>: quantidade conferida × pedida, lote e controle",
        "<b>Bloqueio de confirmação</b> com mensagem detalhando o que falta"
      ],
      impact: [["−80%", "devoluções por erro de separação"], ["100%", "notas conferidas antes de faturar"]]
    },
    en: {
      title: "Checking and billing rules",
      summary: "Event listeners validating header and item checking before an invoice can be billed.",
      challenge: "Invoices were billed with unchecked items or wrong quantities, causing returns and rework.",
      solution: "Listeners on checking and invoice tables block confirmation when items are pending or mismatched, with clear messages for the user.",
      delivered: [
        "<b>Header listener</b>: status, checker and dates",
        "<b>Item listener</b>: checked × ordered quantity, batch and lot control",
        "<b>Confirmation lock</b> with a message detailing what is missing"
      ],
      impact: [["−80%", "returns from picking errors"], ["100%", "invoices checked before billing"]]
    }
  },
  {
    id: "school", segment: { pt: "Educação", en: "Education" },
    caps: ["api", "addon"], mockups: ["school"],
    tech: ["Angular", "TypeScript", "Java", "REST API", "SQL"],
    pt: {
      title: "Sistema de gestão escolar",
      summary: "Aplicação web em Angular com API Java para cadastro de alunos, cursos, turmas e matrículas, com painel de indicadores.",
      challenge: "Uma escola de idiomas controlava matrículas e turmas em planilhas, sem visão de alunos ativos por curso e idioma.",
      solution: "SPA em Angular consumindo uma API REST em Java: cadastros, matrícula com validação de vagas e painel com alunos ativos, turmas no período e gráficos por curso e idioma.",
      delivered: [
        "<b>Front-end Angular</b> com rotas, serviços e componentes reutilizáveis",
        "<b>API REST em Java</b> com validação e persistência em SQL",
        "<b>Painel</b> de alunos ativos, turmas e gráficos por curso e idioma"
      ],
      impact: [["SPA", "rápida e responsiva"], ["REST", "API desacoplada"]]
    },
    en: {
      title: "School management system",
      summary: "Angular web app with a Java API for students, courses, classes and enrollments, plus a KPI dashboard.",
      challenge: "A language school tracked enrollments and classes in spreadsheets, with no view of active students per course and language.",
      solution: "An Angular SPA consuming a Java REST API: master data, enrollment with seat validation and a dashboard with active students, classes in the period and charts by course and language.",
      delivered: [
        "<b>Angular front end</b> with routing, services and reusable components",
        "<b>Java REST API</b> with validation and SQL persistence",
        "<b>Dashboard</b> of active students, classes and charts by course and language"
      ],
      impact: [["SPA", "fast and responsive"], ["REST", "decoupled API"]]
    }
  },
  {
    id: "devtools", segment: { pt: "Projetos internos", en: "Internal tooling" },
    caps: ["config", "api"], mockups: ["terminal"],
    tech: ["Java", "Git", "Maven", "Sankhya"],
    pt: {
      title: "Bibliotecas Java e ferramentas de entrega",
      summary: "Bibliotecas compartilhadas entre clientes e utilitários que padronizam o build e a publicação das customizações.",
      challenge: "Cada cliente repetia o mesmo código de acesso a dados, geração de arquivos e tratamento de erros, e o deploy dos módulos era manual.",
      solution: "Bibliotecas comuns (helpers de banco, Excel, PDF, e-mail) versionadas no GitHub e um utilitário que gera o pacote de cada módulo Java para publicação no ERP.",
      delivered: [
        "<b>Helpers reutilizáveis</b>: consultas, Excel, mesclagem de PDF, e-mail",
        "<b>Utilitário de build</b> que empacota o .jar por módulo",
        "<b>Repositório por cliente</b> com padrão de pastas: actionbutton, listeners, jobs, sql, dashboards, docs"
      ],
      impact: [["12+", "repositórios padronizados"], ["Minutos", "para publicar um módulo"]]
    },
    en: {
      title: "Java libraries and delivery tooling",
      summary: "Libraries shared across clients and utilities that standardize building and publishing customizations.",
      challenge: "Every client repeated the same data-access, file-generation and error-handling code, and module deployment was manual.",
      solution: "Common libraries (database, Excel, PDF and e-mail helpers) versioned on GitHub and a utility that builds each Java module package for ERP publishing.",
      delivered: [
        "<b>Reusable helpers</b>: queries, Excel, PDF merging, e-mail",
        "<b>Build utility</b> packaging a .jar per module",
        "<b>One repository per client</b> with a standard layout: actionbutton, listeners, jobs, sql, dashboards, docs"
      ],
      impact: [["12+", "standardized repositories"], ["Minutes", "to publish a module"]]
    }
  }
];

// Trechos genéricos (não são cópias do código dos clientes).
window.CODE_SAMPLES = [
  { id: "action", label: { pt: "Botão de ação · Java", en: "Action button · Java" },
    desc: { pt: "Rotina disparada pelo usuário sobre os registros selecionados, com parâmetro e mensagem de retorno.",
            en: "User-triggered routine over the selected records, with a parameter and a return message." },
    code:
`<span class="tok-k">public class</span> <span class="tok-t">RecalcularFinanceiro</span> <span class="tok-k">implements</span> <span class="tok-t">AcaoRotinaJava</span> {

  <span class="tok-k">@Override</span>
  <span class="tok-k">public void</span> doAction(<span class="tok-t">ContextoAcao</span> ctx) <span class="tok-k">throws</span> <span class="tok-t">Exception</span> {
    <span class="tok-t">String</span> forma = (<span class="tok-t">String</span>) ctx.getParam(<span class="tok-s">"FORMA_PRECO"</span>);
    <span class="tok-k">int</span> ok = <span class="tok-n">0</span>;

    <span class="tok-k">for</span> (<span class="tok-t">Registro</span> linha : ctx.getLinhas()) {
      <span class="tok-t">BigDecimal</span> nunota = (<span class="tok-t">BigDecimal</span>) linha.getCampo(<span class="tok-s">"NUNOTA"</span>);
      <span class="tok-k">if</span> (FinanceiroHelper.jaBaixado(nunota)) {
        ctx.mostraErro(<span class="tok-s">"Nota "</span> + nunota + <span class="tok-s">" possui título baixado."</span>);
      }
      FinanceiroHelper.refazer(nunota, forma);   <span class="tok-c">// regra isolada em helper testável</span>
      ok++;
    }
    ctx.setMensagemRetorno(ok + <span class="tok-s">" nota(s) recalculada(s) com sucesso."</span>);
  }
}` },
  { id: "listener", label: { pt: "Evento · Java", en: "Listener · Java" },
    desc: { pt: "Validação antes da alteração: bloqueia a confirmação se houver itens não conferidos.",
            en: "Before-update validation: blocks confirmation when items are still unchecked." },
    code:
`<span class="tok-k">public class</span> <span class="tok-t">ValidaConferenciaEvento</span> <span class="tok-k">implements</span> <span class="tok-t">EventoProgramavelJava</span> {

  <span class="tok-k">@Override</span>
  <span class="tok-k">public void</span> beforeUpdate(<span class="tok-t">PersistenceEvent</span> evt) <span class="tok-k">throws</span> <span class="tok-t">Exception</span> {
    <span class="tok-t">DynamicVO</span> nota = (<span class="tok-t">DynamicVO</span>) evt.getVo();
    <span class="tok-k">boolean</span> confirmando = evt.getModifingFields().isModifing(<span class="tok-s">"STATUSNOTA"</span>)
        &amp;&amp; <span class="tok-s">"L"</span>.equals(nota.asString(<span class="tok-s">"STATUSNOTA"</span>));
    <span class="tok-k">if</span> (!confirmando) <span class="tok-k">return</span>;

    <span class="tok-k">int</span> pendentes = ConferenciaHelper.itensPendentes(nota.asBigDecimal(<span class="tok-s">"NUNOTA"</span>));
    <span class="tok-k">if</span> (pendentes > <span class="tok-n">0</span>) {
      <span class="tok-k">throw new</span> <span class="tok-t">Exception</span>(pendentes + <span class="tok-s">" item(ns) sem conferência. Conclua antes de faturar."</span>);
    }
  }
  <span class="tok-c">// demais métodos da interface sem regra</span>
}` },
  { id: "job", label: { pt: "Job agendado · Java", en: "Scheduled job · Java" },
    desc: { pt: "Ação agendada que gera a lista de contagem do dia e envia por e-mail para cada unidade.",
            en: "Scheduled action that builds the daily count list and e-mails it to each site." },
    code:
`<span class="tok-k">public class</span> <span class="tok-t">InventarioDiarioJob</span> <span class="tok-k">implements</span> <span class="tok-t">ScheduledAction</span> {

  <span class="tok-k">@Override</span>
  <span class="tok-k">public void</span> onTime(<span class="tok-t">ScheduledActionContext</span> ctx) {
    <span class="tok-t">LocalDate</span> ontem = <span class="tok-t">LocalDate</span>.now().minusDays(<span class="tok-n">1</span>);
    <span class="tok-k">for</span> (<span class="tok-t">Empresa</span> emp : EmpresaDAO.comInventarioDiario()) {
      <span class="tok-t">List</span>&lt;<span class="tok-t">ItemContagem</span>&gt; itens = EstoqueDAO.movimentadosEm(emp, ontem);
      <span class="tok-k">if</span> (itens.isEmpty()) <span class="tok-k">continue</span>;

      CopiaEstoque.gerar(emp, ontem);                       <span class="tok-c">// congela a posição</span>
      <span class="tok-k">byte</span>[] xlsx = ExcelHelper.listaCegas(itens);          <span class="tok-c">// sem saldo: contagem às cegas</span>
      MailHelper.enviar(emp.getEmailInventario(),
          <span class="tok-s">"Inventário diário - "</span> + emp.getNome(), Template.inventario(itens), xlsx);
      ctx.info(emp.getCodigo() + <span class="tok-s">": "</span> + itens.size() + <span class="tok-s">" item(ns) enviados"</span>);
    }
  }
}` },
  { id: "plsql", label: { pt: "Procedure · PL/SQL", en: "Procedure · PL/SQL" },
    desc: { pt: "Replicação de cadastro entre empresas do grupo com MERGE, mantendo uma referência comum.",
            en: "Master-data replication across group companies with MERGE, keeping a shared reference." },
    code:
`<span class="tok-k">CREATE OR REPLACE PROCEDURE</span> STP_REPLICA_COLABORADOR (
  P_CODEMP_ORIGEM  <span class="tok-k">IN NUMBER</span>,
  P_CODEMP_DESTINO <span class="tok-k">IN NUMBER</span>,
  P_REFERENCIA     <span class="tok-k">IN VARCHAR2</span>
) <span class="tok-k">IS</span>
<span class="tok-k">BEGIN</span>
  <span class="tok-k">MERGE INTO</span> AD_COLABORADOR D
  <span class="tok-k">USING</span> (
    <span class="tok-k">SELECT</span> C.CPF, C.NOME, C.DTADMISSAO, C.CODCARGO
      <span class="tok-k">FROM</span> AD_COLABORADOR C
     <span class="tok-k">WHERE</span> C.CODEMP = P_CODEMP_ORIGEM
       <span class="tok-k">AND</span> C.REFERENCIA = P_REFERENCIA
  ) O
  <span class="tok-k">ON</span> (D.CODEMP = P_CODEMP_DESTINO <span class="tok-k">AND</span> D.CPF = O.CPF)
  <span class="tok-k">WHEN MATCHED THEN UPDATE SET</span>
       D.NOME = O.NOME, D.CODCARGO = O.CODCARGO, D.DTALTER = <span class="tok-k">SYSDATE</span>
  <span class="tok-k">WHEN NOT MATCHED THEN INSERT</span> (CODEMP, CPF, NOME, DTADMISSAO, CODCARGO, REFERENCIA)
       <span class="tok-k">VALUES</span> (P_CODEMP_DESTINO, O.CPF, O.NOME, O.DTADMISSAO, O.CODCARGO, P_REFERENCIA);
<span class="tok-k">EXCEPTION</span>
  <span class="tok-k">WHEN OTHERS THEN</span>
    RAISE_APPLICATION_ERROR(<span class="tok-n">-20001</span>, <span class="tok-s">'Falha ao replicar: '</span> || SQLERRM);
<span class="tok-k">END</span>;` },
  { id: "dashboard", label: { pt: "Dashboard · JavaScript", en: "Dashboard · JavaScript" },
    desc: { pt: "Consulta parametrizada, indicadores e tabela renderizados no navegador, com exportação para Excel.",
            en: "Parameterized query, KPIs and table rendered in the browser, with Excel export." },
    code:
`<span class="tok-k">async function</span> carregarPainel({ empresa, inicio, fim }) {
  <span class="tok-k">const</span> rows = <span class="tok-k">await</span> consulta(<span class="tok-s">\`
    SELECT GRUPO, SUM(VLR_SOBRA) SOBRAS, SUM(VLR_FALTA) FALTAS
      FROM AD_VW_AJUSTES_ESTOQUE
     WHERE CODEMP = :empresa AND DTAJUSTE BETWEEN :inicio AND :fim
     GROUP BY GRUPO\`</span>, { empresa, inicio, fim });

  <span class="tok-k">const</span> total = rows.reduce((s, r) =&gt; s + r.SOBRAS - r.FALTAS, <span class="tok-n">0</span>);
  kpi(<span class="tok-s">'#saldo'</span>, moeda(total), total &gt;= <span class="tok-n">0</span> ? <span class="tok-s">'up'</span> : <span class="tok-s">'down'</span>);
  graficoBarras(<span class="tok-s">'#evolucao'</span>, rows, { pos: <span class="tok-s">'SOBRAS'</span>, neg: <span class="tok-s">'FALTAS'</span> });
  tabela(<span class="tok-s">'#grid'</span>, rows, { ordenavel: <span class="tok-k">true</span>, filtro: <span class="tok-k">true</span> });

  document.querySelector(<span class="tok-s">'#exportar'</span>).onclick = () =&gt; exportarExcel(rows, <span class="tok-s">'ajustes.xlsx'</span>);
}` },
  { id: "angular", label: { pt: "Angular · TypeScript", en: "Angular · TypeScript" },
    desc: { pt: "Serviço que consome a API REST e componente que exibe os indicadores.",
            en: "Service consuming the REST API and a component displaying the KPIs." },
    code:
`<span class="tok-k">@Injectable</span>({ providedIn: <span class="tok-s">'root'</span> })
<span class="tok-k">export class</span> <span class="tok-t">MatriculaService</span> {
  <span class="tok-k">private</span> api = <span class="tok-s">\`\${environment.apiUrl}/matriculas\`</span>;
  <span class="tok-k">constructor</span>(<span class="tok-k">private</span> http: <span class="tok-t">HttpClient</span>) {}

  resumo(periodo: <span class="tok-t">string</span>): <span class="tok-t">Observable</span>&lt;<span class="tok-t">Resumo</span>&gt; {
    <span class="tok-k">return</span> <span class="tok-k">this</span>.http.get&lt;<span class="tok-t">Resumo</span>&gt;(<span class="tok-s">\`\${this.api}/resumo\`</span>, { params: { periodo } });
  }
}

<span class="tok-k">@Component</span>({ selector: <span class="tok-s">'app-painel'</span>, templateUrl: <span class="tok-s">'./painel.component.html'</span> })
<span class="tok-k">export class</span> <span class="tok-t">PainelComponent</span> {
  resumo$ = <span class="tok-k">this</span>.service.resumo(<span class="tok-s">'2026-12'</span>).pipe(
    map(r =&gt; ({ ...r, ocupacao: r.alunos / r.vagas }))
  );
  <span class="tok-k">constructor</span>(<span class="tok-k">private</span> service: <span class="tok-t">MatriculaService</span>) {}
}` },
  { id: "api", label: { pt: "Integração REST · Java", en: "REST integration · Java" },
    desc: { pt: "Envio de dados do ERP para um serviço externo com autenticação por token e tratamento de retorno.",
            en: "Sending ERP data to an external service with token authentication and response handling." },
    code:
`<span class="tok-k">public</span> <span class="tok-t">RetornoNfse</span> enviarLote(<span class="tok-t">LoteNfse</span> lote) <span class="tok-k">throws</span> <span class="tok-t">IOException</span>, <span class="tok-t">InterruptedException</span> {
  <span class="tok-t">HttpRequest</span> req = <span class="tok-t">HttpRequest</span>.newBuilder(<span class="tok-t">URI</span>.create(cfg.getUrl() + <span class="tok-s">"/lotes"</span>))
      .header(<span class="tok-s">"Authorization"</span>, <span class="tok-s">"Bearer "</span> + tokenService.obter())
      .header(<span class="tok-s">"Content-Type"</span>, <span class="tok-s">"application/json"</span>)
      .POST(<span class="tok-t">BodyPublishers</span>.ofString(json.write(lote)))
      .build();

  <span class="tok-t">HttpResponse</span>&lt;<span class="tok-t">String</span>&gt; res = http.send(req, <span class="tok-t">BodyHandlers</span>.ofString());
  <span class="tok-k">if</span> (res.statusCode() >= <span class="tok-n">400</span>) {
    LogIntegracao.erro(lote.getId(), res.body());           <span class="tok-c">// fica visível numa tela de log</span>
    <span class="tok-k">throw new</span> <span class="tok-t">IntegracaoException</span>(<span class="tok-s">"Prefeitura recusou o lote "</span> + lote.getId());
  }
  <span class="tok-k">return</span> json.read(res.body(), <span class="tok-t">RetornoNfse</span>.<span class="tok-k">class</span>);
}` }
];
