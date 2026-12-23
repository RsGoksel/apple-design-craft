# Apple tasarımı için web’de bulunan skill’ler

İnceleme tarihi: **23 Aralık 2026**. Liste, arama sonuçlarındaki sıralamadan değil gerçek `SKILL.md`, konu referansları ve lisans dosyalarının incelenmesinden oluşturuldu. Hiçbir üçüncü taraf skill kurulmadı veya script’i çalıştırılmadı. Bu bir kaynak incelemesidir; bu skill’lerle üretilmiş arayüzleri karşılaştıran bir kalite deneyi değildir. Depolar sonradan değişebilir.

## Öncelikli kaynaklar

| Kaynak | Kullanım | Güçlü taraf / sınır |
| --- | --- | --- |
| [Emil Kowalski — apple-design](https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md) · [mobile-native](https://github.com/emilkowalski/skills/blob/main/skills/mobile-native/SKILL.md) | **Web için ilk incelenecek eşlikçi** | WWDC etkileşim ilkelerini web’e taşır: doğrudan takip, hareketi kesebilme, pointer capture ve geri bildirim. Mobil skill tarayıcı davranışlarını kapsar. Tam ekran kompozisyonu veya bileşen kit’i sağlamaz; her kontrole spring ekleme gerekçesi değildir. MIT. |
| [Paul Hudson — swiftui-pro](https://github.com/twostraws/SwiftUI-Agent-Skill/blob/main/swiftui-pro/SKILL.md) | **Native SwiftUI kod incelemesi** | Güncel API, gezinme, erişilebilirlik, yerelleştirme, yeniden boyutlandırma ve performans. Odaklı inceleme ve kapsamı koruma yaklaşımı iyi. HTML/CSS görsel tasarım skill’i değildir. MIT. |
| [AvdLee — swiftui-expert-skill](https://github.com/AvdLee/SwiftUI-Agent-Skill/blob/main/skills/swiftui-expert-skill/SKILL.md) | **SwiftUI uygulama mühendisliği** | State/data flow, layout, performans, Liquid Glass ve API geçişleri; konuya göre referans yükler. Bir web sayfasının Apple gibi görünmesini doğrudan çözmez. MIT. |
| [Dimillian — swiftui-ui-patterns](https://github.com/Dimillian/Skills/blob/main/swiftui-ui-patterns/SKILL.md) · [swiftui-liquid-glass](https://github.com/Dimillian/Skills/blob/main/swiftui-liquid-glass/SKILL.md) | **Native ekran ve bileşen örnekleri** | Projedeki benzer parçaları arama, state sahipliği, navigation/sheet düzeni ve native glass kullanımı. Web için CSS kütüphanesi değildir. MIT. |
| [CharlesWiltgen — Axiom / axiom-design](https://github.com/CharlesWiltgen/Axiom/blob/main/axiom-codex/skills/axiom-design/SKILL.md) | **Geniş Apple geliştirme ortamı** | HIG, tipografi, semboller, kompozisyon ve uzman native becerilere yönlendirici. Tek bir web tasarım görevi için bütün koleksiyonu yüklemek gereksiz olabilir. MIT. |

## Dar amaçlı ve deneysel kaynaklar

| Kaynak | Değerlendirme |
| --- | --- |
| [BDEfvox — apple-design](https://github.com/BDEfvox/apple-design-skill/blob/main/apple-design/SKILL.md) | Web/native ayrımı ve HIG/API/tasarım yargısı etiketlemesi yararlı. Ancak [web rehberindeki](https://github.com/BDEfvox/apple-design-skill/blob/main/apple-design/references/web.md) pt ile CSS px eşitliği Apple’ın evrensel web standardı olarak alınmamalı. GitHub lisans tespiti `NOASSERTION` gösterse de [LICENSE](https://github.com/BDEfvox/apple-design-skill/blob/main/LICENSE) özgün içerik için MIT belirtiyor. |
| [Ghoscro — liquid-glass-design](https://github.com/Ghoscro/liquid-glass-design-skill/blob/main/SKILL.md) | CSS/SVG malzeme, kırılma, kenar kontrolü ve fallback konularında fikir kaynağı. Glass özellikle istendiğinde değerlendirilmeli; genel Apple arayüzünün yerine geçmez. Native Liquid Glass ile görsel benzerlik ayrı iddialardır. MIT. |
| [AryanPatil5 — glass-everywhere](https://github.com/AryanPatil5/glass-everywhere/blob/main/skills/glass-everywhere/SKILL.md) | Kontrast audit’i, reduced motion/transparency, forced-colors ve framework yaşam döngüsü örnekleri var. [Web uygulamasının](https://github.com/AryanPatil5/glass-everywhere/blob/main/skills/glass-everywhere/references/web.md) Safari/Firefox sınırları var; tarayıcılar arası kırılma iddiası bu incelemede çalıştırılarak doğrulanmadı. MIT. |

Aynı isimli `apple-design` skill’leri farklı yazarlara ait olabilir. Kurulumda yalnızca skill adına değil kaynak repo ve dosya yoluna bakın. Lisans bilgisi, Apple markaları veya Apple’ın kendi içerikleri için ek hak vermez.

## İlk sıraya koymadıklarımız

- [naplesblue/apple-design-skill](https://github.com/naplesblue/apple-design-skill/blob/main/SKILL.md): somut görsel tarifler var; her sayfaya hero/odak öğesi yaklaşımı uygulama ekranlarına fazla yön verebilir. İnceleme sırasında GitHub ön yüzü YAML hatası gösteriyordu. Mobil rehberdeki cihaz/status bar kabuğu gerçek web uygulamasının varsayılanı olmamalı.
- [bowen31337/apple-design](https://github.com/bowen31337/apple-design/blob/main/SKILL.md): motion ve parçalar kapsamlı, fakat kendi token katmanını zorunlu tutması mevcut projeleri gereksiz değiştirebilir. Apple’ın resmi web token’ları gibi okunmamalı; lisans GitHub API’sinde tanımlı değildi.
- [klaybloom/apple-web-design-skill](https://github.com/klaybloom/apple-web-design-skill/blob/main/SKILL.md): güncel adı Fly UI; bağımsız Apple rehberinden çok kendi tasarım sistemine yöneliyor.
- [NutshellEngineering/apple-design-skill](https://github.com/NutshellEngineering/apple-design-skill/blob/main/skills/apple-design-skill/SKILL.md): native HIG konu kapsamı geniş; Apple belge aynası ile özgün Apache-2.0 rehberin hakları ayrı. Komple yerel ayna taşımak yerine resmi kaynağa gitmek daha uygun.

## Bu projeye alınan fikirler

Başka skill’lerin metni veya kodu kopyalanmadı. Bu inceleme şu kararları destekledi:

- Kompozisyon, web davranışı ve native API doğruluğunu ayırmak; göreve uygun az sayıda referans okumak.
- Doğrudan manipülasyonun kesilebilir olması; animasyon bitene kadar girdiyi kilitlememek. Sıradan kontrollerde basit CSS yeterli olabilir.
- Mobil web’de viewport/safe-area, hover yeteneği, input auto-zoom ve zoom erişilebilirliğini kontrol etmek; gerçek cihaz kontrolünü masaüstü emülasyondan ayırmak.
- Saydam yüzeyin kontrastını bilinen zeminler üzerinde ölçmek. Yalnız siyah ve beyaz uç noktaları geçmek, aradaki bütün zeminleri garanti etmez.
- Kullanıcının birebir referansını korumak, kitin örneğini her ekrana zorlamamak.

Kesin platform/API ve HIG iddiaları için son kaynak yine [Apple HIG](https://developer.apple.com/design/human-interface-guidelines) ve Apple geliştirici belgeleridir. Üçüncü taraf skill bir Apple otoritesi değildir.
