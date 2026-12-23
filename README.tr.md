# Apple Design Craft

Apple'ın tasarım dilinde arayüz tasarlamak, kodlamak ve incelemek için bir ajan skill'i. Aynı klasör hem **Claude Code**'da hem **Codex**'te çalışır. [Agent Skills](https://agentskills.io) biçimini destekleyen başka araçlarda da kullanılabilir.

[English](README.md)

> Bağımsız bir projedir. Apple tarafından hazırlanmamış, desteklenmemiş veya onaylanmamıştır. Apple'ın herkese açık [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) sayfalarına bağlantı veren özgün bir rehberdir. Apple fontu, sembolü, CSS dosyası veya görseli içermez.

## Ne işe yarar?

"Apple gibi olsun" denince sonuç genellikle köşeleri yuvarlatılmış sıradan bir web şablonu olur. Bu skill ajana üç şey verir: işe uygun bir yerleşim, güncel macOS ve iOS görünümünde çalışan hazır parçalar ve kendi sonucuna bakıp düzelttiği bir adım.

![Parça kütüphanesinin geniş ekran görünümü: yüzen kenar çubuğu, seçili satırı olan liste, ayrıntı paneli](skills/apple-design-craft/assets/kit-desktop.png)

![Parça kütüphanesinin telefon görünümü: liste, ayrıntı, yeni kayıt kartı, koyu tema](skills/apple-design-craft/assets/kit-phone.png)

- **Web uygulamaları** ilgili kit parçalarını kullanabilir; mevcut tasarım sistemi ve birebir referans önceliklidir. Açık ve koyu tema hazırdır
- **Ürün sayfaları** için ayrı yerleşim ve yazı rehberi
- **Native uygulamalar** için platform öncelikleri ve rehbere uygun SwiftUI alışkanlıkları
- **İncelemelerde** HIG kuralı, WCAG ölçütü ve tasarım yorumu ayrı ayrı belirtilir

İçinde ayrıca şunlar var:

| Dosya | Amacı |
| --- | --- |
| [`references/`](skills/apple-design-craft/references) | Temeller, bileşenler, web, platformlar, inceleme listesi |
| [`hig-index.md`](skills/apple-design-craft/references/hig-index.md) | 158 HIG konusunun resmî sayfaları |
| [`kit.css`](skills/apple-design-craft/assets/kit.css) | Özgün parça kütüphanesi ve renk değişkenleri: açık, koyu, yüksek kontrast, az saydamlık, az hareket |
| [`kit.html`](skills/apple-design-craft/assets/kit.html) | Kütüphanenin küçük, çalışan bir uygulama hâli. Tarayıcıda açın |
| [`contrast.py`](skills/apple-design-craft/scripts/contrast.py) | Saydam yüzeydeki yazıyı da hesaplayan kontrast denetleyicisi |

## Geliştirme karşılaştırmaları

![Codex’in 2.0 geliştirme turundaki veteriner randevu ekranı, skill’siz ve skill’li](docs/codex-without-and-with.png)

Önceki 2.0 geliştirme turlarında iki uygulama brief’inden üretilen **6 ekran çifti**, iki ürün brief’inden üretilen **4 ekran çifti** karşılaştırıldı. İki yapay zekâ hakemin iki görsel sırasındaki tekrarlı oyları uygulamada 24/24, ürün sayfalarında 14/16 skill lehineydi. Bunlar 40 bağımsız deney değildir; turlar arasında skill değişti ve yeniden denemeler yapıldı. Görsel oylar işlevselliği veya 2.1’in başarısını kanıtlamaz. [Yöntem ve sınırlar](docs/evaluation.md).

## 2.1’de ne değişti?

- Referansı birebir eşleme, yeni Apple esintili tasarım, native uygulama ve inceleme için ayrı yollar.
- Kitin görünümünü her göreve zorlamayan form, gezinme ve kaydetme kararları.
- Eşit ölçekte ekran karşılaştırması; ara genişlik, klavye, modal odak ve gerçek etkileşim kontrolleri.
- Kitin arama, düzenleme, dar ekran ve kontrast hesaplama hataları için düzeltmeler ve regresyon kontrolleri.

[Doğrulama kaydı](docs/validation-2.1.md) · [Web’de bulunan ilgili Apple tasarım skill’leri](docs/apple-design-skills.md)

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

Ölçüler, renkler ve kurallar Aralık 2026'da Apple'ın resmî sayfalarından okundu. Kesin veya güncel bir kural gerektiğinde skill, ajana resmî sayfayı yeniden açtırır. `web.md` ve `kit.css` içindeki piksel değerleri proje tercihi veya gözlemdir, Apple'ın yayımladığı değerler değildir. CSS saydam bir çubuğu taklit edebilir ama Liquid Glass'ı birebir üretemez.

Kontrol listesinden geçmek HIG veya WCAG uygunluğunu ya da App Review onayını kanıtlamaz.

## Lisans

[MIT](LICENSE). Apple, SwiftUI, SF Symbols, San Francisco ve diğer adlar Apple Inc. markalarıdır.
