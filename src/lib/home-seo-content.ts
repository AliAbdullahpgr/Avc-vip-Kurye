import type { FaqItem, PagePath } from "@/lib/site";

export const homeSeoHeading = "Istanbul ici hizli kurye, moto kurye ve acil kurye hizmeti";

export const homeSeoIntro =
  "Avcivip Kurye, Istanbul'un 39 ilcesinde moto kurye, acil kurye ve kurumsal teslimat operasyonu yurutur. Evrak, numune, paket ve duzenli sirket teslimatlarinda ayni gun teslimat odakli calisir.";

export const homeSeoFaqs: FaqItem[] = [
  {
    question: "Hangi bolgelere teslimat yapiyorsunuz?",
    answer:
      "Istanbul'un Avrupa ve Anadolu yakasindaki tum ilcelerine moto kurye hizmeti sunuyoruz. Bunun yani sira Turkiye genelinde sehirler arasi kargo gonderim hizmeti de mevcuttur. Detayli bolge bilgisi icin WhatsApp uzerinden bize ulasabilirsiniz.",
  },
  {
    question: "Teslimat suresi ne kadar?",
    answer:
      "Istanbul ici standart teslimatlar ortalama 1 ila 3 saat arasinda gerceklestirilir. Acil kurye hizmetimizde ise 1 saat icinde teslim garantisi sunuyoruz. Sehirler arasi kargo gonderimleri ise genellikle 1 ila 3 is gunu icinde tamamlanir.",
  },
  {
    question: "Odeme nasil yapilir?",
    answer:
      "Nakit, havale EFT, kapida odeme ve online odeme secenekleri mevcuttur. Kurumsal musterilerimiz icin aylik fatura kesimi ve cari hesap imkani da sunuyoruz. Odeme detaylari icin bizimle iletisime gecebilirsiniz.",
  },
  {
    question: "Sigorta kapsami nedir?",
    answer:
      "Tum gonderileriniz tasima sigortasi kapsaminda guvence altindadir. Kirilacak, degerli veya hassas esyalariniz icin ek sigorta secenekleri de mevcuttur. Olasi bir hasar durumunda tam tazminat garantisi veriyoruz.",
  },
  {
    question: "Kurumsal hizmetleriniz var mi?",
    answer:
      "Evet, kurumsal firmalar icin ozel anlasmali kurye ve kargo hizmetleri sunuyoruz. Duzenli gonderimleriniz icin indirimli fiyatlar, oncelikli kurye atamasi ve aylik faturalama gibi avantajlardan yararlanabilirsiniz.",
  },
  {
    question: "Gonderimi nasil takip edebilirim?",
    answer:
      "Gonderinizi WhatsApp uzerinden anlik olarak takip edebilirsiniz. Kuryemiz yola ciktiginda ve teslimat gerceklestiginde otomatik bildirim alirsiniz. Ayrica dilediginiz zaman musteri hizmetlerimizi arayarak gonderinizin durumunu ogrenebilirsiniz.",
  },
  {
    question: "Hafta sonu ve resmi tatillerde hizmet veriyor musunuz?",
    answer:
      "Evet, 7 gun 24 saat kesintisiz hizmet veriyoruz. Hafta sonlari, resmi tatiller ve bayram gunlerinde de kurye ve kargo hizmetlerimiz aktiftir. Acil gonderileriniz icin her zaman yaninizdayiz.",
  },
];

export const homeSeoLinks: Array<{ href: PagePath; label: string }> = [
  { href: "/moto-kurye", label: "Moto Kurye" },
  { href: "/acil-kurye", label: "Acil Kurye" },
  { href: "/kurumsal-kurye", label: "Kurumsal Kurye" },
  { href: "/hizmet-bolgeleri", label: "Hizmet Bolgeleri" },
  { href: "/iletisim", label: "Iletisim" },
];
