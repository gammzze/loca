/* LOCA - Varsayılan veri (seed data). Admin paneli değişiklik yapınca localStorage devreye girer. */
window.LOCA_DEFAULTS = {
  events: [
    { id: 1, title: "Neon Nights Festivali", category: "festival", date: "2027-03-14", time: "20:00",
      venueId: 1, city: "İstanbul", price: 750, capacity: 8000, sold: 6120, featured: true,
      image: "img/banner/banner.png",
      gallery: ["img/banner/bradcam_1.png", "img/performer/1.png", "img/performer/3.png"],
      summary: "Elektronik müziğin 12 sanatçısı tek gecede sahnede.",
      description: "Işık şovları, lazer gösterileri ve 12 saat kesintisiz müzik. Kapılar 18:00'de açılır.",
      features: ["12 sanatçı", "Lazer şov", "Yemek alanı", "Vestiyer"],
      tickets: [{ name: "Genel Giriş", price: 750 }, { name: "VIP", price: 1500 }, { name: "Backstage", price: 3000 }] },
    { id: 2, title: "Kızıl Dalga Konseri", category: "konser", date: "2027-02-21", time: "21:00",
      venueId: 2, city: "Ankara", price: 600, capacity: 3000, sold: 2480, featured: true,
      image: "img/performer/3.png", gallery: ["img/performer/4.png", "img/performer/2.png"],
      summary: "Alternatif rock'ın yeni sesi canlı performansla Ankara'da.",
      description: "Yeni albüm turnesinin Ankara durağı. 2 saatlik set, konuk sanatçılar.",
      features: ["Canlı performans", "Konuk sanatçı", "Ayakta bölüm"],
      tickets: [{ name: "Ayakta", price: 600 }, { name: "Oturmalı", price: 900 }] },
    { id: 3, title: "Yeşil Perde Tiyatro Gecesi", category: "tiyatro", date: "2027-01-30", time: "20:30",
      venueId: 3, city: "İzmir", price: 450, capacity: 600, sold: 410, featured: true,
      image: "img/about/about.png", gallery: ["img/about/about.png", "img/performer/2.png"],
      summary: "Ödüllü kadro ile çağdaş bir komedi.",
      description: "Toplumsal hicvi güldürüyle buluşturan 110 dakikalık oyun. Ara yoktur.",
      features: ["110 dakika", "Ödüllü kadro", "Numaralı koltuk"],
      tickets: [{ name: "Balkon", price: 450 }, { name: "Parter", price: 650 }] },
    { id: 4, title: "Sarı Işık Caz Akşamı", category: "konser", date: "2027-04-05", time: "21:30",
      venueId: 4, city: "İstanbul", price: 500, capacity: 400, sold: 150, featured: false,
      image: "img/program_details/2.png", gallery: ["img/performer/2.png"],
      summary: "Küçük salonda samimi bir caz deneyimi.",
      description: "Trio performansı, masa servisi ile gece boyu caz.",
      features: ["Masa servisi", "Trio", "Akustik salon"],
      tickets: [{ name: "Masa (kişi başı)", price: 500 }] },
    { id: 5, title: "Derbi Heyecanı: Şehir Kupası", category: "spor", date: "2027-05-10", time: "19:00",
      venueId: 5, city: "Bursa", price: 350, capacity: 25000, sold: 18900, featured: true,
      image: "img/blog/blog_4.png", gallery: ["img/blog/blog_4.png"],
      summary: "Sezonun en büyük maçı, tribünlerde yerinizi alın.",
      description: "Kapılar maçtan 2 saat önce açılır. Kimlik kontrolü zorunludur.",
      features: ["Kimlik zorunlu", "Kapalı tribün", "Otopark"],
      tickets: [{ name: "Açık Tribün", price: 350 }, { name: "Kapalı Tribün", price: 700 }] },
    { id: 6, title: "Gece Yarısı Stand-Up", category: "tiyatro", date: "2027-02-08", time: "22:00",
      venueId: 4, city: "İstanbul", price: 300, capacity: 400, sold: 380, featured: false,
      image: "img/performer/1.png", gallery: ["img/performer/4.png"],
      summary: "5 komedyen, 1 sahne, bol kahkaha.",
      description: "Yeni nesil komedyenlerden dolu dolu bir gece.",
      features: ["5 komedyen", "18+"],
      tickets: [{ name: "Genel", price: 300 }] }
  ],

  venues: [
    { id: 1, name: "Loca Arena", city: "İstanbul", capacity: 8000, image: "img/banner/banner.png", address: "Maslak Mah. Sahne Sk. No:1" },
    { id: 2, name: "Başkent Sahne", city: "Ankara", capacity: 3000, image: "img/performer/3.png", address: "Kızılay Mah. Konser Cd. No:12" },
    { id: 3, name: "Ege Kültür Salonu", city: "İzmir", capacity: 600, image: "img/about/about.png", address: "Alsancak Mah. Perde Sk. No:5" },
    { id: 4, name: "Işık Club", city: "İstanbul", capacity: 400, image: "img/program_details/2.png", address: "Beyoğlu Mah. Caz Sk. No:8" },
    { id: 5, name: "Yeşil Vadi Stadyumu", city: "Bursa", capacity: 25000, image: "img/blog/blog_4.png", address: "Nilüfer Mah. Stadyum Cd." }
  ],

  announcements: [
    { id: 1, title: "Erken Rezervasyon Kampanyası", date: "2026-12-01", content: "Neon Nights biletlerinde ilk 1000 alıcıya %20 indirim.", image: "img/banner/bradcam_1.png", pdf: "", word: "" },
    { id: 2, title: "Öğrenci İndirimi Başladı", date: "2026-11-25", content: "Öğrenci kimliğiyle tüm konser biletlerinde %15 indirim.", image: "img/performer/2.png", pdf: "kampanya-sartlari.pdf", word: "" },
    { id: 3, title: "Mobil Bilet Dönemi", date: "2026-11-18", content: "Biletlerinizi artık QR kod ile telefonunuzdan gösterebilirsiniz.", image: "img/performer/4.png", pdf: "", word: "kullanim-kilavuzu.docx" },
    { id: 4, title: "Kızıl Dalga Ek Konser", date: "2026-11-10", content: "Yoğun talep üzerine İstanbul'da ek konser açıldı.", image: "img/performer/3.png", pdf: "", word: "" },
    { id: 5, title: "İade ve Değişim Politikası Güncellendi", date: "2026-10-30", content: "Etkinlikten 72 saat öncesine kadar ücretsiz iptal hakkı.", image: "img/banner/banner.png", pdf: "iade-politikasi.pdf", word: "" },
    { id: 6, title: "Yeni Satış Ofisi Açıldı", date: "2026-10-15", content: "Ankara Kızılay'da yeni bilet satış ofisimiz hizmete girdi.", image: "img/performer/1.png", pdf: "", word: "" }
  ],

  pages: {
    about:   { title: "Hakkımızda",   content: "Loca, Türkiye'nin dört bir yanındaki konser, tiyatro, festival ve spor etkinlikleri için güvenli bilet satış platformudur." },
    mission: { title: "Misyon-Vizyon", content: "Misyonumuz herkesi sevdiği etkinlikle kolayca buluşturmak. Vizyonumuz bölgenin en güvenilir bilet platformu olmak." }
  },

  categories: { konser: "Konser", tiyatro: "Tiyatro", festival: "Festival", spor: "Spor" }
};