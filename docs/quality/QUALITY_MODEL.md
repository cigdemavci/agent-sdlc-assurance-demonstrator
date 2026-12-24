# Agent Destekli SDLC Demonstrator kalite modeli

- **Belge durumu:** Kalite modeli adayı; ürün kabulü veya kapı onayı değildir.
- **Değerlendirme durumu:** `NOT_EVALUATED` — aşağıdaki tüm kısıtlar; bu belge değişikliği çalıştırma kanıtı içermez.
- **İncelenen kaynak:** [cigdemavci/agent-sdlc-assurance-demonstrator@961122762a3a](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/961122762a3aa138bcef3c5b20649ce1e74fdfec) (`main`)
- **Kaynak commit / tree:** `961122762a3aa138bcef3c5b20649ce1e74fdfec` / `70286ff37b1471c0308ceeb14eb821faf8258e3c`
- **Hazırlandı:** 2026-12-24
- **Gezinme:** [README](../../README.md)

## Amaç ve mevcut olgunluk

Risk–kapı matrisi, GSN defeater ağacı, stokastik güvenilirlik formülleri ve temsili provenance/audit görünümünün eğitim amaçlı doğruluğu.

Ana dal çevrimdışı çalışabilen tek HTML gösterimidir. Gerçek CI zorlaması, imzalama, repository yetkisi veya operasyonel güvence sağlamaz. Mevcut otomatik test paketi yoktur; bu model test sonucu veya gerçek bir merge kararı üretmez.

## Kaynak önceliği ve ilgili çalışmalar

[README](../../README.md) ve [index.html](../../index.html) kaynak alınır. Yerleşik clean, prompt injection, slopsquatting, test bypass, MCP poisoning ve EGS-CC senaryoları yalnız kurgusal eğitim girdileridir. GSN ve gate renkleri gerçek hizmet kabul kaydı değildir.

[PR #2](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/pull/2) iş listesi ve [PR #1](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/pull/1) süreç uyarlaması taslaktır.

## Kalite modelinin uyarlanması ve yorum

Bu özgün proje uyarlaması [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) ürün kalite modeli ve [ISO/IEC 25023:2016](https://www.iso.org/standard/35747.html) ölçüm bağlamının kamuya açık açıklamalarından esinlenir. Standart metni kopyalanmaz ve uygunluk iddiası kurulmaz. Seçilen nitelikler projenin ilgili kaygılarını kapsar; standardın tümünü uygulama iddiası taşımaz. Eşikler depo kaynağına veya açıkça önerilmiş protokole dayanır; ISO'ya atfedilen hayalî sayılar değildir.

Eşik kökeni ile sonuç ayrı alanlardır: **existing**, kaynakta bulunan koşulu ve varsa özgün taslak statüsünü korur; **proposed**, normal proje incelemesine sunulan yeni ölçülebilir hedeftir; **calibration-required**, kabul hükmünden önce iş yükü/eşik/referans için gerekçeli protokol gerektiğini belirtir. Test dosyasına bağlantı çalıştırılabilir doğrulama kodunun varlığını gösterir, başarılı sonuç değildir. **PLANNED**, sonucu sunulmamış doğrulamayı açıkça işaretler.

## Kalite nitelikleri

| ID | Nitelik | Kritiklik | Proje gerekçesi |
| --- | --- | --- | --- |
| <a id="asd-qa-01"></a>ASD-QA-01 | Eğitim kapsamı ve yetki sınırı | Kritik | Gösterim sonucu gerçek CI, gitsign veya insan onayı gibi algılanmamalıdır. |
| <a id="asd-qa-02"></a>ASD-QA-02 | Risk ve kapı mantığı doğruluğu | Kritik | Kritik tetikleyiciler veya açık defeater'lar kozmetik yeşil sonuca dönüşmemelidir. |
| <a id="asd-qa-03"></a>ASD-QA-03 | Matematiksel açıklama doğruluğu | Yüksek | pass@k ve pass^k farklı olayları ve bağımsızlık varsayımını anlatır. |
| <a id="asd-qa-04"></a>ASD-QA-04 | Provenance ve açıklama izlenebilirliği | Yüksek | Temsili olay kaydı hangi kontrol değişikliğinden üretildiğini göstermelidir. |
| <a id="asd-qa-05"></a>ASD-QA-05 | Erişilebilir etkileşim ve durum tutarlılığı | Yüksek | Risk ve defeater kontrolü yalnız renk veya fare etkileşimine bağlı olmamalıdır. |
| <a id="asd-qa-06"></a>ASD-QA-06 | Çevrimdışı taşınabilirlik ve bakım | Orta | Bağımsız gösterim bağımlılık veya gizli dış etkiler olmadan denetlenebilmelidir. |

## Ölçülebilir kalite kısıtları

### ASD-QC-01

- **Nitelikler ve iz:** [ASD-QA-01](#asd-qa-01). [README](../../README.md), [index.html](../../index.html)
- **Metrik, birim ve kapsam:** Gerçek harici yazma/CI başlatma/imzalama çağrı sayısı; gösterim sınırı görünürlüğü.
- **Kabul koşulu:** Yerleşik etkileşimlerden gerçek dış sistem değişikliği 0; sonuç ve trailer/audit görünümü temsili olarak anlaşılır. Bir 'allow/merge' görüntüsü insan onayı sayılmaz.
- **Eşik kökeni:** existing — eğitim sınırı; dış etki kontrolü proposed.
- **Doğrulama ve kanıt:** PLANNED: offline network/activity incelemesi ve tüm modüllerin kapsam metni kontrolü. Gerçek repo veya kimlik anahtarı kullanılmaz.
- **Sorumlu roller:** İçerik sahibi; bağımsız inceleyici.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-02

- **Nitelikler ve iz:** [ASD-QA-02](#asd-qa-02). [index.html](../../index.html): recompute / risk–gate matrisi
- **Metrik, birim ve kapsam:** Yerleşik senaryo ve tetikleyici kombinasyonlarında yanlış risk/kapı sonucu sayısı.
- **Kabul koşulu:** Yerel hook, supply-chain, test bypass, EGS önkoşulları ve açık defeater için tanımlı blok sırası korunur; kritik yükseltici düşük risk diye gösterilmez. Beklenen tabloyla uyuşmazlık 0.
- **Eşik kökeni:** proposed — mevcut koddan çıkarılan eğitim oracle'ı gözden geçirilecek.
- **Doğrulama ve kanıt:** PLANNED: altı yerleşik senaryo ve her tekil yükselticinin beklenen durum tablosu; bağımsız içerik inceleyicisi oracle'ı belirler.
- **Sorumlu roller:** Güvence içeriği sahibi; test inceleyicisi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-03

- **Nitelikler ve iz:** [ASD-QA-02](#asd-qa-02). [index.html](../../index.html): drawGsnCanvas / D1..D5
- **Metrik, birim ve kapsam:** 5 defeater durumunun 32 kombinasyonunda G0 ve ara düğüm uyumsuzluğu sayısı.
- **Kabul koşulu:** 32/32 kombinasyonda G0 yalnız tüm ilgili defeater'lar giderildiğinde açık; G1=D1∧D2, G2=D3∧D4 ve bağlam D5 ilişkisiyle tutarlı. Açık defeater ile yeşil G0 sayısı 0.
- **Eşik kökeni:** proposed — ölçülebilir GSN gösterim sözleşmesi.
- **Doğrulama ve kanıt:** PLANNED: 32 kombinasyon doğruluk tablosu; okların/etiketlerin durumla uyuşması ayrıca görsel kontrol edilir. Mevcut otomatik test dosyası yok.
- **Sorumlu roller:** Güvence içeriği sahibi; test inceleyicisi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-04

- **Nitelikler ve iz:** [ASD-QA-03](#asd-qa-03). [index.html](../../index.html): stokastik güvenilirlik modülü
- **Metrik, birim ve kapsam:** Formül, uç değer ve sıralama uyumsuzluğu sayısı; sunulan p ve k aralığı.
- **Kabul koşulu:** pass@k=1−(1−p)^k, pass^k=p^k; p∈[0,1], k pozitif tamsayı. p=0/1 ve k=1 uçları doğru; p^k≤p≤pass@k. Varsayım bağımsız, aynı başarı olasılıklı denemelerdir; gerçek ajan ölçümü iddiası 0.
- **Eşik kökeni:** existing — gösterilen matematik; sistematik kontrol proposed.
- **Doğrulama ve kanıt:** PLANNED: kontrolün tüm k değerleri, p uçları ve ara değerlerinde bağımsız formül oracle'ı; yuvarlama biçimi ile hesaplanan değeri ayırma.
- **Sorumlu roller:** Matematik/içerik inceleyicisi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-05

- **Nitelikler ve iz:** [ASD-QA-04](#asd-qa-04), [ASD-QA-01](#asd-qa-01). [index.html](../../index.html): trailer/audit görünümü
- **Metrik, birim ve kapsam:** Etkileşim ile üretilen temsili audit/gerekçe uyuşmazlığı; gerçek imza kanıtı iddiası sayısı.
- **Kabul koşulu:** Her kayıt ilgili kullanıcı değişikliğini ve sonucu açıklamalı; eski senaryonun gerekçesi 0. Bir metin trailer'ı doğrulanmış imza veya doğrulanmış insan kimliği sayılmaz.
- **Eşik kökeni:** proposed.
- **Doğrulama ve kanıt:** PLANNED: senaryo değiştir/reset/defeater toggle izleri ve açık temsili etiketlerin incelemesi; kriptografik algoritma değerlendirmesi yapılmaz.
- **Sorumlu roller:** İçerik sahibi; arayüz geliştiricisi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-06

- **Nitelikler ve iz:** [ASD-QA-05](#asd-qa-05). [index.html](../../index.html) temel kontroller
- **Metrik, birim ve kapsam:** Klavye ile erişilen risk/defeater/formül kontrolleri oranı (%); yalnız renkli bilgi ve görünmez odak sayısı.
- **Kabul koşulu:** Temel akışların %100'ü klavyeyle tamamlanır; durum metinle açıklanır; görünür odak bulunur. Canvas ilişkileri için okunabilir metin özeti sağlanmalı.
- **Eşik kökeni:** proposed.
- **Doğrulama ve kanıt:** PLANNED: Tab/Shift+Tab/Enter/Space, erişilebilir isim/rol ve risk/GSN sonuç metinlerinin kontrolü; standart uygunluk iddiası için yeterli tek başına değildir.
- **Sorumlu roller:** Erişilebilirlik inceleyicisi; arayüz sahibi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-07

- **Nitelikler ve iz:** [ASD-QA-05](#asd-qa-05). [index.html](../../index.html) senaryo/reset kontrolleri
- **Metrik, birim ve kapsam:** Senaryo geçişinde önceki kontrolün taşınması, NaN/Inf veya uncaught error sayısı.
- **Kabul koşulu:** Her senaryo tanımlı ilk durumu kurar; reset kararlı başlangıca döner. Ana metriklerde NaN/Inf ve yakalanmamış hata 0; tanımlı dar/geniş ekranda temel kontroller erişilebilir.
- **Eşik kökeni:** proposed.
- **Doğrulama ve kanıt:** PLANNED: altı senaryoyu ardışık ve ters sırada açma, uç p/k ve reset; konsol ve durum eşlemesi incelemesi.
- **Sorumlu roller:** Arayüz geliştiricisi; test inceleyicisi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-08

- **Nitelikler ve iz:** [ASD-QA-06](#asd-qa-06). [README](../../README.md): sıfır CDN/çevrimdışı
- **Metrik, birim ve kapsam:** Yerel açılışta zorunlu harici kaynak isteği ve eksik varlık sayısı.
- **Kabul koşulu:** Çevrimdışı temel modüller için zorunlu CDN/harici kaynak sayısı 0; eksik varlık 0. Dış araçlara ilişkin anlatım bir entegrasyonun varlığı veya güncel yeteneği olarak sunulmaz.
- **Eşik kökeni:** existing — bağımsız gösterim hedefi.
- **Doğrulama ve kanıt:** PLANNED: ağ devre dışı tarayıcıda tüm temel modülleri açma; kaynak URL ve konsol kontrolü. Araç ürün bilgileri değişirse içerik sahibi yeniden gözden geçirir.
- **Sorumlu roller:** Bakım sorumlusu; içerik sahibi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

### ASD-QC-09

- **Nitelikler ve iz:** [ASD-QA-06](#asd-qa-06). [index.html](../../index.html)
- **Metrik, birim ve kapsam:** Kontrol→sonuç P95 süresi (ms), çizim/frame süresi; desteklenen cihaz ve senaryo matrisi.
- **Kabul koşulu:** Bütçe hedef cihaz, k aralığı, viewport ve tekrar sayısı kaydedilerek kalibre edilir; ölçülmemiş performans PASS'i yok.
- **Eşik kökeni:** calibration-required.
- **Doğrulama ve kanıt:** PLANNED: altı senaryo ve 32 GSN kombinasyonunda pilot; ürün sahibi kabul bütçesini son ölçümden önce dondurur.
- **Sorumlu roller:** Performans sorumlusu; ürün sahibi.
- **Mevcut sonuç:** `NOT_EVALUATED`.

## Ölçüm, inceleme ve değişiklik akışı

1. Gereksinim sahibi bu görünümü kaynak baseline ve açık değişikliklerle uzlaştırır. Mevcut ID'ler, daha sıkı koşullar ve projeye özgü kapılar önceliğini korur; yeni hedef eski koşulu sessizce gevşetmez.
2. Kanıt üreticisi revizyonu, iş yükü/sentetik veri manifestini, ortamı, ölçüm sınırını ve beklenen oracle'ı dondurur. Kalibrasyon gerektiren öğe, protokol/eşik mevcut proje sürecinde incelenene kadar değerlendirilmemiş kalır.
3. Kayıt QC ID, commit SHA, run kimliği/tarihi, araç/model/konfigürasyon sürümleri, birim, örnek sayısı/payda, ölçülen değer, başarısızlıklar ve kanıt yerini içerir. Belirsizlik ve eksik önkoşul açık yazılır. Kanıt yalnız projenin izin verdiği yerde tutulur; özel veri, sır veya yasaklanmış rapor depoya eklenmez.
4. Proje sürecinin gerektirdiği bağımsız inceleyici, kaydın bu kapsamı gerçekten desteklediğini denetler. Yalnız eşleşen kanıtla PASS; gözlenen ihlalde FAIL; çözülmemiş önkoşulda BLOCKED; ölçüm yoksa NOT_EVALUATED kullanılır. Geçmiş sonuç veya ilgili PR'ın yeşil olması bu revizyonun sonucu değildir.
5. Kritik koşul yüksek ortalama kalite puanıyla telafi edilmez. Kritik ihlal mevcut proje kapısında ilgili iddiayı/kullanımı engeller; dokümanın yayımlanması operasyonel kullanımı onaylamaz.
6. Gereksinim, iş yükü, oracle, sınır veya uygulama değişikliği etkilenen QA/QC ID'lerini mevcut issue/PR'a bağlar ve kanıtı yeniler. Taslak iş listesi kaydı normal karar alınana kadar taslak kalır. Bu belge rol sorumluluğu tanımlar; kişiye iş atamaz veya yeni iş kaydı uydurmaz.

## Kalibrasyon ve açık ölçüm kararları

İçerik sahibi önce risk/GSN oracle tablosunu bağımsız inceleyiciyle dondurur. Performans sorumlusu seçilen cihaz/tarayıcı/viewport üzerinde pilot ölçer; kabul bütçesi ardından, değerlendirme koşusundan önce belirlenir. Eğitim etkisi için ayrıca insan çalışması gerekir; bu belge böyle bir sonucu içermez.

## Ödünleşimler ve yorum sınırları

Basit kapı renkleri öğretimi kolaylaştırırken gerçek güvence muhakemesini aşırı basitleştirebilir; açık defeater ve kapsam açıklaması görünür tutulur. Olasılık formüllerinin bağımsızlık varsayımı korelasyonlu ajan tekrarlarına otomatik taşınamaz. Çevrimdışı metin trailer gösterimi gerçek imza/kimlik zincirinin yerine geçmez.

## İncelenen depo kaynakları

- [README.md](../../README.md)
- [index.html](../../index.html)
