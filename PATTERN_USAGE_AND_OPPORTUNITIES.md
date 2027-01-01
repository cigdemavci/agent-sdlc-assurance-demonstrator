# Örüntü kullanım ve uygunluk analizi — agent-sdlc-assurance-demonstrator

Tarih: 2027-01-01 · [Örüntü ağacı (arşiv)](https://github.com/cigdemavci/processes/blob/main/wiki/PATTERN_TREE.md) · [Mimari beş görünüm](ARCHITECTURE_VIEWS.md) · [Mimari–kod gap](ARCHITECTURE_CODE_GAP.md) · [Kalite modeli](QUALITY_MODEL.md) · [Kalite odaklı tasarım](QUALITY_DRIVEN_ARCHITECTURE.md)

**Mevcut fark kararı:** Kod önde — as-built eksik. **Kaynak revizyonu:** [`6d24273e1c66`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/6d24273e1c6628e8efbdecee724941ae105b02b0).

## 1. Kaynakta gözlenen örüntü/mekanizma işaretleri

Aşağıdaki eşleştirme örüntünün tam implementasyonu, onayı veya deployment doğrulaması değildir. Özellikle bir veri sınıfı veya validator tek başına tam sözleşme, yerel simülasyon gerçek dağıtık mimari ya da fonksiyonel modül gerçek ajan değildir.

| Arşiv örüntüsü / taktiği | Tip | Somut gözlem | Durum | İncelenen kaynak seti |
|---|---|---|---|---|
| [DT23 Modular Boundaries / Değişimi kapsülleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.5dg4mhrrdb8d) | Tasarım taktiği | senaryo HTML içinde mantıksal ayrım, gerçek CI değil | Kısmi / benzetim / yapısal benzerlik | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/6d24273e1c6628e8efbdecee724941ae105b02b0/index.html) |

## 2. Önceki mimari belgelerindeki örüntü iddiaları

Kaynak: Önceki açık mimari belgesi tespit edilmedi.. Bunlar eski dokümanın bildirdiği durumdur, bu tur bağımsız test sonucu değildir.

Örüntü kimliği ve açık durum içeren satır bulunamadı; yeni kaynak işaretleriyle karıştırılmadı.

## 3. Uygulanabilir / güçlendirilebilir örüntüler

**Proje özelindeki gerekçe:** Risk/approval demo ile gerçek CI gate ayrımı; insan onaylı sandbox.

| Arşiv örüntüsü / taktiği | Tip | Karar önerisi | Trade-off / sınırlama |
|---|---|---|---|
| [AP-15 Human-Governed Engineering Workflow](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/architecture/AP-15-human-governed-engineering-workflow/README.md) | Mimari | Aday — değerlendirmeye al | Ek bileşen ve koordinasyon maliyeti; önce mevcut süreç/modül sınırında doğrula. |
| [DP-23 Evidence-Based Acceptance](https://github.com/cigdemavci/agentic-pattern-library/blob/main/patterns/design/DP-23-evidence-based-acceptance/README.md) | Ajan tasarım | Aday — değerlendirmeye al | Ek karmaşıklık ve bakım gideri; kalite senaryosunda fayda gösterilmedikçe zorunlu kılma. |
| [DT38 Human Review Trigger / İnsan incelemesine yönlendirme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.n9p8x9y7bq88) | Tasarım taktiği | Aday — değerlendirmeye al | İnceleme gecikmesi ve rol maliyeti; bağımsızlık ve onay kriteri tanımla. |

**Gap:** HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.

**Aksiyon:** UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam.

### Kalite senaryosu ile doğrulama

| Hedef kalite | Önceki kalite modelindeki doğrulama senaryosu |
|---|---|
| functional correctness | Toggle a protected file change in demo; risk and required review change according to displayed policy. |
| functional suitability | Activate a defeater or stale evidence; simulated decision blocks. |
| interaction capability | Review each module and labels; no real approval or conformity assertion. |

Örüntü seçimi ancak kalite senaryosu için ölçülebilir fayda ve gözden geçirilmiş ADR ile kabul edilir. Katalogdaki L0, aday veya tasarım statüsü değiştirilmez. Aşırı tasarımdan kaçın: yerel prototip için agent, microservice, dağıtık koordinasyon ve ayrı DB ancak gerçek gereksinim doğurursa seçilir.

## 4. Klasik tasarım örüntüleri — önceki kalite odaklı tasarımdan adaylar

Aşağıdaki mekanizma–klasik örüntü eşlemesi ayrı bir öneri katmanıdır. Birleşik arşiv ağacında doğrudan ID bulunmayan GoF/mimari terimleri arşiv örüntüsü sayılmaz; kodda kullanıldığı iddia edilmez.

| Mekanizma | Aday örüntü (önceki tasarım) |
|---|---|
| risk matrix state and decision reducer | State / Strategy |
| evidence dependency and defeater evaluator | Specification |
| educational boundary with synthetic labels | Presentation Model |

## 5. Kabul ve kanıt

- Kaynak sınıf/fonksiyon, arayüz, dependency ve runtime davranışı ile pattern katılımcılarını eşleştir.
- Gözlenen yerel mekanizmayı tam örüntü kabul etme; eski belge statüsünü de ayrı tut.
- Hedef mimari seçimi, test, hata/unknown senaryosu, kalite ölçümü ve ADR ile doğrula. Bu tur test veya deploy çalıştırılmadı, AML yükseltilmedi.
- Kısıtlı/patent adaylarında yalnız daha önce kataloglanan ID ve genel yaklaşım kullanılmıştır; yayımlanmamış tasarım ayrıntısı aktarılmamıştır.
