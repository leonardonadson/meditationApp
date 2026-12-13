# Lista priorizada de histórias do Entreato

A ordem principal é Alta, Média e Baixa. Dentro de cada prioridade, as histórias estão agrupadas por área.

Os critérios, as notas e a estimativa completa constam no [arquivo de histórias](meditation_user_stories.md).

## Alta

### Acesso e cadastro

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-01 | **Cadastrar conta de meditação** — O cadastro pede nome, usuário, e-mail, senha, idade e país. | `enhancement`, `priority: high` | 3 |
| MED-02 | **Entrar com e-mail ou usuário** — A identificação e a senha válidas abrem o catálogo da conta. | `enhancement`, `priority: high` | 3 |
| MED-03 | **Corrigir campos ausentes ou inválidos** — O formulário sinaliza campos vazios, e-mail inválido, idade fora de 1 a 120 e senha com menos de seis caracteres. | `bug`, `priority: high` | 2 |
| MED-04 | **Reutilizar os dados do cadastro** — As mesmas credenciais abrem minha conta após sair. | `enhancement`, `priority: high` | 3 |

### Tela inicial

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-05 | **Ver uma saudação personalizada** — Explorar mostra o primeiro nome da conta atual. | `enhancement`, `priority: high` | 2 |
| MED-06 | **Explorar meditações populares** — O destaque de meditações populares mostra foto, título, tema, duração e descrição curta. | `enhancement`, `priority: high` | 3 |

### Tela de detalhes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-09 | **Consultar sobre a meditação** — O detalhe mostra foto, título, tema e tempo da prática selecionada. | `enhancement`, `priority: high` | 3 |
| MED-10 | **Ler as instruções** — Instruções mostra os passos do exercício atual. | `enhancement`, `priority: high` | 3 |

### Dados persistentes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-25 | **Retomar minha sessão** — Recarregar com uma sessão ativa recupera a conta. | `enhancement`, `priority: high` | 3 |

### Menu de configurações

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-20 | **Sair da conta** — Sair da conta aparece em Ajustes e retorna aa tela de entrada. | `enhancement`, `priority: high` | 3 |
| MED-22 | **Encontrar configurações por assunto** — Ajustes abre a partir das telas internas e identifica a conta. | `enhancement`, `priority: high` | 2 |

### Favoritos

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-13 | **Adicionar aos favoritos** — Uma prática que ainda não salvei tem coração vazado. | `enhancement`, `priority: high` | 2 |

## Média

### Tela inicial

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-07 | **Ver meditações do dia** — A primeira posição de Meditações do dia segue a data local. Título, tema e duração aparecem em cada item. | `enhancement`, `priority: medium` | 3 |
| MED-08 | **Navegar a partir da tela inicial** — Explorar reúne acesso a Favoritos, Lembretes e Ajustes. | `enhancement`, `priority: medium` | 2 |

### Tela de detalhes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-11 | **Salvar um exercício pela tela de detalhes** — Adicionar aos favoritos muda para Remover dos favoritos, com o coração preenchido. | `enhancement`, `priority: medium` | 3 |
| MED-12 | **Compartilhar um exercício** — Compartilhar entrega título e descrição ao recurso do navegador ou copia o texto. | `enhancement`, `priority: medium` | 3 |

### Dados persistentes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-26 | **Preservar favoritos, preferências e lembretes** — Depois de recarregar, favoritos, tema e lembretes voltam com a conta ativa. | `enhancement`, `priority: medium` | 3 |
| MED-27 | **Manter o histórico de prática** — Concluir prática guarda o exercício, a data local e a duração apresentada. | `enhancement`, `priority: medium` | 3 |

### Integração com API externa

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-28 | **Ler uma citação externa** — Buscar outra reflexão consulta o DummyJSON e mostra texto e autor. | `enhancement`, `priority: medium` | 3 |
| MED-29 | **Receber um retorno quando a API falhar** — Durante a busca, o estado de carregamento fica visível. | `bug`, `priority: medium` | 2 |

### Tela de configurações

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-21 | **Alternar tema claro e escuro** — O controle Tema escuro muda a aparência imediatamente. | `enhancement`, `priority: medium` | 3 |
| MED-23 | **Atualizar dados e senha** — Uma conta cadastrada pode salvar outro e-mail e, se quiser, uma nova senha. | `enhancement`, `priority: medium` | 3 |
| MED-24 | **Escolher tipos de alertas** — Novidades do catálogo e Promoções têm controles separados. | `enhancement`, `priority: medium` | 2 |

### Notificações e lembretes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-16 | **Navegar pelo calendário** — O calendário abre no mês atual e a semana começa na segunda-feira. | `enhancement`, `priority: medium` | 3 |
| MED-17 | **Escolher data e horário** — Ao abrir a tela, a data está vazia e o horário sugerido é 20:44. | `enhancement`, `priority: medium` | 3 |
| MED-18 | **Adicionar lembrete futuro** — O formulário aceita data e hora futuras e impede duplicar o horário. | `enhancement`, `priority: medium` | 3 |
| MED-19 | **Gerenciar lembretes cadastrados** — A lista exibe dia e hora de cada lembrete. | `enhancement`, `priority: medium` | 2 |

### Relatórios e progresso

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-30 | **Consultar o progresso semanal** — Progresso mostra o intervalo de segunda a domingo, o total e as sete contagens diárias. | `enhancement`, `priority: medium` | 3 |

### Favoritos

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-14 | **Remover dos favoritos** — Remover dos favoritos tira o exercício da coleção e restaura a opção Adicionar. | `enhancement`, `priority: medium` | 2 |
| MED-15 | **Consultar minha coleção** — Meus exercícios favoritos mostra imagem, título, tema e duração. | `enhancement`, `priority: medium` | 2 |

## Baixa

### Menu de configurações

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-32 | **Definir regras de administração** — As escolhas da conta e as regras gerais aparecem em grupos distintos na definição de papéis. | `question`, `priority: low` | 2 |

### Notificações e lembretes

| ID | História e objetivo | Etiquetas | Pontos |
| --- | --- | --- | ---: |
| MED-31 | **Separar novidades e campanhas** — A prévia do público considera a preferência Novidades. | `enhancement`, `priority: low` | 3 |

## Tarefas das histórias maiores

- **MED-01 / MED-04** — Validar dados, registrar a conta local e conferir o primeiro retorno à tela de entrada.
- **MED-16 / MED-18** — Renderizar calendário, validar data e hora, salvar e listar agendamentos.
- **MED-26 / MED-27** — Separar dados por conta, restaurar favoritos e preferências e agregar histórico.
