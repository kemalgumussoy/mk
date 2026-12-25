// MK-Held yapılandırması (statik / GitHub Pages sürümü)
// -----------------------------------------------------------------------------
// GEMINI_API_KEY: Google AI Studio'dan (aistudio.google.com/apikey) alınır ve
// SADECE bu sitenin adresinden çalışacak şekilde "HTTP referrer" ile kısıtlanır:
//   https://kemalgumussoy.github.io/*
// Not: Statik barındırmada anahtar tarayıcıda görünür; referrer kısıtı + kota
// (Google Cloud > APIs & Services > Credentials) ile abuse sınırlanır.
window.GEMINI_API_KEY = "PASTE_YOUR_GEMINI_API_KEY_HERE";

// İsteğe bağlı model (varsayılan: gemini-2.5-flash)
window.GEMINI_MODEL = "gemini-2.5-flash";

// Google OAuth Client ID (herkese açık olması normaldir)
window.GOOGLE_CLIENT_ID = "934745410729-etv5ilf7mgft2p4nv55tp3ltqpikuur8.apps.googleusercontent.com";

// Girişe ÖZEL izinli e-postalar (@ielev.k12.tr olmasa da girebilenler).
// Normalde sadece @ielev.k12.tr girer; buradaki tek tek adresler istisnadır.
window.EXTRA_ALLOWED_EMAILS = [
  "k98047532@gmail.com"
];

// Admin (öğretmen) e-postaları. Buradaki hesaplar girişte OTOMATİK öğretmen
// moduna geçer (gizli şifreye gerek kalmaz). Başka birini admin yapmak için
// e-postasını bu listeye ekle (virgülle), kaydet.
// Not: @ielev.k12.tr dışı bir admin, ayrıca EXTRA_ALLOWED_EMAILS'te de olmalı.
window.ADMIN_EMAILS = [
  "yzenginobuz@ielev.k12.tr",
  "ekuslumoglu@ielev.k12.tr",
  "k98047532@gmail.com"
];
