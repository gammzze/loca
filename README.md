# Loca – Etkinlik Bilet Satış Web Sitesi

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Bootstrap 4](https://img.shields.io/badge/Bootstrap-4-7952B3?logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-canl%C4%B1-222?logo=github)

Konser, tiyatro, festival ve spor etkinlikleri için bilet satışı yapan kurgusal bir platform. **TBL303 Web Tasarımı** dersi projesi olarak, hazır bir responsive şablon özelleştirilerek geliştirildi. Sunucu kodu yoktur; içerik yönetimi tarayıcıda çalışan bir yönetim paneliyle yapılır.

- **Canlı site:** https://gammzze.github.io/loca/
- **Yönetim paneli:** https://gammzze.github.io/loca/admin/login.html (demo hesap: `admin` / `loca2026`)

> Etkinlik, mekan, adres, telefon ve istatistik bilgileri kurgusaldır.

## Ekran görüntüleri

| Ana sayfa | Etkinlikler |
|---|---|
| ![Ana sayfa](docs/screenshots/home.png) | ![Etkinlikler](docs/screenshots/events.png) |

![Rakamlarla Loca](docs/screenshots/stats.png)

## Özellikler

**Site**
- Responsive tasarım (telefon, tablet, masaüstü), mobilde hamburger menü
- Alt menülü ortak üst menü ve footer (`layout.js` ile tek kaynaktan)
- Ana sayfada otomatik dönen, tıklanabilir etkinlik slider'ı
- Etkinlik listesi: kategori filtresi, arama, tarih/fiyat sıralaması
- Etkinlik detay sayfası: açıklama, özellikler, galeri, bilet türleri, sepete ekleme
- Duyurular: modal pencerede açılır (resim, PDF, Word eki), "Daha Fazla" ile tümü yeniden eskiye listelenir
- Hakkımızda, Misyon-Vizyon, Mekanlar, Satış Ofisleri, Müşteri Hizmetleri (SSS)
- Rakamlarla Loca: sayaçlar ve Chart.js grafikleri
- İletişim: Google Map ve doğrulamalı şikayet/öneri formu (`mailto:` ile e-posta)
- Erişilebilirlik: "içeriğe geç" bağlantısı, klavye odak göstergesi, ARIA etiketleri, `prefers-reduced-motion`

**Yönetim paneli**
- Giriş koruması (oturum kontrolü)
- Dashboard: sayılar ve kategoriye göre satış grafiği
- Etkinlik ekleme, düzenleme, silme (bilet türleri, ana görsel, galeri, slider'da öne çıkarma)
- Duyuru ekleme, düzenleme, silme (başlık, içerik, resim, PDF, Word)
- Hakkımızda ve Misyon-Vizyon metinlerini düzenleme
- İletişim formundan gelen mesajları görme, yanıtlama, silme

## Teknolojiler

HTML5, CSS3, Bootstrap 4, JavaScript, jQuery, Owl Carousel, Chart.js, `localStorage`, Git, GitHub Pages.

## Mimari

```
js/data.js     Varsayılan veriler (etkinlik, mekan, duyuru, sayfa metinleri)
js/store.js    Veri katmanı (Repository Pattern): all / get / add / update / remove
js/layout.js   Ortak header ve footer
js/*.js        Her sayfanın kendi betiği (home, events, detail, announcements...)
admin/         Yönetim paneli sayfaları
js/admin-*.js  Yönetim paneli betikleri
css/custom.css Şablonun stillerini ezen özel stiller (renk paleti CSS değişkenleriyle)
```

Site ve yönetim paneli aynı veri katmanını (`store.js`) kullanır. Yönetim panelinde yapılan değişiklikler tarayıcının `localStorage` alanına yazılır; site açılırken önce bu alana bakar, kayıt yoksa varsayılan verileri kullanır.

## Yerelde çalıştırma

1. Depoyu indir: `git clone https://github.com/gammzze/loca.git`
2. VS Code'da klasörü aç ve **Live Server** eklentisiyle `index.html`'i çalıştır.
   Alternatif: klasörde `python -m http.server 8000` çalıştırıp `http://localhost:8000` adresini aç.

Sayfaları doğrudan `file://` ile açmak yerine bir yerel sunucu kullan, aksi halde `localStorage` verisi sayfalar arasında tutarsız olabilir.

## Sınırlılıklar

- Yönetim paneli girişi tarayıcıda kontrol edilir; gerçek bir güvenlik katmanı değildir.
- Veriler yalnızca değişikliğin yapıldığı tarayıcıda görünür (`localStorage`, yaklaşık 5 MB).
- Yüklenen resimler küçültülür, PDF/Word ekleri 1 MB ile sınırlıdır.
- Şikayet/öneri formu `mailto:` ile kullanıcının e-posta uygulamasını açar.
- Harita ve grafikler internet bağlantısı gerektirir.

Gerçek bir sistemde veri katmanı REST API ve veritabanına (örneğin ASP.NET Core + MSSQL), giriş ise sunucu tarafı kimlik doğrulamaya (örneğin ASP.NET Core Identity) bağlanır.

## Şablon

Bu proje, ThemeWagon üzerinde yayımlanan, Colorlib tarafından hazırlanan **EventCon** şablonu temel alınarak geliştirilmiştir:
https://themewagon.com/themes/free-bootstrap-4-html5-event-website-template-eventcon/

Şablonun telif bilgisi (Colorlib) footer'da korunmuştur. Şablon görselleri Unsplash kaynaklıdır.

## Geliştirici

**Gamze Ayar** – 241307033
Kocaeli Üniversitesi, Bilişim Sistemleri Mühendisliği
TBL303 Web Tasarımı Dersi, 2026–2027 Güz Dönemi
