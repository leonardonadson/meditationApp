const projeto = {
  id: "meditacao",
  nome: "Entreato",
  logo: "◉",
  trilha: "Opção B · React Native",
  arquivos: [
    ["Histórias de usuário", "meditation_user_stories.md"],
    ["Lista de prioridades", "product_backlog.md"],
    ["Guia da entrega", "README.md"]
  ],
  nomes: {
    login: "Entrada", cadastro: "Cadastro", inicio: "Tela inicial", detalhe: "Detalhe da meditação",
    dados: "Dados locais", api: "Reflexão do dia", menu: "Menu de ajustes", ajustes: "Configurações",
    alertas: "Lembretes diários", favoritos: "Meus favoritos", relatorios: "Meu progresso"
  },
  grupos: [
    ["Acesso, descoberta e persistência", ["login", "cadastro", "inicio", "detalhe", "dados"]],
    ["Integração, menu e lembretes", ["api", "menu", "ajustes", "alertas"]],
    ["Favoritos e progresso", ["favoritos", "relatorios"]]
  ],
  fluxos: [
    "Entrada e cadastro levam às meditações populares e às recomendações do dia.",
    "Abra uma meditação para ler as instruções, salvar nos favoritos, compartilhar ou praticar.",
    "Nos ajustes, abra Configurações para editar o perfil, trocar o tema e escolher tipos de alertas.",
    "Em Lembretes diários, escolha data e hora. Confira a confirmação e o item salvo na lista.",
    "Pelo menu, abra Favoritos, Meu progresso ou Sair. A tela inicial dá acesso à reflexão do dia."
  ]
};
