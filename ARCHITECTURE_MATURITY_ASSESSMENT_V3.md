# Mimari olgunluk değerlendirmesi — v3.0 — agent-sdlc-assurance-demonstrator

Tarih: 2027-01-01 · **İnceleme durumu: kanıta dayalı ön değerlendirme, bağımsız gate onayı değildir.**

- **Mevcut uygulama kapsamı:** AML1 aday (mevcut kapsam).
- **Hedef tasarım:** AML2-DESIGN aday; AML3 için kısmi nitel alternatif analizi mevcut, uzman review ve feasibility kanıtı eksik.
- **Formel geçilmiş en yüksek AML:** UNKNOWN (kapılar ardışık ve imzalı kanıtla geçilir; bilinmeyen otomatik AML0 değildir).
- **Tercih edilen tasarım:** B — Interactive state-based educational demo (aday, ADR değil). 
- **Öncelik:** P1 — test kanıtı yok. **Sonraki kapı:** AML2 as-built baseline ve sözleşme incelemesi → AML3.
- **Kanıt revizyonu:** [bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2); önceki sınıflandırma E / L1 candidate. Örnek kaynak inceleme revizyonu: [6d24273e1c6628e8efbdecee724941ae105b02b0](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/tree/6d24273e1c6628e8efbdecee724941ae105b02b0).
- [AML çerçevesi](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/01A_ARCHITECTURE_MATURITY_LITERATURE.md) · [Portföy kaydı](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/11_ARCHITECTURE_MATURITY_ASSESSMENT_REGISTER.md) · [Görünümler](ARCHITECTURE_VIEWS.md) · [Kod farkı](ARCHITECTURE_CODE_GAP.md) · [Örüntüler](PATTERN_USAGE_AND_OPPORTUNITIES.md) · [Kalite modeli](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2/QUALITY_MODEL.md) · [Gereksinimler](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2/REQUIREMENTS.md) · [V2 alternatifler](ARCHITECTURE_ALTERNATIVES_V2.md) · [V2.1 kalite karşılaştırması](ARCHITECTURE_ALTERNATIVES_QUALITY_EVALUATION_V2_1.md).

## 1. Gate değerlendirmesi (non-compensatory)

| Kapı | Mevcut kanıt değerlendirmesi | Geçişi engelleyen / gereken kanıt |
| --- | --- | --- |
| AML0 — implicit | Geçmiş durum referans; mevcut aday tasarım var | Belgelerin bulunması formel geçiş değildir. |
| AML1 — conceptual | Aday: amaç, gereksinim, kapsam, ASR mevcut | Paydaş/kapsam ve kısıt onayı; tasarım ile çalışma kapsamını ayır. |
| AML2 — defined | Kısmi — aday UML ve model var; as-built bağımsız eşleme eksik | Onaylı tutarlı baseline, arayüz/veri sözleşmeleri, izlenebilir ASR, karar gerekçesi ve görüşlerin tutarlılığı. |
| AML3 — analysed | Kısmi: V2.1 B/C senaryo karşılaştırması, risk ve trade-off; seçilen B | Bağımsız uzman scenario review, kritik belirsizlik/riske feasibility deneyi, karar ve risk kabulü. |
| AML4 — realized/conformant | 1 kaynak adayı; örnekler mevcut, uygunluk kanıtı yok | HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.; kabul edilmiş mimariyi gerçek modül/bağımlılık/çalışma sınırı ile eşleştir; conformance check. |
| AML5 — verified | Test kaynağı tespit edilmedi | Onaylı QA hedeflerine karşı temsilî ortamda ASR testleri, sonuç/fixture/revizyon, bağımsız inceleme. |
| AML6 — evolution-controlled | UNKNOWN; Git/CI varlığı tek başına yeterli değil | Değişiklik etki analizi, architecture fitness/regression ve drift geçmişi; operasyon kanıtı yalnız uygun kapsamda. |

## 2. Boyut bazlı kanıt profili

| Boyut | Durum | Somut kanıt / sonraki eksik |
| --- | --- | --- |
| ASR / drivers | Aday tanımlı | QA-01 Functional suitability / functional correctness; QA-02 Functional suitability / completeness and appropriateness; QA-03 Interaction capability / operability; [kalite modeli](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2/QUALITY_MODEL.md), hedef/senaryo onayı eksik. |
| Yapısal modülerlik | Kısmi kaynak + aday | [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2/index.html); `T`, `applyStaticLanguage`, `isLightTheme`, `pal`, `setupHiDPI`, `roundRect`, `addLog`, `recompute`. Önerilen zincir: Scenario input > risk/approval state reducer > illustrative evidence > screen. Gerçek modül sınırı eşlemesi eksik. |
| Arayüz / entegrasyon | Aday, gerçek sözleşme UNKNOWN | Scenario input > risk/approval state reducer > illustrative evidence > screen. Aday giriş: LifecycleEvent; çıkış: AssuranceFinding. Sürüm/uyumluluk ve hata kontratı doğrulanmalı. |
| Bilgi / veri akışı | Aday; çalışma izi yok | LifecycleEvent → LifecycleEvaluator → AssuranceFinding / ReviewRecord. Veri kökeni, kritik veri dönüşümü ve negatif senaryo izini doğrula. |
| Çalışma / deployment | Kısmi statik kanıt | HTML içinde eğitim senaryoları; gerçek CI/approval entegrasyonu yerine simülasyon sınırı belgelenmeli.  |
| Güvenlik / trust | Kritik sınır kanıtı UNKNOWN | Kapsama uygun yanlış/eksik input, yetki sınırı ve yan etki kontrolü. İlgili negatif senaryoda ölçüm gerekir; uygulanamazlık gerekçeli N/A olmalı. |
| Kalite / trade-off | Kısmi nitel analiz | QA-01 (Functional suitability / functional correctness): Scenario state reducer fits interactive risk/approval; QA-03 (Interaction capability / operability): Static demonstrator clearly separates simulation from production. Karşı seçeneği yeniden açma koşulu: Use if teaching needs real executable fixture, not live repository changes. |
| Implementasyon uygunluğu | Kısmi kaynak, conformance UNKNOWN | Önceden sınıflandırılan doküman/README kapsamı; müstakil eski mimari dosyası tespit edilmemiş. · [`index.html`](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/blob/bf7f4be0e950fb98aaa3ef999a3687fde4f3d3f2/index.html). UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam. |
| Doğrulama | Test adayı yok | Test adayı saptanmadı; —. Depo CI: [pages build and deployment: success](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/actions/runs/53186759482) Proje ASR eşlemesi ve ölçülen sonuç yok. |
| Evrim / teknik borç | UNKNOWN | Önceki birim envanterinde CI dosyası adayı yok. Baseline değişikliği ve drift/fitness geçmişi review edilmedi. |

## 3. Projeye özgü test kanıtı ve kabul hedefleri

İncelenen birim envanterinde test kaynak adayı yok; test yokluğu kesin tam tarama veya başarısızlık sonucu değildir.

Depo Actions kanıtı (son en fazla 10 koşum): [pages build and deployment: success](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator/actions/runs/53186759482) Depo düzeyinde olup alt projeye/QA kriterine atfedilmez.

| ASR | Senaryo | Kabul hedefi | Durum |
| --- | --- | --- | --- |
| QA-01 — Functional suitability / functional correctness | Toggle a protected file change in demo; risk and required review change according to displayed policy. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | UNKNOWN — yürütülmedi |
| QA-02 — Functional suitability / completeness and appropriateness | Activate a defeater or stale evidence; simulated decision blocks. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | UNKNOWN — yürütülmedi |
| QA-03 — Interaction capability / operability | Review each module and labels; no real approval or conformity assertion. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | UNKNOWN — yürütülmedi |
| QA-04 — Reliability / robustness | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus. | UNKNOWN — yürütülmedi |

Tüm 6 kalite kriteri için [V2.1 karşılaştırma](ARCHITECTURE_ALTERNATIVES_QUALITY_EVALUATION_V2_1.md) geçerlidir; bu tablo yalnız öncelikli örnekleri gösterir.

## 4. Olgunluk artırma planı (exit criteria)

1. **AML2:** UI risk/approval state ve bypass simülasyonu sequence; gerçek CI gate ancak ek kapsam. Onaylı kapsamı, kaynakla ilgili view/gerçek sorumlulukları ve interface/DFD/sequence'ı aynı SHA üzerinde çapraz incele. Kabul: kritik bileşen, arayüz, ASR ve kararın tamamı bağlantılı; açıklamasız kritik boşluk yok. 
2. **AML3:** B — Interactive state-based educational demo için QA-01 (Functional suitability / functional correctness): Scenario state reducer fits interactive risk/approval; QA-03 (Interaction capability / operability): Static demonstrator clearly separates simulation from production senaryosunu bağımsız uzmanla değerlendir. Kritik risk için eşdeğer fixture ve feasible karşı aday deneyi; Use if teaching needs real executable fixture, not live repository changes. koşulunu karar kaydına ekle. Kabul: ölçülen kritik feasibility, trade-off/risk kaydı ve review.
3. **AML4:** Mevcut kaynak sorumluluklarını onaylanan baseline'a eşleştir; statik dependency/contract kontrolü ve nominal/hata çalışma izi al. Kabul: kritik yapılar gerçek, sürümlü ve uygun; açıklamasız kritik violation = 0.
4. **AML5:** Yukarıdaki ASR'leri ve modelde kalan tüm uygulanabilir zorunlu kriterleri onaylı hedeflerde çalıştır; fixture/ortam/revizyon/sonuç ve reviewer kaydet. Kabul: zorunlu kriterlerde FAIL/UNKNOWN yok; bağımsız review; ölçülmemiş eşik uydurma.
5. **AML6 (yalnız gerekli kapsam):** Mimari fitness check, dependency/contract drift ve değişiklik etki analizini CI'ya kat; en az ardışık değişikliklerde tekrar kanıtı ve ilgili işletim/geri dönüş senaryosu. Prototipte üretim SLA'sı varsayma.

**Sınır:** Statik örnek incelemesi ve geçmiş CI sorgusu; bu tur test yürütme, tam kod analizi, runtime ölçüm, bağımsız audit veya ADR onayı yapılmadı. Hiçbir gate formel PASS olarak terfi ettirilmedi. Aday AML, uygulama olgunluğu, kalite sonucu ve hedef tasarım birbirinden ayrıdır.
