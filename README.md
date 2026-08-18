<div align="center">

# ABDAYS

### Akademik Bütçe ve Dinamik Onay Yönetim Sistemi

Üniversitelerdeki araştırma projelerinin bütçe takibini ve satın alma onay süreçlerini uçtan uca yöneten bir web uygulaması.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)](https://expressjs.com)
[![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org)

</div>

---

## İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Neden Bu Projeyi Yaptık](#neden-bu-projeyi-yaptık)
- [Öne Çıkan Özellikler](#öne-çıkan-özellikler)
- [Teknoloji Yığını](#teknoloji-yığını)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [Demo Hesapları](#demo-hesapları)
- [Roller ve Yetkiler](#roller-ve-yetkiler)
- [İş Akışı](#iş-akışı)
- [Bütçe Mantığı](#bütçe-mantığı)
- [API Uç Noktaları](#api-uç-noktaları)
- [Proje Yapısı](#proje-yapısı)
- [Mimari ve Tasarım Kararları](#mimari-ve-tasarım-kararları)
- [Referans Verisi](#referans-verisi)
- [Yapılandırma](#yapılandırma)
- [Dokümantasyon](#dokümantasyon)
- [Ekip](#ekip)

---

## Proje Hakkında

ABDAYS'i, bir üniversitedeki araştırma projelerinin bütçesini ve satın alma taleplerinin onay sürecini tek bir yerden yönetebilmek için geliştirdik. Bir araştırmacı, projesinin bütçe kaleminden satın alma talebi oluşturuyor; talep tutarına göre sistem onay zincirini kendisi belirliyor ve talebi ilgili kişilere sırayla yönlendiriyor. Bütçe, süreç boyunca gerçek zamanlı olarak takip ediliyor.

Uygulamayı **React + Express + SQLite** ile tek klasörlü, katmanlı bir monolit olarak kurguladık. `npm install` ve `npm start` dışında hiçbir ek kuruluma ihtiyaç duymuyor: veritabanı ilk çalıştırmada kendini oluşturuyor, kullanıcıları ve referans verilerini yüklüyor.

> [!NOTE]
> Bu proje bir yazılım mühendisliği ders projesi kapsamında **Emre Turan, Büşra Ay ve Burak Kaan Karacay** tarafından geliştirildi. Kullanılan mimari kararların ve tasarım desenlerinin ayrıntılı gerekçelerini [Yazılım Tasarım Belgesi'nde](./docs/ABDAYS_SDD.md) bulabilirsiniz.

## Neden Bu Projeyi Yaptık

Akademik projelerde satın alma süreci çoğunlukla e-posta ve Excel dosyaları üzerinden yürüyor. Bu da üç temel soruna yol açıyor:

- **Bütçe görünürlüğü yok.** Araştırmacı, onay bekleyen taleplerini hesaba katarak kalan bütçesini anlık olarak göremiyor.
- **Onay zinciri kod içine gömülü kalıyor.** Tutar limiti değiştiğinde süreç yeniden yazılmak zorunda kalıyor.
- **Süreç takibi manuel.** Talebin hangi aşamada olduğu, kimin üzerinde beklediği kayıt altında değil.

Biz de bu üç noktayı merkeze aldık: bütçeyi rezerv mantığıyla anlık takip eden, onay kurallarını veritabanından okuyan ve her adımı bildirimle kayıt altına alan bir sistem tasarladık.

## Öne Çıkan Özellikler

| Özellik | Açıklama |
| :--- | :--- |
| **Dinamik onay zinciri** | Onay adımları koda gömülü değil; `approval_rules` tablosundan okunur. Yönetici arayüzden limit ve rol sırasını değiştirebilir. |
| **Rezerv (committed) bütçe mantığı** | Onaya gönderilen talep tutarı bütçe kaleminde bloke edilir, nihai onayda harcamaya dönüşür, redde geri serbest bırakılır. |
| **Rol tabanlı erişim (RBAC)** | Araştırmacı, Mali İşler Uzmanı, Dekan ve Sistem Yöneticisi rollerinin gördüğü menü, sayfa ve API uçları birbirinden ayrılmıştır. |
| **JWT oturum yönetimi** | `bcryptjs` ile hashlenmiş parolalar ve 8 saatlik JWT oturumu. Güçlü parola politikası backend'de doğrulanır. |
| **Bildirim merkezi** | Talep gönderimi, onay, red ve revizyon adımlarında ilgili rollere bildirim düşer; okundu durumu takip edilir. |
| **Veritabanı güdümlü form** | Talep formundaki kategoriler, katalog kalemleri, satın alma yöntemleri ve öncelikler sabit dizilerden değil veritabanından gelir. |
| **Belge yükleme** | Proforma ve fatura gibi ekler `multer` ile talebe iliştirilir. |
| **Grafiksel raporlama** | `Recharts` ile bütçe tüketim oranları ve talep durum dağılımı görselleştirilir. |
| **Responsive arayüz** | Tailwind CSS ile mobil ve masaüstü uyumlu dashboard ekranları. |

## Teknoloji Yığını

**Frontend**

- React 18 + React Router 6
- Tailwind CSS 3
- Axios (JWT'yi isteklere otomatik ekleyen merkezi HTTP istemcisi)
- Recharts (grafikler), Lucide React (ikonlar)
- Vite 6 (derleme ve geliştirme sunucusu)

**Backend**

- Node.js + Express 4
- SQLite (`better-sqlite3`)
- `jsonwebtoken` (kimlik doğrulama), `bcryptjs` (parola hashleme)
- `multer` (dosya yükleme)

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18 veya üzeri
- npm

### Kurulum

```bash
git clone https://github.com/<kullanici-adiniz>/ABDAYS-Akademik-Butce-ve-Dinamik-Onay-Yonetim-Sistemi.git
cd ABDAYS-Akademik-Butce-ve-Dinamik-Onay-Yonetim-Sistemi
npm install
```

### Üretim Modu

```bash
npm start
```

`npm start`, çalışmadan önce frontend'i otomatik derler (`prestart`) ve Express uygulaması aynı origin üzerinden hem API'yi hem arayüzü servis eder.

- Uygulama: <http://localhost:3001>
- Health check: <http://localhost:3001/api/v1/health>

### Geliştirme Modu

```bash
npm run dev
```

Frontend ve backend'i eşzamanlı ayağa kaldırır:

- Frontend (Vite, HMR açık): <http://localhost:5173>
- Backend API: <http://localhost:3001>

### İlk Çalıştırmada Ne Olur

Uygulama, veritabanı dosyası yoksa şunları otomatik olarak yapar:

1. SQLite veritabanını ve tablo şemalarını oluşturur
2. Rolleri, demo kullanıcılarını ve onay kurallarını yükler
3. Örnek proje ve bütçe kalemlerini üretir
4. Referans kataloglarını (kategori, katalog kalemi, satın alma yöntemi, öncelik) doldurur
5. Örnek talep ve bildirim kayıtlarını oluşturur

## Demo Hesapları

Tüm hesapların parolası: `Abdays2026!`

| Rol | E-posta |
| :--- | :--- |
| Sistem Yöneticisi | `admin@abdays.edu.tr` |
| Araştırmacı | `arastirmaci@abdays.edu.tr` |
| Mali İşler Uzmanı | `uzman@abdays.edu.tr` |
| Dekan | `dekan@abdays.edu.tr` |

> [!WARNING]
> Bu hesaplar yalnızca demo amaçlıdır. Gerçek bir ortamda kullanmadan önce parolaları değiştirin ve `JWT_SECRET` değerini mutlaka ortam değişkeni olarak tanımlayın.

## Roller ve Yetkiler

| Rol | Yapabildikleri |
| :--- | :--- |
| **Araştırmacı** | `/register` üzerinden kendisi kayıt olur; kayıt sonrası otomatik başlangıç projesi ve bütçe kalemleri tanımlanır. Talep oluşturur, taslak kaydeder, revizyon isteklerini düzenler, kendi projelerinin bütçesini izler. |
| **Mali İşler Uzmanı** | Onay kuyruğundaki talepleri onaylar, reddeder veya revizyona gönderir. Bütçe durumunu izler. |
| **Dekan** | Limit üstü taleplerde ikinci onay merciidir. Nihai onayı verir. |
| **Sistem Yöneticisi** | Kullanıcı ve proje yönetimi yapar, bütçe tanımlar, dinamik onay kurallarını ekler/düzenler/siler. |

Giriş yapan kullanıcı, `DashboardRouterPage` üzerinden rolüne uygun panele otomatik yönlendirilir. Onay rolleri kurumsal hesap olarak sistemde hazır gelir, arayüzden kayıt olunamaz.

## İş Akışı

```mermaid
flowchart TD
    A[Araştırmacı giriş yapar] --> B[Proje ve bütçe kalemi seçer]
    B --> C[Satın alma talebi oluşturur]
    C --> D{Taslak mı?}
    D -- Evet --> E[Taslak kaydedilir<br/>bütçe ayrılmaz]
    E --> C
    D -- Hayır --> F[Onaya gönderilir<br/>tutar committed olarak rezerve edilir]
    F --> G[Mali İşler Uzmanı inceler]
    G -- Red / Revizyon --> H[Rezerv serbest bırakılır]
    H --> C
    G -- Onay --> I{Tutar >= 10.000 TL?}
    I -- Hayır --> K[Nihai onay]
    I -- Evet --> J[Dekan inceler]
    J -- Red / Revizyon --> H
    J -- Onay --> K
    K --> L[Rezerv, spent_amount alanına aktarılır]
```

Her adımda ilgili kullanıcılara bildirim düşer ve talep geçmişine kayıt işlenir.

## Bütçe Mantığı

Bütçeyi üç ayrı değer üzerinden takip ediyoruz. Bu ayrım sayesinde araştırmacı, onay bekleyen taleplerini de hesaba katarak gerçekten harcayabileceği tutarı görebiliyor:

| Alan | Anlamı | Ne zaman değişir |
| :--- | :--- | :--- |
| `allocated_amount` | Bütçe kalemine tahsis edilen toplam tutar | Yönetici tanımladığında |
| `committed_amount` | Onay sürecinde bekleyen, geçici olarak rezerve edilmiş tutar | Talep onaya gönderildiğinde artar; red/revizyonda azalır |
| `spent_amount` | Nihai onay almış, harcanmış kabul edilen tutar | Onay zinciri tamamlandığında artar |

**Kullanılabilir bakiye = `allocated_amount` − `committed_amount` − `spent_amount`**

Bakiye kontrolü yalnızca arayüzde değil, backend'de de yapılır; yetersiz bakiyeli talep API katmanında reddedilir.

## API Uç Noktaları

Tüm uçlar `/api/v1` ön eki altındadır. Kimlik doğrulama gerektiren isteklerde `Authorization: Bearer <token>` başlığı beklenir.

### Kimlik Doğrulama

| Metot | Uç Nokta | Açıklama |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Giriş yapar, JWT döner |
| `POST` | `/auth/register` | Araştırmacı kaydı oluşturur ve oturum açar |
| `GET` | `/auth/me` | Aktif oturumun kullanıcı bilgisini döner |
| `GET` | `/auth/password-policy` | Parola kurallarını döner |

### Projeler ve Talepler

| Metot | Uç Nokta | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/projects` | Kullanıcının erişebildiği projeleri ve bütçe kalemlerini listeler |
| `GET` | `/dashboard/summary` | Role göre KPI özetini döner |
| `GET` | `/reference-data/request-form` | Talep formunun referans verilerini döner |
| `GET` | `/requests` | Talepleri listeler (filtreleme destekli) |
| `GET` | `/requests/:requestId` | Tek bir talebin detayını döner |
| `POST` | `/requests` | Yeni talep oluşturur (dosya eki destekli) |
| `PUT` | `/requests/:requestId` | Talebi günceller (dosya eki destekli) |

### Onaylar ve Bildirimler

| Metot | Uç Nokta | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/approvals/queue` | Onay bekleyen talepleri listeler |
| `POST` | `/approvals/:requestId/actions` | Onay, red veya revizyon aksiyonunu uygular |
| `GET` | `/notifications` | Bildirimleri listeler |
| `POST` | `/notifications/:notificationId/read` | Tek bildirimi okundu işaretler |
| `POST` | `/notifications/read-all` | Tüm bildirimleri okundu işaretler |

### Yönetim (`system_admin` rolü)

| Metot | Uç Nokta | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/admin/dashboard` | Yönetici gösterge paneli verisi |
| `GET` `POST` | `/admin/users` | Kullanıcıları listeler / oluşturur |
| `PATCH` | `/admin/users/:userId` | Kullanıcıyı günceller |
| `GET` `POST` | `/admin/projects` | Projeleri listeler / oluşturur |
| `PATCH` | `/admin/projects/:projectId/budget` | Proje bütçesini günceller |
| `GET` `POST` | `/admin/approval-rules` | Onay kurallarını listeler / ekler |
| `PATCH` `DELETE` | `/admin/approval-rules/:ruleId` | Onay kuralını günceller / siler |
| `GET` | `/admin/researchers` | Araştırmacıları listeler |
| `GET` | `/admin/budget-categories` | Bütçe kategorilerini listeler |

Uç noktaların istek/yanıt gövdeleri [SDD'nin 7. bölümünde](./docs/ABDAYS_SDD.md) ayrıntılı olarak tanımlıdır.

## Proje Yapısı

Projeyi, frontend ve backend'in aynı klasör altında ama net bir sorumluluk ayrımıyla (Separation of Concerns) durduğu modüler bir monolit olarak yapılandırdık.

```text
abdays/
├── docs/                          # Dokümantasyon
│   └── ABDAYS_SDD.md              # Yazılım Tasarım Belgesi
├── server/                        # Express REST API & veritabanı katmanı
│   ├── config.js                  # Port, JWT anahtarı, dosya yolları
│   ├── database.js                # SQLite bağlantısı, şema ve seed yönetimi
│   ├── index.js                   # Sunucu giriş noktası, middleware ve rota kaydı
│   ├── data/                      # SQLite veritabanı dosyaları
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT doğrulama ve rol tabanlı yetkilendirme
│   ├── routes/                    # API uç noktaları
│   │   ├── adminRoutes.js         # Kullanıcı, proje ve onay kuralı yönetimi
│   │   ├── approvalRoutes.js      # Onay zinciri kararları
│   │   ├── authRoutes.js          # Giriş, kayıt, profil
│   │   ├── notificationRoutes.js  # Bildirim işlemleri
│   │   ├── projectRoutes.js       # Proje, bütçe ve referans verisi
│   │   └── requestRoutes.js       # Satın alma talepleri
│   ├── services/                  # İş mantığı ve SQL sorgu katmanı
│   │   ├── adminService.js        # Yönetici eylemleri ve dinamik kurallar
│   │   ├── dashboardService.js    # Rol bazlı KPI toplama sorguları
│   │   ├── notificationService.js # Bildirim üretimi ve dağıtımı
│   │   ├── projectService.js      # Proje limitleri ve bakiye kontrolleri
│   │   ├── requestService.js      # Talep süreci ve committed bütçe geçişleri
│   │   └── userService.js         # Kullanıcı oluşturma ve doğrulama
│   ├── uploads/                   # Talebe eklenen proforma/fatura belgeleri
│   └── utils/
│       ├── auth.js                # bcrypt hashleme ve JWT üretimi/çözümü
│       └── errors.js              # Standart hata sınıfları ve merkezi yakalama
└── src/                           # React + Tailwind istemci uygulaması
    ├── main.jsx                   # React giriş noktası
    ├── index.css                  # Global stiller ve Tailwind yönergeleri
    ├── context/
    │   └── AuthContext.jsx        # Oturum durumu ve yetkilendirme sağlayıcısı
    ├── hooks/
    │   └── useAuth.js             # AuthContext erişim hook'u
    ├── router/
    │   └── index.jsx              # Rota tanımları ve ProtectedRoute sarmalı
    ├── services/                  # Backend API iletişim katmanı
    │   ├── http.js                # JWT'yi otomatik ekleyen HTTP istemcisi
    │   ├── adminService.js
    │   ├── authService.js
    │   ├── notificationService.js
    │   ├── projectService.js
    │   └── requestService.js
    ├── layouts/
    │   └── AppShell.jsx           # Navbar + Sidebar ana iskeleti
    ├── components/                # Yeniden kullanılabilir arayüz bileşenleri
    │   ├── layout/                # Navbar, Sidebar, NotificationsPopover
    │   ├── dashboard/             # DashboardHeader, StatsCard, ProjectCard,
    │   │                          # ApprovalQueueTable
    │   ├── forms/                 # PurchaseRequestForm
    │   ├── requests/              # RequestHistoryTable
    │   ├── charts/                # BudgetStatusChart, RequestStatusChart
    │   └── shared/                # ProtectedRoute, StatusBadge, SectionCard,
    │                              # LoadingSpinner
    ├── pages/                     # Rota bazlı tam ekran sayfalar
    │   ├── LoginPage.jsx          # Giriş
    │   ├── RegisterPage.jsx       # Araştırmacı kaydı
    │   ├── DashboardRouterPage.jsx        # Role göre panel yönlendirici
    │   ├── ResearcherDashboardPage.jsx    # Araştırmacı paneli
    │   ├── ApproverDashboardPage.jsx      # Uzman & Dekan paneli
    │   ├── AdminDashboardPage.jsx         # Yönetici paneli
    │   ├── ProjectsPage.jsx               # Projeler ve bütçe detayı
    │   ├── RequestsPage.jsx               # Talep listesi
    │   ├── RequestNewPage.jsx             # Yeni talep
    │   ├── ApprovalsPage.jsx              # Onay geçmişi ve süreç takibi
    │   ├── ReportsPage.jsx                # Grafiksel raporlar
    │   ├── AdminUsersPage.jsx             # Kullanıcı yönetimi
    │   ├── AdminProjectsPage.jsx          # Proje yönetimi
    │   └── AdminApprovalRulesPage.jsx     # Onay kuralı yönetimi
    └── utils/
        ├── authStorage.js         # JWT'nin tarayıcıda saklanması
        ├── formatters.js          # TRY para birimi ve tarih biçimlendirme
        └── notificationStrategies.jsx  # Bildirim türüne göre şablon üreten
                                        # Strategy Pattern uygulaması
```

## Mimari ve Tasarım Kararları

**Katmanlı monolit.** Bütçe tutarlılığı bu projede en kritik gereksinim olduğu için tüm işlemlerin tek bir veritabanı üzerinden ACID garantisiyle yürümesini istedik. Mikroservis yerine katmanlı monolit seçmemizin nedeni buydu; ayrıca tek komutla kurulum ve düşük kaynak tüketimi de akademik bir proje için belirleyici oldu.

**Bileşen tabanlı arayüz.** React bileşenlerini (`ProjectCard`, `SectionCard`, `StatusBadge`) bağımsız ve yeniden kullanılabilir parçalar olarak tasarladık; böylece bir bileşendeki değişiklik uygulamanın geri kalanını etkilemiyor.

**Kullandığımız tasarım desenleri:**

| Desen | Kategori | Nerede |
| :--- | :--- | :--- |
| **Singleton** | Creational | `server/database.js` içindeki SQLite bağlantısı uygulama genelinde tek örnek olarak dışa aktarılır. |
| **Provider** | Structural | `AuthContext`, oturum bilgisini tüm bileşen ağacına yapısal olarak dağıtır. |
| **Strategy** | Behavioral | Onay zinciri, tutara göre `approval_rules` tablosundan strateji seçer; kod limiti bilmez. |
| **Strategy** | Behavioral | `notificationStrategies.jsx`, bildirim türüne göre ikon ve renk paletini üretir; yeni tür eklerken UI bileşenlerine dokunulmaz. |

**Uyguladığımız prensipler:** Anlamlı isimlendirme, Single Responsibility, DRY ve KISS. Ayrıntılı gerekçeler için [SDD bölüm 11](./docs/ABDAYS_SDD.md).

## Referans Verisi

Talep formundaki seçimli alanların hiçbiri kod içinde sabit dizi olarak tutulmuyor; hepsi veritabanından besleniyor:

- Bütçe kategorileri
- Bütçe kalemleri
- Katalog kalemleri
- Satın alma yöntemleri
- Öncelikler

Seed edilen referans verilerini, TÜBİTAK proje bütçe kalemleri ile İTÜ BAP başvuru ve harcama rehberlerindeki yaygın kategorilere bakarak hazırladık. Bu yüzden formda makine-teçhizat, sarf malzemesi, hizmet alımı, seyahat, yazılım/lisans ve kitap/yayın gibi gerçekçi alanlar yer alıyor.

## Yapılandırma

Sunucu ayarları [`server/config.js`](./server/config.js) dosyasında tanımlıdır ve ortam değişkenleriyle geçersiz kılınabilir:

| Değişken | Varsayılan | Açıklama |
| :--- | :--- | :--- |
| `PORT` | `3001` | Express sunucusunun dinlediği port |
| `JWT_SECRET` | `abdays-dev-secret` | JWT imzalama anahtarı — üretimde mutlaka değiştirin |

Oturum süresi 8 saat olarak sabitlenmiştir. Veritabanı `server/data/abdays.sqlite`, yüklenen dosyalar `server/uploads/` altında tutulur.

## Dokümantasyon

- **[Yazılım Tasarım Belgesi (SDD)](./docs/ABDAYS_SDD.md)** — Mimari görünümler, veri tasarımı, veritabanı şeması, arayüz tasarımı, dinamik akışlar, API sözleşmesi, güvenlik ve test metodolojisi.

## Ekip

Bu projeyi üç kişilik bir ekip olarak birlikte geliştirdik.

| İsim | Rol |
| :--- | :--- |
| **Emre Turan** | Geliştirici |
| **Büşra Ay** | Geliştirici |
| **Burak Kaan Karacay** | Geliştirici |
