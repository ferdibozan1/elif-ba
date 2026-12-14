# Elif-Ba 1.2.1 | GitHub Pages paketi

Bu paket, mevcut Elif-Ba uygulamasının ders yapısını ve kullanıcı ilerlemesini korur. Üç ana ekleme içerir: yerel MP3 harf sesleri, Ateş/Yıldız bilgi baloncukları ve 700 mesajlık Bayram/Kandil arşivi.

## Klasör yapısı

```text
elifba-github-pages/
├── index.html
├── sw.js
├── .nojekyll
├── data/
│   └── bayram-kandil-mesajlari.js
└── audio/
    └── harfler/
        ├── README.md
        ├── .gitkeep
        ├── elif.mp3          # siz ekleyeceksiniz
        ├── be.mp3            # siz ekleyeceksiniz
        ├── te.mp3            # siz ekleyeceksiniz
        ├── se.mp3            # siz ekleyeceksiniz
        ├── cim.mp3           # siz ekleyeceksiniz
        ├── ha.mp3            # siz ekleyeceksiniz
        ├── hi.mp3            # siz ekleyeceksiniz
        ├── dal.mp3           # siz ekleyeceksiniz
        ├── zel.mp3           # siz ekleyeceksiniz
        ├── ra.mp3            # siz ekleyeceksiniz
        ├── ze.mp3            # siz ekleyeceksiniz
        ├── sin.mp3           # siz ekleyeceksiniz
        ├── sin-shin.mp3      # siz ekleyeceksiniz
        ├── sad.mp3           # siz ekleyeceksiniz
        ├── dad.mp3           # siz ekleyeceksiniz
        ├── ti.mp3            # siz ekleyeceksiniz
        ├── zi.mp3            # siz ekleyeceksiniz
        ├── ayn.mp3           # siz ekleyeceksiniz
        ├── ghayn.mp3         # siz ekleyeceksiniz
        ├── fe.mp3            # siz ekleyeceksiniz
        ├── kaf.mp3           # siz ekleyeceksiniz
        ├── kef.mp3           # siz ekleyeceksiniz
        ├── lam.mp3           # siz ekleyeceksiniz
        ├── mim.mp3           # siz ekleyeceksiniz
        ├── nun.mp3           # siz ekleyeceksiniz
        ├── vav.mp3           # siz ekleyeceksiniz
        ├── he.mp3            # siz ekleyeceksiniz
        └── ye.mp3            # siz ekleyeceksiniz
```

## 1. Harf seslerini ekleme

`audio/harfler/README.md` dosyasında 28 harfin dosya adı, eşlemesi ve kayıt önerisi vardır. Bu pakette ses dosyalarının kendisi bulunmaz; kaynak uygulama da güvenilir, lisansı açık ve mahreç doğruluğu onaylanmış 28 kayıt sağlamıyordu. Bilinmeyen kayıtlara rastgele CDN bağlantısı vermek, Kur’an harflerinin yanlış öğretilmesi riskini doğuracağı için tercih edilmedi.

**Harfe basıldığında uygulama doğrudan `new Audio('audio/harfler/<harf>.mp3')` mantığıyla ilgili dosyayı çalar.** MP3 bulunmazsa tek seferlik bilgi mesajı çıkar; harf sesi tarayıcı TTS'sine gönderilmez. Bu nedenle 28 doğru MP3 kaydını eklemeden harf sesleri tamamlanmış sayılmaz.

## 2. Mesaj arşivi

`data/bayram-kandil-mesajlari.js` dosyasında her biri 100 mesaj içeren 7 kategori ve toplam 700 mesaj bulunur:

- Ramazan Bayramı Mesajları
- Kurban Bayramı Mesajları
- Regaip Kandili Mesajları
- Miraç Kandili Mesajları
- Berat Kandili Mesajları
- Kadir Gecesi Mesajları
- Mevlid Kandili Mesajları

Arşivde arama, sayfalama, tek tıkla kopyalama ve WhatsApp paylaşımı vardır. Metinler özgün dua/tebrik metinleridir; ayet veya hadislerden esinlenilen düşünceler doğrudan kaynak alıntısı gibi gösterilmez.

## 3. GitHub Pages'e yükleme

1. Bu klasörün **içindeki tüm dosyaları** GitHub deposunun kök dizinine yükleyin. `index.html` depo kökünde olmalıdır.
2. Repository → **Settings → Pages** bölümünde kaynağı `Deploy from a branch` seçin.
3. Branch olarak `main`, klasör olarak `/ (root)` seçip kaydedin.
4. Yayınlanan sayfayı HTTPS üzerinden açın. `sw.js` aynı klasörde kaldığı için servis çalışanı proje alt yoluna uygun olarak kaydedilir.
5. 28 MP3'ü tam dosya adlarıyla `audio/harfler/` klasörüne ekleyip yeniden commit edin.

## 4. Tarayıcı ve ses davranışı

- Harfler: yerel MP3, cihaz TTS'si kullanılmaz.
- Kelime ve sure metinleri: mevcut cihaz Arapça sesi / mevcut çevrimiçi TTS yedeği korunur.
- Yerel MP3 adresleri göreli URL ile çözülür; GitHub Pages'in `/<repo>/` alt yolunda da çalışır.
- Ses çalma, kullanıcı tıklamasıyla başlar; tarayıcıların otomatik ses oynatma politikası nedeniyle sayfa açılır açılmaz ses garantisi verilemez.
- WhatsApp butonu `https://wa.me/` bağlantısı açar.
- Kopyalama güvenli HTTPS'te Clipboard API, desteklenmediğinde textarea yedeğini kullanır.

## 5. Dosyaları değiştirme

Uygulamanın mevcut kullanıcı/ilerleme verisi `localStorage` anahtarı `kq` altında kalır. Yeni sürüm aynı uygulama kimliğini korur. Yayına geçmeden önce eski sürümdeki kullanıcı verilerinin yedeğini almanız önerilir.

## Bilinen sınırlamalar

- Bu pakette 28 MP3'ün ses verisi bulunmaz; kayıtların doğru mahreçle bir öğretici tarafından hazırlanması gerekir.
- Google Translate'in mevcut çevrimiçi TTS yedeği resmi/garantili bir geliştirici API'si değildir; kelime/sure TTS'si servis değişikliklerinden etkilenebilir. Tekil harflerin bu servise düşmesi engellenmiştir.
- Web bildirimlerinin tarayıcı kapalıyken gönderilmesi için ayrıca Web Push sunucusu gerekir; statik GitHub Pages tek başına arka planda bildirim planlayamaz.


## 6. Ana sayfaya dönüş ve gezinme (1.2.1)

- Üstteki Elif-Ba logosu artık klavye ve dokunmatik erişimine uygun bir ana sayfa düğmesidir.
- Logo, hangi bölüm veya alt ekranda olursanız olun kullanıcıyı `Temel` ana ekranına döndürür.
- Bayram/Kandil mesajları ekranındaki `Ana Sayfa` düğmesi de aynı merkezi `goMain()` yönlendirmesini kullanır.
- Dönüş sırasında açık ses oynatımı durdurulur, mesaj arşivi arama/sayfa durumu sıfırlanır ve kullanıcının ilerleme kaydı korunur.

## 7. QA notları

Bu sürümde otomatik tarayıcı testiyle oturum açma, Bayram/Kandil bölümüne giriş, yedi alt kategori arasında geçiş, Ana Sayfa dönüşü, logo dönüşü, mesaj arama ve sayfalama akışları kontrol edilmiştir. Gerçek harf MP3 dosyaları pakette bulunmadığından ses dosyalarının gerçek oynatma testi yapılamaz; 28 MP3 dosyası hâlâ kullanıcı tarafından `audio/harfler/` klasörüne eklenmelidir.

- 1.2.1 QA sırasında ders yolundaki dekoratif yatay kaydırma dar ekranlarda yatay taşmaya neden oluyordu; mobil/tablet ekranları için kaydırma mesafesi ölçeklendi.
