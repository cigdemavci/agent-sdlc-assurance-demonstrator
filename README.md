# Agent Destekli SDLC — Mühendislik Muhakemesi ve Güvence Demonstrator'ı

**Dr. Çiğdem Avcı Research Lab**

*Agent Destekli SDLC — Mühendislik Muhakemesi ve Güvence Kılavuzu (v2.9)* için tamamen bağımsız (sıfır CDN, çevrimdışı çalışabilen) etkileşimli web demonstrator'ı.

## Canlı Demo
- **GitHub Pages:** https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/

## Etkileşimli Modüller
1. **Risk–Kapı Matrisi & Bağlayıcı CI Pipeline:** Dosya yolu kuralları, anlamsal yükselticiler (lockfile, ağ/PII, CI/hook değişimi), kümülatif sürüklenme tetikleyicisi, *yerel hook vs. bağlayıcı CI* farkı (`sed -i` bypass gösterimi) ve **6. senaryo: EGS-CC esinli Q80 yer segmenti** (kritiklik TBD; mimari uyum ve örnek operasyonel doğrulama kapısı).
2. **GSN v3 & Defeater Çürütme Ağacı (Assurance 2.0):** `D1–D5` defeater kutularına tıklayıp `G0` birleştirme kararının anında kilitlenmesini ve açılmasını canlı izleme + operasyonel güvence ayrımı.
3. **Stokastik Güvenilirlik (`pass@k` vs `pass^k`) & Ek C–H Araç Eşlemesi:** Tek çalıştırma başarısı (`p`) ile çoklu tekrar güvenilirliği (`p^k`) arasındaki uçurumun canlı eğrisi ve 5 araç (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot) karşılaştırması.
4. **İmzalı Köken Trailer'ı (`gitsign`) & Canlı Denetim Günlüğü.**

## Q80 senaryosu — kapsam ve izlenebilirlik

- **Normatif dayanak:** [ECSS-Q-ST-80C Rev.2 (30 April 2025)](https://ecss.nl/standard/ecss-q-st-80c-rev-2-software-product-assurance-30-april-2025/), §6.2.2 ve Annex D.1 / Tablo D-1; kritiklik, fonksiyonun görev bağlamındaki sonuçlarına ve geçerli telafi önlemlerine göre belirlenir (ECSS-Q-ST-30 §5.4 ve ECSS-Q-ST-40 §6.5.6.3). EGS-CC için gerçek bir kategori atanmamıştır. Örnek olarak, Category II fonksiyonu uygun telafi önlemi olmadan B olabilir.
- **Doğrulama:** §6.3.5.1–3 kapsamında test stratejisi, müşteri–tedarikçi mutabakatıyla kapsama hedefleri ve izlenebilir test prosedürü/verisi ele alınır.
- **Araştırma önerisi (normatif değil):** Katman kuralı, simülatör dry-run, ön koşullar ve operatör onayı örnek proje politikalarıdır. pass^k ve mutation score deneysel metriklerdir; ECSS tarafından belirlenmiş eşikler olarak sunulmaz. [DLR SpaceOps 2025](https://elib.dlr.de/222447/) operasyonel agent senaryosu için araştırma referansıdır.
- **Simülasyon sınırı:** CI engeli ve kanıt kayıtları JavaScript ile canlandırılır; gerçek EGS-CC entegrasyonu, ECSS uygunluk beyanı veya sertifikasyon yoktur.

## Bilgilendirme / Disclaimer
- **TR:** Bu etkileşimli simülasyon yalnızca tanıtım ve eğitim amaçlıdır; gerçek kurum verilerini veya üretim sistemlerini içermez.
- **EN:** This interactive simulation is for demonstration and educational purposes only; it does not contain real organizational data or production systems.
