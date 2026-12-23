# Apple Design Craft

Apple'ın tasarım dilinde arayüz tasarlamak, kodlamak ve incelemek için bir ajan skill'i. Aynı klasör hem **Claude Code**'da hem **Codex**'te çalışır. [Agent Skills](https://agentskills.io) biçimini destekleyen başka araçlarda da kullanılabilir.

[English](README.md)

> Bağımsız bir projedir. Apple tarafından hazırlanmamış, desteklenmemiş veya onaylanmamıştır. Apple'ın herkese açık [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) sayfalarına bağlantı veren özgün bir rehberdir. Apple fontu, sembolü, CSS dosyası veya görseli içermez.

## Ne işe yarar?

"Apple gibi olsun" denince sonuç genellikle dev bir başlık ve cam kartlar olur, istenen şey bir ayarlar ekranı olsa bile. Bu skill, ajana önce hangi tür Apple arayüzünün istendiğini belirletir, sonra o türün kurallarını uygulatır:

- **Web uygulaması, yönetim paneli ve ürün sayfası** için ayrı yerleşim, yoğunluk ve yazı rehberi
- **Native uygulamalar** için platform öncelikleri ve rehbere uygun SwiftUI alışkanlıkları
- **İncelemelerde** HIG kuralı, WCAG ölçütü ve tasarım yorumu ayrı ayrı belirtilir

İçinde ayrıca şunlar var:

| Dosya | Amacı |
| --- | --- |
| [`references/`](skills/apple-design-craft/references) | Temeller, bileşenler, web, platformlar, inceleme listesi |
| [`hig-index.md`](skills/apple-design-craft/references/hig-index.md) | 158 HIG konusunun resmî sayfaları |
| [`tokens.css`](skills/apple-design-craft/assets/tokens.css) | Başlangıç CSS değişkenleri: açık, koyu, yüksek kontrast, az saydamlık, az hareket |
| [`contrast.py`](skills/apple-design-craft/scripts/contrast.py) | Saydam yüzeydeki yazıyı da hesaplayan kontrast denetleyicisi |

## Kurulum

**Claude Code ve Codex birlikte**

```sh
npx skills add RsGoksel/apple-design-craft
```

**Claude Code eklentisi olarak**

```text
/plugin marketplace add RsGoksel/apple-design-craft
/plugin install apple-design-craft@apple-design-craft
```

**Elle**

```sh
git clone https://github.com/RsGoksel/apple-design-craft ~/skills/apple-design-craft
mkdir -p ~/.claude/skills ~/.codex/skills
ln -s ~/skills/apple-design-craft/skills/apple-design-craft ~/.claude/skills/apple-design-craft
ln -s ~/skills/apple-design-craft/skills/apple-design-craft ~/.codex/skills/apple-design-craft
```

İki araç da aynı dosyaları okur, `git pull` ikisini birden günceller. Kurduktan sonra yeni bir oturum açın.

## Kullanım

Kendi cümlenizle isteyin veya adıyla çağırın:

```text
Claude Code   /apple-design-craft Bu uygulamanın ayarlar ekranını yap
Codex         $apple-design-craft Bu sayfa HIG'e uygun mu, incele
```

## Kaynaklar ve sınırlar

Ölçüler, renkler ve kurallar Aralık 2026'da Apple'ın resmî sayfalarından okundu. Kesin veya güncel bir kural gerektiğinde skill, ajana resmî sayfayı yeniden açtırır. `web.md` içindeki panel ölçüleri App Store Connect üzerinde yapılan gözlemlerdir, Apple'ın yayımladığı değerler değildir.

Kontrol listesinden geçmek HIG veya WCAG uygunluğunu ya da App Review onayını kanıtlamaz.

## Lisans

[MIT](LICENSE). Apple, SwiftUI, SF Symbols, San Francisco ve diğer adlar Apple Inc. markalarıdır.
