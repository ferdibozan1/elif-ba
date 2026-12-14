# Elif-Ba 1.2.1 | QA Raporu

## Yapılan düzeltmeler

1. Bayram/Kandil ekranındaki `Ana Sayfa` düğmesi artık `goMain()` fonksiyonunu çağırır. Bu fonksiyon aktif sekmeyi `m` (Temel) olarak sıfırlar ve ana öğrenme ekranını açar.
2. Üstteki Elif-Ba logosu erişilebilir, klavye ile odaklanabilir bir düğmeye dönüştürülmüştür. Logo tüm bölümlerden ve ders/ayar alt ekranlarından ana ekrana döner.
3. Ana sayfaya dönüşte ses oynatımı durdurulur; mesaj arşivinin kategori, sayfa ve arama durumu temizlenir. Kullanıcının ilerleme verisi korunur.
4. Dar ekranlarda ders yolunun dekoratif yatay kaydırması ölçeklenerek yatay sayfa taşması giderilmiştir.
5. Service Worker önbellek sürümü `1.2.1` olarak yükseltilmiştir.

## Otomatik QA sonuçları

- Chromium tabanlı başsız tarayıcıda giriş ve ana ekran akışı test edildi.
- Tüm ana bölüm sekmelerinden (mesaj arşivi, imsakiye, Yâsîn, Tebâreke, Amme, hadisler, siyer, halifeler, İslam şartları, abdest/gusül, dua/zikir) logo ile ana sayfaya dönüş test edildi.
- Mesaj arşivindeki 7 alt kategori, arama, sonraki/önceki sayfa, kopyalama ve WhatsApp paylaşım bağlantısı test edildi.
- Bayram/Kandil ekranındaki `Ana Sayfa` düğmesinin aktif sekmeyi Temel'e sıfırladığı doğrulandı.
- Ders giriş ekranı, Ayarlar ve Gizlilik ekranlarından logo dönüşü ve geri akışları test edildi.
- 320, 360, 390 ve 768 piksel görünüm genişliklerinde yatay taşma kontrol edildi; taşma bulunmadı.
- Çalışma anında yakalanan JavaScript hatası: 0.
- Statik HTML'de yinelenen ID: 0.
- Ana HTML, mesaj veri dosyası ve Service Worker JavaScript sözdizimi kontrollerini geçti.
- Mesaj verisi: 7 kategori, her kategoride 100 mesaj, toplam 700; kategori içi tekrar bulunmadı.

## Bilinen / çözülmemiş varlık durumu

`audio/harfler/` klasöründe 28 harfe ait gerçek MP3 kaydı bu pakete dahil değildir. Harfler için yerel MP3 oynatma eşlemesi ve dosya adları hazırdır; ancak doğru mahreç kaydı olmayan sahte/sessiz dosya oluşturulmamıştır. Harf seslerinin tamamlanması için `audio/harfler/README.md` içindeki dosyaların öğretici tarafından onaylanmış kayıtlarla doldurulması gerekir.

Tarayıcı QA testi Chromium üzerinde, mesaj veri dosyası HTML içine test amacıyla gömülerek izole sayfada yürütüldü. Gerçek GitHub Pages sunucusunda dağıtım testi ve fiziksel iOS/Safari/Android/Firefox testi bu ortamda yapılamadı. Google Translate çevrimiçi TTS servisi ve kullanıcının gerçek MP3 kayıtlarının medya oynatma testi de bu nedenle kapsam dışıdır.
