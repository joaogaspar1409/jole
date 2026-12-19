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

// 3) IA das receitas: ID da chave do Fraud Defense (reCAPTCHA Enterprise), a mesma colada no App Check
export const RECAPTCHA_KEY = "6Lc7IkwuAAAAABVP4rG0aVCbLLkiHfE9-DNIJwom";
export const RECAPTCHA_TIPO = "enterprise";

// Modelo de IA usado para preencher receitas (pode deixar como está)
export const IA_MODELO = "gemini-3.8-flash";
