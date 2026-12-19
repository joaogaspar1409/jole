# Jolê: como colocar no ar

O Jolê é um site que funciona como aplicativo. Os arquivos ficam no **GitHub Pages** e os dados de vocês (finanças, livros, caminhadas, fotos…) ficam no **Firebase**, protegidos por login. Tudo no plano gratuito.

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro |
| `firebase-config.js` | Onde vocês colam a configuração do Firebase e os e-mails (passo 2) |
| `firestore.rules` | Regras de segurança do banco de dados (passo 4) |
| `manifest.webmanifest`, `sw.js` | Fazem o site virar app instalável e abrir sem internet |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Ícone na tela inicial (a foto de vocês) |
| `capa.jpg` | Foto da capa do app |
| `thumb.jpg` | Imagem que aparece quando o link é compartilhado |
| `icon.svg` | Ícone ilustrado (reserva) |

---

## 1. Criar o projeto no Firebase

1. Entrem em <https://console.firebase.google.com> e cliquem em **Criar projeto** (ex.: `jole`). Não precisa ativar o Google Analytics.
2. O plano gratuito (**Spark**) basta. Não precisa colocar cartão.

## 2. Registrar o app da Web e preencher `firebase-config.js`

1. Na página do projeto, cliquem no ícone **`</>`** (Web), deem o nome `Jolê` e cliquem em **Registrar app**. Não precisa marcar o Firebase Hosting.
2. Vai aparecer um bloco `const firebaseConfig = { apiKey: ..., authDomain: ..., ... }`.
3. Abram o arquivo `firebase-config.js` e troquem os campos pelos valores que apareceram.
4. No mesmo arquivo, em `PESSOAS`, coloquem os **e-mails do João e da Letícia** (em minúsculas). É assim que o app sabe quem está usando.

> A `apiKey` do Firebase não é uma senha: ela pode ficar no site. O que protege os dados são as regras do passo 4.

## 3. Ligar o login

1. No menu: **Criação › Authentication › Vamos começar**.
2. Em **Método de login**, ativem o **Google**.
3. *(Recomendado para iPhone)* Ativem também **E-mail/senha**. Depois, na aba **Usuários › Adicionar usuário**, criem uma conta para cada um com o e-mail e uma senha.
   No app instalado no iPhone, o login com Google às vezes não abre. O e-mail e senha sempre funciona.
4. Em **Configurações › Domínios autorizados**, cliquem em **Adicionar domínio** e coloquem `SEU-USUARIO.github.io` (o usuário do GitHub de vocês).

## 4. Criar o banco de dados

1. **Criação › Firestore Database › Criar banco de dados**.
2. Local: **southamerica-east1 (São Paulo)**. Modo: **produção**.
3. Na aba **Regras**, apaguem o que estiver lá e colem o conteúdo do arquivo `firestore.rules`, **trocando os dois e-mails** pelos de vocês. Cliquem em **Publicar**.

Assim, só vocês dois conseguem ler e gravar os dados.

## 5. Publicar no GitHub Pages

1. No GitHub, criem um repositório novo (ex.: `jole`).
2. **Add file › Upload files** e enviem **todos os arquivos desta pasta** (não a pasta em si). Cliquem em **Commit changes**.
3. Em **Settings › Pages**: *Source* = **Deploy from a branch**, *Branch* = **main** e **/ (root)**. Salvem.
4. Em um ou dois minutos o app estará em `https://SEU-USUARIO.github.io/jole/`.

> **Sobre a foto de vocês:** num repositório **público**, qualquer pessoa pode abrir os arquivos do site, inclusive `capa.jpg` e os ícones com a foto. Os **dados** continuam protegidos no Firebase. Se não quiserem a foto pública, há duas saídas:
> - usar repositório **privado** (o GitHub Pages em repositório privado exige o plano pago GitHub Pro);
> - trocar `capa.jpg` e os ícones por imagens neutras e colocar a foto pela tela **Personalizar** dentro do app. Lá ela fica guardada no Firebase, só para vocês.

## 6. Instalar no celular

- **Android (Chrome):** abram o endereço, toquem nos **⋮** e em **Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** abram o endereço, toquem em **Compartilhar** e depois em **Adicionar à Tela de Início**.

O Jolê vai aparecer com a foto de vocês como ícone e abrir em tela cheia, como um app.

## 7. Gravando caminhadas

- Na primeira vez, o celular vai pedir para **permitir a localização**: aceitem.
  - iPhone: se não pedir, vejam em **Ajustes › Privacidade e Segurança › Serviços de Localização › Safari** (ou o app Jolê) e escolham **Ao Usar o App** com **Localização Exata** ligada.
- Em **Saúde › Caminhadas**, toquem em **▶ Iniciar caminhada**. O app tenta manter a tela acesa sozinho.
- **Deixem o Jolê aberto e a tela ligada.** Se a tela apagar ou vocês trocarem de app, o celular pode parar de enviar a localização, e esse pedaço do trajeto não é gravado.
- **Foto** marca a foto no ponto exato onde vocês estão. **Pausar** para de contar tempo e distância.
- Se o app fechar no meio, ao abrir de novo ele oferece **retomar** a caminhada.
- Também dá para importar caminhadas do Strava (arquivo GPX) em **+ Lançar ou importar**.

## 8. Personalizar

O botão de ajustes, no topo do app, abre a tela **Personalizar**: foto de capa, foto do ícone e frase da capa.
O ícone da tela inicial do celular vem dos arquivos do site. Para trocá-lo, usem **Baixar ícones para a tela inicial**, substituam os 3 arquivos (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) no GitHub e reinstalem o app no celular.

## 9. Atualizar o app depois

Quando trocarem algum arquivo no GitHub, abram o `sw.js` e mudem `jole-v1` para `jole-v2` (depois `v3`…). Assim o celular baixa a versão nova.

## 10. Ligar a IA das receitas (opcional, gratuito)

O botão **✨ Preencher com IA**, no cadastro de receitas, usa o Gemini pelo Firebase para sugerir ingredientes, modo de preparo e refeições a partir do nome do prato. Para ativar:

1. **Ativar o serviço:** no console do Firebase, abram **Serviços de IA › AI Logic › Começar** e escolham **Gemini Developer API**, a opção sem custo. Não precisa colocar cartão.
2. **Criar a proteção (reCAPTCHA v3):** o Firebase exige essa proteção para a IA não ser usada por outros sites.
   - Abram <https://www.google.com/recaptcha/admin/create>.
   - Tipo: **Baseado em pontuação (v3)**. Domínio: `joaogaspar1409.github.io`. Enviem.
   - Vão aparecer duas chaves: a **chave do site** e a **chave secreta**.
3. **Registrar no App Check:** no Firebase, abram **App Check › Apps**, cliquem no app da Web, escolham **reCAPTCHA** e colem a **chave secreta**. Salvem.
   Não ativem a aplicação obrigatória (*Enforce*) para o Firestore e o Authentication. Deixem só a IA protegida.
4. **Colar a chave no app:** no `firebase-config.js`, colem a **chave do site** em `RECAPTCHA_KEY` e enviem o arquivo para o GitHub.

O plano gratuito tem um limite diário de pedidos à IA, que sobra para cadastrar receitas. Sempre confiram o que a IA sugeriu antes de salvar.

## 11. Abas de Remédios e Ciclo

- **Remédios** (Saúde › Remédios) ficam compartilhados entre os dois.
- **Ciclo** (Saúde › Ciclo) é **privado**: os dados ficam numa área separada que só a conta da Letícia consegue abrir. A aba nem aparece para a conta do João.

Para a área privada funcionar, **atualizem as regras do Firestore**: copiem o conteúdo do arquivo `firestore.rules` novo para **Firestore Database › Regras** e cliquem em **Publicar**.

## Bom saber

- **Contas da planilha:** em **Finanças › Contas fixas e parcelas** tem um botão para importar as 12 contas da planilha de uma vez. O que foi lançado na versão de teste do Claude não passa sozinho para cá.
- **Sem internet:** o app abre e deixa registrar normalmente, e sincroniza quando a conexão voltar.
- **Fotos:** ficam guardadas comprimidas no próprio banco de dados (Firestore), sem precisar do Firebase Storage, que hoje exige plano pago. O plano gratuito guarda 1 GB, o que dá alguns milhares de fotos.
- **Capas de livros:** vêm da Open Library. Livros nacionais mais novos às vezes não têm capa lá, e aí dá para mandar uma foto da capa.
