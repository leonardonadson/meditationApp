# Entreato · Aplicativo de meditação

Entrega dos laboratórios de histórias de usuário, esboços, cadastro, login, tela inicial, detalhes, persistência, integração de API, configurações e notificações da opção B (React Native). Entreato reúne exercícios de meditação e instruções de prática.

## Executar o aplicativo Expo

Com Node.js 24 LTS, execute na raiz do repositório.

```sh
npm ci
npm run web
```

Entre com **demo@exemplo.com** e **demo123** ou cadastre uma conta com dados fictícios. Ao cadastrar, volte à entrada e informe seu e-mail ou usuário e a senha escolhida. A conta e a sessão ficam no armazenamento local do aplicativo.

Em **Explorar**, abra o destaque popular ou um cartão de **Meditações do dia**. Na tela de detalhes, alterne entre **Sobre** e **Instruções**, compartilhe os dados da prática ou guarde-a como favorita. Os favoritos ficam salvos por conta. Use **Voltar para Explorar** para retornar ao catálogo.

[Repositório para envio](https://github.com/leonardonadson/meditationApp) · [Captura da tela inicial](evidencias/home-screen-evidence.png)

[Validação do cadastro e conta no armazenamento local](evidencias/signup_screen_evidence.png) · [Validação do login e sessão no armazenamento local](evidencias/login_screen_evidence.png)

[Navegação de Explorar para detalhes](evidencias/evidence-detail-navigation.jpg) · [Tela de detalhes](evidencias/evidence-detail-screen.png)

## Verificar a persistência

Adicione uma meditação aos favoritos na tela de detalhes e abra **Meus favoritos** em **Explorar**. Recarregue a página para conferir se a prática continua na lista. Abra um item, remova-o dos favoritos e volte para conferir a lista atualizada. O `AsyncStorage` guarda os favoritos por conta no dispositivo.

Na versão web, abra **Application → Local storage** no Chrome e procure pelas chaves com o prefixo `@entreato/favorites/`.

[Código da persistência](storage/favorites.js) · [Armazenamento local](evidencias/evidence-persistence.png) · [Tela integrada à persistência](evidencias/evidence-integrateScreen-persistence.png)

## Buscar uma reflexão

Ao fim de **Explorar**, o componente **Reflexão do dia** consulta uma citação aleatória do DummyJSON e mostra o texto, o autor e a fonte. Use **Buscar outra reflexão** para fazer uma nova consulta. Em caso de falha, aparece uma amostra local identificada com a opção **Tentar novamente**. [Documentação do DummyJSON](https://dummyjson.com/docs/quotes)

[Código da consulta GET](components/daily-quote.js) · [Captura do código](evidencias/evidence-fetch-apiData.png) · [Reflexão exibida em Explorar](evidencias/evidence-api-ux.png)

## Usar o menu de ajustes

Em **Explorar**, toque no ícone **Ajustes**. O menu exibe a saudação da conta e dá acesso a **Configurações**, **Meus favoritos**, **Lembretes diários** e **Sair da conta**.

## Testar notificações

Em **Lembretes diários**, ative as notificações e permita os avisos. Escolha uma data futura no calendário, informe o horário no formato `HH:MM` e toque em **Adicionar lembrete**. Use **Enviar notificação de teste** para conferir a entrega. Para cancelar um aviso, exclua o lembrete da lista. Também é possível desativar os avisos e manter a lista para uso posterior.

No Android ou iOS, o sistema agenda as notificações locais. No Chrome para desktop, autorize as notificações do site e mantenha a aba aberta até o horário do lembrete.

Capturas do laboratório no Chrome. [Lembrete agendado](evidencias/evidence-notifications-settings.png) · [Envio da notificação de teste](evidencias/evidence-notifications-test.png)

Escolha **Sair da conta** e confirme para voltar à tela de entrada. Os favoritos e as preferências ficam disponíveis quando você voltar a entrar na conta.

[Código do menu](app/ajustes.js) · [Captura do menu](evidencias/evidence-menu.png)

## Personalizar o Entreato

Em **Configurações**, use **Tema escuro** para mudar a aparência do aplicativo inteiro. Em uma conta cadastrada, edite nome, e-mail e, se desejar, senha. Os favoritos permanecem associados à conta depois da troca de credenciais.

Os controles de novidades e promoções registram preferências separadas por conta. Use **Gerenciar lembretes** para ajustar os avisos de prática ou **Gerenciar favoritos** para consultar as práticas salvas.

[Código da tela de configurações](app/configuracoes.js) · [Provedor do tema](components/theme.js) · [Captura da tela de configurações](evidencias/evidence-settings-screen.png)

## Abrir o protótipo web

As [histórias de usuário estão em Markdown](meditation_user_stories.md). Abra a [prancha](index.html) no navegador e selecione **Abrir protótipo** para explorar o catálogo ou **Testar tela de entrada** para iniciar pelo acesso.

Use **Entrar com conta de demonstração** ou informe **demo@exemplo.com** com senha **demo123**. Também é possível criar uma conta com dados fictícios. Perfil, favoritos, tema, histórico e lembretes ficam neste navegador por conta. Os avisos de horários são demonstrados com o protótipo aberto.

## Preparação para publicação

A ficha do Entreato reúne as descrições da loja, o ícone, as capturas e o vídeo. O mesmo documento descreve os perfis do EAS para teste e distribuição. [Ficha da loja e preparação dos pacotes](publicacao/README.md)

## Histórias e planejamento

| Arquivo | Conteúdo |
| --- | --- |
| [meditation_user_stories.md](meditation_user_stories.md) | Personas, histórias, critérios de aceitação, pontos e notas |
| [issue_template.md](issue_template.md) | Modelo editável de história |
| [product_backlog.md](product_backlog.md) | Histórias ordenadas por prioridade e agrupadas por funcionalidade |

## Evidências para o questionário

| Pergunta | Arquivo |
| --- | --- |
| 1 · Notificações | [userstories-notifications-evidence.png](evidencias/userstories-notifications-evidence.png) |
| 2 · Tela de detalhes | [userStories-detailScreen-evidence.png](evidencias/userStories-detailScreen-evidence.png) |
| 3 · Tela inicial | [userStories-homeScreen-evidence.png](evidencias/userStories-homeScreen-evidence.png) |
| 4 e 12 · Repositório público | [leonardonadson/meditationApp](https://github.com/leonardonadson/meditationApp) |
| 5 · Esboços de tela | [figma-evidence.png](evidencias/figma-evidence.png) |
| 6 · Tela de configurações | [userstories-settingscreen-evidence.png](evidencias/userstories-settingscreen-evidence.png) |
| 7 · Menu de configurações | [userstories-menusettings-evidence.png](evidencias/userstories-menusettings-evidence.png) |
| 8 · Arquivo de histórias | [meditation_user_stories.md](meditation_user_stories.md) |
| 9 · API externa | [userStories-externalAPI-evidence.png](evidencias/userStories-externalAPI-evidence.png) |
| 10 · Acesso e cadastro | [userstories-login-registration-evidence.png](evidencias/userstories-login-registration-evidence.png) |
| 11 · Dados persistentes | [userStories-persistent-evidence.png](evidencias/userStories-persistent-evidence.png) |

As capturas das histórias foram tiradas do Markdown para anexar ao questionário. Os nomes na tabela seguem o questionário. [figma-evidence1.png](evidencias/figma-evidence1.png) e [figma-evidence2.png](evidencias/figma-evidence2.png) seguem o agrupamento de telas do PDF.

## Telas e fluxos

| Tela | O que verificar |
| --- | --- |
| Entrada e cadastro | Alternar os formulários, criar uma conta e testar avisos de validação |
| Tela inicial | Conferir saudação, meditações populares e lista horizontal de recomendações |
| Detalhe da meditação | Alternar abas Sobre e Instruções, praticar, compartilhar e salvar |
| Menu de ajustes | Acessar favoritos, lembretes, configurações, progresso e saída |
| Configurações | Editar dados da conta, trocar tema e configurar notificações |
| Lembretes diários | Mudar de mês, selecionar data e hora, criar e excluir lembretes |
| Meus favoritos | Abrir o detalhe de um exercício salvo |
| Dados locais e meu progresso | Conferir preferências salvas, registros recentes e resumo semanal |
| Reflexão do dia | Ler uma reflexão, conferir a fonte e observar o estado da consulta |

## Referências

As reflexões vêm da API de citações de exemplo do DummyJSON. A interface mostra o autor e indica quando a citação é uma amostra local. [Documentação do DummyJSON](https://dummyjson.com/docs/quotes)

As três fotos salvas na pasta imagens são do Unsplash. As pranchas usam espaços reservados no lugar das fotos. [Lago](https://images.unsplash.com/photo-1446776860596-1b8c4c6dc048) · [Floresta](https://images.unsplash.com/photo-1441974231531-c6227db76b6e) · [Serra](https://images.unsplash.com/photo-1470770841072-f978cf4d019e) · [Licença do Unsplash](https://unsplash.com/license)
