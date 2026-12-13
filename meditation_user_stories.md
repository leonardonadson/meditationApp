# Histórias de usuário do Entreato

Entreato · React Native

## Cenários de uso

Lia tem alguns minutos entre atividades e prefere ler as instruções antes de começar. Rafa já pratica com frequência e quer reencontrar os exercícios que salvou. São perfis de referência para os testes.

## Escopo e prioridade

O primeiro ciclo começa pelo cadastro, pela escolha de um exercício e pela coleção de favoritos. Lembretes e preferências vêm depois. MED-31 e MED-32 ficam para uma versão com envio de notificações e administração de usuários.

Alta indica o fluxo principal, média cobre a próxima etapa e baixa fica para depois. Os pontos estimam o esforço.

## Acesso e cadastro

### MED-01 · Cadastrar conta de meditação

Como Lia, quero criar uma conta para guardar os exercícios que eu tiver vontade de repetir.

**Aceite**

- O cadastro pede nome, usuário, e-mail, senha, idade e país.
- Com os dados válidos, abre Explorar com minha saudação. Já tenho conta volta aa tela de entrada.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-02 · Entrar com e-mail ou usuário

Quero entrar com o e-mail ou usuário que cadastrei para achar minhas meditações salvas.

**Aceite**

- A identificação e a senha válidas abrem o catálogo da conta.
- Combinação incorreta deixa o formulário aberto e apresenta um aviso.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-03 · Corrigir campos ausentes ou inválidos

Se eu esquecer algum campo no cadastro, quero corrigir só o que está errado.

**Aceite**

- O formulário sinaliza campos vazios, e-mail inválido, idade fora de 1 a 120 e senha com menos de seis caracteres.
- Os valores já digitados ficam no formulário para a nova tentativa.

Alta · 2 pts · `bug` · `priority: high`

### MED-04 · Reutilizar os dados do cadastro

Quero reencontrar meus favoritos depois de sair e entrar de novo neste navegador.

**Aceite**

- As mesmas credenciais abrem minha conta após sair.
- Contas diferentes têm favoritos, tema e lembretes separados.

Alta · 3 pts · `enhancement` · `priority: high`

A senha em texto é usada somente durante o formulário.

## Tela inicial

### MED-05 · Ver uma saudação personalizada

Quando eu abrir o catálogo, quero ver meu nome para confirmar que entrei na minha conta.

**Aceite**

- Explorar mostra o primeiro nome da conta atual.
- Editar o nome nos ajustes muda a saudação na próxima visita.

Alta · 2 pts · `enhancement` · `priority: high`

### MED-06 · Explorar meditações populares

Quando tenho dez minutos livres, quero conferir o tempo e o tema de uma prática antes de escolher.

**Aceite**

- O destaque de meditações populares mostra foto, título, tema, duração e descrição curta.
- Ver meditação abre o detalhe anunciado.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-07 · Ver meditações do dia

Quero ver qual prática foi escolhida para hoje e poder percorrer outras sugestões.

**Aceite**

- A primeira posição de Meditações do dia segue a data local. Título, tema e duração aparecem em cada item.
- Em telas estreitas, a fila desliza na horizontal. Tocar no item abre o detalhe.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-08 · Navegar a partir da tela inicial

Como iniciante, quero achar as instruções e os ajustes sem ficar voltando de tela em tela.

**Aceite**

- Explorar reúne acesso a Favoritos, Lembretes e Ajustes.
- Como começar explica onde ler as instruções e iniciar. Entendi oculta a ajuda.

Média · 2 pts · `enhancement` · `priority: medium`

## Tela de detalhes

### MED-09 · Consultar sobre a meditação

Antes de escolher a respiração consciente, quero saber quanto demora e em que vou prestar atenção.

**Aceite**

- O detalhe mostra foto, título, tema e tempo da prática selecionada.
- Sobre explica o exercício. Voltar leva à exploração, e Outra prática abre um segundo exercício.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-10 · Ler as instruções

Na primeira sessão, quero ler como me sentar e o que observar durante a respiração.

**Aceite**

- Instruções mostra os passos do exercício atual.
- Alternar com Sobre mantém a mesma meditação.
- Praticar inicia o temporizador da sessão.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-11 · Salvar um exercício pela tela de detalhes

Se eu gostar de uma prática enquanto leio os detalhes, quero guardá-la para outro dia.

**Aceite**

- Adicionar aos favoritos muda para Remover dos favoritos, com o coração preenchido.
- A prática aparece na coleção imediatamente.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-12 · Compartilhar um exercício

Quero mandar uma meditação para uma amiga sem copiar o conteúdo da tela à mão.

**Aceite**

- Compartilhar entrega título e descrição ao recurso do navegador ou copia o texto.
- Fechar o compartilhamento deixa o exercício aberto.

Média · 3 pts · `enhancement` · `priority: medium`

## Dados persistentes

### MED-25 · Retomar minha sessão

Quando eu voltar ao navegador, quero continuar da minha conta sem repetir a identificação toda vez.

**Aceite**

- Recarregar com uma sessão ativa recupera a conta.
- Dados locais indica onde a sessão está salva. Sair exige nova identificação.

Alta · 3 pts · `enhancement` · `priority: high`

O armazenamento é local ao navegador.

### MED-26 · Preservar favoritos, preferências e lembretes

Quero que o app guarde o que salvei e agendei para quando eu voltar.

**Aceite**

- Depois de recarregar, favoritos, tema e lembretes voltam com a conta ativa.
- Dados locais resume as preferências e quantidades guardadas.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-27 · Manter o histórico de prática

Quero ver uma prática que terminei ontem para acompanhar minha frequência na semana.

**Aceite**

- Concluir prática guarda o exercício, a data local e a duração apresentada.
- O registro aparece no progresso mesmo depois de fechar e voltar.

Média · 3 pts · `enhancement` · `priority: medium`

## Integração com API externa

### MED-28 · Ler uma citação externa

Quero ler uma reflexão curta depois de explorar as meditações.

**Aceite**

- Buscar outra reflexão consulta o DummyJSON e mostra texto e autor.
- A tela identifica a fonte quando recebe resposta.

Média · 3 pts · `enhancement` · `priority: medium`

O catálogo externo fornece textos de exemplo, inclusive em inglês.

### MED-29 · Receber um retorno quando a API falhar

Se a consulta falhar, quero saber se a reflexão que estou lendo é a versão de reserva.

**Aceite**

- Durante a busca, o estado de carregamento fica visível.
- Se não houver citação e autor, aparece a amostra local identificada e a opção de tentar novamente.

Média · 2 pts · `bug` · `priority: medium`

## Menu de configurações

### MED-20 · Sair da conta

Quero encerrar a conta quando terminar de usar o Entreato.

**Aceite**

- Sair da conta aparece em Ajustes e retorna aa tela de entrada.
- Uma tela interna aberta após a saída pede identificação.

Alta · 3 pts · `enhancement` · `priority: high`

### MED-22 · Encontrar configurações por assunto

Quero achar os exercícios que salvei, os lembretes e os dados da conta pelo menu de ajustes.

**Aceite**

- Ajustes abre a partir das telas internas e identifica a conta.
- Favoritos, lembretes, configurações, progresso, dados locais e saída têm destinos separados.

Alta · 2 pts · `enhancement` · `priority: high`

### MED-32 · Definir regras de administração

Quero documentar quais ajustes pertencem à pessoa e quais exigem um papel administrativo.

**Aceite**

- As escolhas da conta e as regras gerais aparecem em grupos distintos na definição de papéis.
- Ações administrativas exigem o papel correspondente.

Baixa · 2 pts · `question` · `priority: low`

Planejado para uma versão com autenticação e papéis.

## Tela de configurações

### MED-21 · Alternar tema claro e escuro

Quero ler as instruções com menos luminosidade quando pratico à noite.

**Aceite**

- O controle Tema escuro muda a aparência imediatamente.
- Ao recarregar, a preferência volta com a conta.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-23 · Atualizar dados e senha

Se eu mudar de e-mail, quero atualizar o acesso da minha conta sem perder o histórico.

**Aceite**

- Uma conta cadastrada pode salvar outro e-mail e, se quiser, uma nova senha.
- O formulário rejeita e-mail duplicado ou senha curta. A nova combinação funciona no próximo acesso.

Média · 3 pts · `enhancement` · `priority: medium`

A conta de demonstração mantém a senha de exemplo.

### MED-24 · Escolher tipos de alertas

Quero receber lembretes das sessões mesmo depois de desmarcar promoções.

**Aceite**

- Novidades do catálogo e Promoções têm controles separados.
- Desmarcar Promoções preserva o estado e os horários de Lembretes.

Média · 2 pts · `enhancement` · `priority: medium`

## Notificações e lembretes

### MED-16 · Navegar pelo calendário

Quero agendar uma sessão no mês que vem sem precisar digitar a data toda.

**Aceite**

- O calendário abre no mês atual e a semana começa na segunda-feira.
- As setas mudam o mês, inclusive na virada do ano. O dia escolhido fica destacado.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-17 · Escolher data e horário

Quero conferir o dia e a hora juntos antes de salvar meu lembrete.

**Aceite**

- Ao abrir a tela, a data está vazia e o horário sugerido é 20:44.
- A prévia se atualiza ao escolher o dia ou digitar outra hora.

Média · 3 pts · `enhancement` · `priority: medium`

### MED-18 · Adicionar lembrete futuro

Quero marcar uma pausa amanhã às 8h15 para lembrar de fazer o exercício.

**Aceite**

- O formulário aceita data e hora futuras e impede duplicar o horário.
- Salvar põe o lembrete na lista. Com a página aberta e os avisos ativos, aparece um alerta no horário.

Média · 3 pts · `enhancement` · `priority: medium`

O protótipo demonstra avisos na página.

### MED-19 · Gerenciar lembretes cadastrados

Se eu mudar meus planos, quero cancelar um lembrete sem mexer nos outros.

**Aceite**

- A lista exibe dia e hora de cada lembrete.
- Excluir retira apenas o item escolhido e conserva a lista ao voltar.

Média · 2 pts · `enhancement` · `priority: medium`

### MED-31 · Separar novidades e campanhas

Quero divulgar uma sessão nova apenas a quem aceitou receber novidades.

**Aceite**

- A prévia do público considera a preferência Novidades.
- Campanhas promocionais excluem quem optou por desativar Promoções.

Baixa · 3 pts · `enhancement` · `priority: low`

Planejado para uma versão com serviço de notificações.

## Relatórios e progresso

### MED-30 · Consultar o progresso semanal

No fim da semana, quero ver em que dias eu pratiquei e quanto tempo reservei para as sessões.

**Aceite**

- Progresso mostra o intervalo de segunda a domingo, o total e as sete contagens diárias.
- A lista recente mostra exercício, data e duração. Sem registros, aparece o estado vazio.

Média · 3 pts · `enhancement` · `priority: medium`

## Favoritos

### MED-13 · Adicionar aos favoritos

Quero salvar a respiração consciente e encontrá-la mais tarde na minha lista.

**Aceite**

- Uma prática que ainda não salvei tem coração vazado.
- Salvar inclui o exercício uma vez e mostra o novo estado.

Alta · 2 pts · `enhancement` · `priority: high`

### MED-14 · Remover dos favoritos

Quero tirar da coleção um exercício que parei de usar.

**Aceite**

- Remover dos favoritos tira o exercício da coleção e restaura a opção Adicionar.
- Posso salvar a mesma prática de novo depois.

Média · 2 pts · `enhancement` · `priority: medium`

### MED-15 · Consultar minha coleção

Quero escolher uma das práticas salvas sem refazer a busca no catálogo.

**Aceite**

- Meus exercícios favoritos mostra imagem, título, tema e duração.
- Cada item abre o detalhe. Com a lista vazia, vejo como salvar a partir do detalhe.

Média · 2 pts · `enhancement` · `priority: medium`
