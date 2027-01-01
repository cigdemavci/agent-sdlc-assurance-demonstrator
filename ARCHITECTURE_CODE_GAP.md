# Mimari–kod fark analizi — agent-sdlc-assurance-demonstrator

Tarih: 2027-01-01 · **Karar: Kod önde — as-built eksik** · **Öncelik: P2 — tersine mimari mühendislik**

## 1. Karşılaştırma tablosu

| Boyut | Kod / as-is | Mimari / to-be | Fark |
|---|---|---|---|
| Genel kapsam | 1 kaynak adayı, 0 test dosyası adayı | Önceki taramada ayrı mimari baseline bulunamadı; [yeni beş görünüm](ARCHITECTURE_VIEWS.md) | HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli. |
| Sınıf / veri modeli | `T`, `applyStaticLanguage`, `isLightTheme`, `pal`, `setupHiDPI`, `roundRect`, `addLog`, `recompute` | `LifecycleEvent`, `AssuranceRule`, `LifecycleEvaluator`, `EvidenceGate`, `AssuranceFinding`, `ReviewRecord` | Aday sınıf/rol adları örnek deklarasyonlarla birebir eşlenmedi. İsim farkı tek başına işlev yokluğu değildir; anlamsal eşleme gerekir. |
| Bileşen ve çalışma sınırı | `index.html` | `static-ui` mantıksal mimari; aday tasarım | Gerçek modül, bağımlılık ve çalışma sınırı ile aday komponent arasında 1:1 iz henüz onaylanmadı. |
| Aktivite / DFD / sequence | Kaynak örneğinde işlev ve veri yapıları gözlendi; çağrı/durum sırası çalıştırılarak izlenmedi. | `LifecycleEvent → EvidenceGate → LifecycleEvaluator → AssuranceFinding / ReviewRecord`, hata/unknown dalı ve kanıt kaydı | UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam. |
| Kalite / test | 0 test adayı; örnek test yok | [Kalite modeli](QUALITY_MODEL.md) ve [kalite odaklı tasarım](QUALITY_DRIVEN_ARCHITECTURE.md) | Bu tur test çalıştırılmadı; quality scenario sonuçları ve karar bazında trace gereklidir. |

**Karar gerekçesi:** Uygulama yapısı gözleniyor; önceki taramada tam açık mimari baseline görünmüyor, yeni UML aday tasarım.

## 2. Kaynak kanıtı — [incelenen Git revizyonu](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/6d24273e1c6628e8efbdecee724941ae105b02b0)

| Kaynak | Gözlemlenen tanımlar (seçili) | İnceleme |
|---|---|---|
| [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/6d24273e1c6628e8efbdecee724941ae105b02b0/index.html) | `T`, `applyStaticLanguage`, `isLightTheme`, `pal`, `setupHiDPI`, `roundRect`, `addLog`, `recompute` | Dosya içeriği yeniden okundu (büyük dosya üst sınırı uygulanabilir) |


## 3. Aksiyon ve kabul

- UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam.
- Gerçek sınıf/bileşen ve interface kontratını kaynak revizyonu ile ilişkilendir; nominal, hata ve belirsizlik dalını ölç.
- Hedef D seçilmediği sürece dağıtık alternatifi zorunlu implementasyon eksikliği olarak açma. Tasarım sahibi kararını kaydet.
- Uygunluk testi çalıştırılmadan maturity seviyesi yükseltilmez.

## 4. Sınırlar

Bu bir kaynak örneklerine ve mimari belgelerine dayalı statik gap incelemesidir; tüm satırların tam AST/çağrı grafı analizi, dinamik yürütme, kalite ölçümü veya bağımsız denetim değildir. Aday UML isimlerinin kodda birebir geçmemesi tek başına uygunsuzluk kanıtı değildir. Test sayısı dosya adayı sayısıdır, başarı sonucu değildir.
