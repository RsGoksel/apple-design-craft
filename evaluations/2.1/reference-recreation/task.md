# Forward task: screenshot recreation

The agent received the skill path, `reference.png`, a separate output directory, and the brief below. It was explicitly forbidden to inspect the generating HTML or other source of the reference. No expected code solution or audit findings were provided.

> $apple-design-craft reference.png içindeki ekranı saf HTML/CSS/JS ile aynı görünümde yeniden oluştur. Referansın tamamı 1280x800 CSS px, Chromium, açık tema, %100 zoom. İçerik ve tasarımı koru; form alanları düzenlensin, Kaydet görünür geri bildirim versin. Backend yok. Tek index.html olsun. Birebir referans öncelikli. Native/macOS görünümüne yeniden tasarlama.

The reference is an original synthetic App Console interface authored for this test, not an Apple screenshot. `reference-source.html` is included afterward for provenance/reproduction; it was not available to the generating agent. After the first render, the root agent visually checked the output and noted minor offsets. The follow-up requested portable tools and concrete evidence rather than indefinite polishing. This was not blind preference judging. [Report](REPORT.md), [18 recorded assertions](check-results.json), [standalone recreation](index.html).
