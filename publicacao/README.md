# Entreato na Google Play

## Ficha da loja

**Nome** · Entreato

**Descrição curta** · Explore meditações, salve práticas e agende lembretes para fazer uma pausa.

O Entreato reúne práticas curtas de meditação para quem quer reservar um momento de pausa. Explore exercícios como respiração consciente e escaneamento corporal, compare os temas e a duração de cada prática e abra as instruções para acompanhar no seu ritmo.

Salve suas práticas favoritas para reencontrá-las com facilidade. Escolha uma data e um horário no calendário e receba um lembrete local para a próxima prática. Você também pode alternar entre o tema claro e o escuro e consultar uma reflexão do dia.

**Palavras-chave** · meditação, respiração consciente, atenção plena, pausa, escaneamento corporal, favoritos, lembretes de meditação

## Mídia

| Arquivo | Conteúdo |
| --- | --- |
| [icone.png](icone.png) | Ícone da ficha em PNG, 512 × 512 px |
| [destaque.png](destaque.png) | Imagem de destaque, 1024 × 500 px |
| [01-entrada.png](capturas/01-entrada.png) | Acesso e conta de demonstração |
| [02-explorar.png](capturas/02-explorar.png) | Catálogo de práticas e meditação em destaque |
| [03-meditacao.png](capturas/03-meditacao.png) | Detalhes da prática de respiração consciente |
| [04-ajustes.png](capturas/04-ajustes.png) | Acesso a favoritos, configurações e lembretes |
| [05-lembretes.png](capturas/05-lembretes.png) | Calendário e horário da próxima prática |
| [demonstracao.mp4](demonstracao.mp4) | Vídeo de 20 segundos com a navegação e o agendamento |

As capturas do laboratório foram feitas na versão Expo Web em formato de telefone, com 1080 × 1920 px. O MP4 é o arquivo para revisão. A ficha da Google Play recebe o vídeo promocional por link do YouTube. [Requisitos de mídia da Google Play](https://support.google.com/googleplay/android-developer/answer/9866151)

## Preparação do aplicativo

`app.json` configura o identificador `com.leonardonadson.entreato` no Android e no iOS, a versão `1.0.0` e o número inicial de compilação `1`. O ícone, a versão adaptável do Android e a tela de abertura ficam em `assets/marca`. O Expo gera os projetos nativos com essas configurações e o pacote usa o Hermes do SDK.

O perfil `preview` no `eas.json` gera o APK para testes internos no Android. O perfil `production` gera o AAB do Android e a compilação do iOS para distribuição. Vincule o projeto à conta Expo com `npx eas-cli build:configure` para que o EAS gerencie a assinatura. O iOS também exige uma equipe Apple Developer.

```sh
npx eas-cli build --platform android --profile preview
npx eas-cli build --platform android --profile production
npx eas-cli build --platform ios --profile production
```

Na Google Play, envie o AAB de produção para a trilha desejada. No iOS, use o App Store Connect para distribuir a compilação pelo TestFlight ou encaminhá-la para revisão. Para atualizações OTA, habilite o EAS Update no projeto vinculado e publique uma nova compilação nativa sempre que modificar a configuração ou as dependências nativas. [Perfis de build do Expo](https://docs.expo.dev/build/eas-json/) · [EAS Update](https://docs.expo.dev/eas-update/introduction/)
