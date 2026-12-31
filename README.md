# el-yaz-s-ocr-ajan

**El yazısı defterim:** El yazısını kaydedince dijital metne çeviren, yazım, noktalama ve imla hatalarını düzelten tek sayfalık uygulama.

- Ekrana yazma ya da kâğıttaki yazının fotoğrafını ekleme
- Düzeltmeleri işaretli gösterme ve tek tek geri alma
- Notlarda arama, kopyalama, .txt indirme
- Özetleme, yapılacakları çıkarma, resmî dil, e-posta ve İngilizce çeviri
- Hata karnesi: hata türleri, nottan nota gidişat ve alıştırmalar
- Google Takvim: nottaki tarihleri bulma, onayladıklarını takvime ekleme

## Çalıştırma

`index.html` bir claude.ai artifact'i olarak çalışır. Metne çevirme ve kayıt, claude.ai'nin `window.claude` yeteneklerini kullanır: `sample` (görsellerle), `db`, `user`, `assets`, `downloads`, `mcp` (Google Calendar: `create_event`, `list_events`). Dosya doğrudan tarayıcıda açılırsa yalnızca yazı alanı çalışır; API anahtarı gerekmez.

## Denemeler

Playwright ve Chromium gerekir. Claude yanıtları sahtedir; gerçek el yazısı okuma kalitesini ölçmez.

```
node test/not.js
node test/karne.js
node test/takvim.js
```

Ekran görüntüleri `test/cikti/` klasörüne yazılır.
