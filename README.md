# Agent Destekli SDLC — Mühendislik Muhakemesi ve Güvence Demonstrator'ı

**Dr. Çiğdem Avcı Research Lab**

*Agent Destekli SDLC — Mühendislik Muhakemesi ve Güvence Kılavuzu (v2.9)* için tamamen bağımsız (sıfır CDN, çevrimdışı çalışabilen) etkileşimli web demonstrator'ı.

## Canlı Demo
- **GitHub Pages:** https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/

## Etkileşimli Modüller
1. **Risk–Kapı Matrisi & Bağlayıcı CI Pipeline:** Dosya yolu kuralları, anlamsal yükselticiler (lockfile, ağ/PII, CI/hook değişimi), kümülatif sürüklenme tetikleyicisi, *yerel hook vs. bağlayıcı CI* farkı (`sed -i` bypass gösterimi) ve **6. senaryo: EGS-CC / ECSS Kategori B yer segmenti** (katman ihlali + simülatör/ön-koşul prosedür kapısı).
2. **GSN v3 & Defeater Çürütme Ağacı (Assurance 2.0):** `D1–D5` defeater kutularına tıklayıp `G0` birleştirme kararının anında kilitlenmesini ve açılmasını canlı izleme + operasyonel güvence ayrımı.
3. **Stokastik Güvenilirlik (`pass@k` vs `pass^k`) & Ek C–H Araç Eşlemesi:** Tek çalıştırma başarısı (`p`) ile çoklu tekrar güvenilirliği (`p^k`) arasındaki uçurumun canlı eğrisi ve 5 araç (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot) karşılaştırması.
4. **İmzalı Köken Trailer'ı (`gitsign`) & Canlı Denetim Günlüğü.**

## Bilgilendirme / Disclaimer
- **TR:** Bu etkileşimli simülasyon yalnızca tanıtım ve eğitim amaçlıdır; gerçek kurum verilerini veya üretim sistemlerini içermez.
- **EN:** This interactive simulation is for demonstration and educational purposes only; it does not contain real organizational data or production systems.

## İş takibi ve gereksinim bağlantıları

- [PRODUCT_BACKLOG.md](PRODUCT_BACKLOG.md) — açık işler, gereksinimler ve kabul kanıtları.
- [COMPLETED_WORK.md](COMPLETED_WORK.md) — kapanış ve merge kayıtları, gereksinim bağlantılarıyla.

<!-- task-board-plan-20261224:start -->
## Proje yürütme belgeleri

- [TASK_BOARD.md](TASK_BOARD.md) — issue bağlantılı görev durumları.
- [PROJECT_PLAN.md](PROJECT_PLAN.md) — kapsam, teslimler, kilometre taşları, bağımlılıklar ve kabul kanıtı.
<!-- task-board-plan-20261224:end -->
