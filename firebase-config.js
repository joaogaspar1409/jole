// 1) Configuração do app da Web do Firebase
export const firebaseConfig = {
  apiKey: "AIzaSyC_w5naDRJXdM8fx5eJ4KotVu7qxNeAcPk",
  authDomain: "jole-32120.firebaseapp.com",
  projectId: "jole-32120",
  storageBucket: "jole-32120.firebasestorage.app",
  messagingSenderId: "821818840715",
  appId: "1:821818840715:web:89cee50673c6f21dfd268e"
};

// 2) E-mails de quem usa o app e o nome que aparece para cada um (em minúsculas)
export const PESSOAS = {
  "joaogaspar1409@gmail.com": "João",
  "lrc.rochaconceicao@gmail.com": "Letícia"
};

// 3) IA das receitas: cole entre as aspas a "chave do site" do reCAPTCHA v3 (passo 10 do LEIAME)
export const RECAPTCHA_KEY = "6LcII0wuAAAAABnO1tJVPE2kl5f6LoZu0YK60jGw";

// Modelo de IA usado para preencher receitas (pode deixar como está)
export const IA_MODELO = "gemini-3.8-flash";
