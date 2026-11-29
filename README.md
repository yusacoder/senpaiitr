# SENPAİİTR

Mor ve beyaz tonlarda, mobil uyumlu profil ve sosyal bağlantı sitesi. HTML, CSS ve JavaScript ile hazırlanmıştır; profil ve görünüm ayarları `data/site.json` dosyasından yönetilir.

## Yerelde açma

JSON verisi tarayıcıda `fetch` ile yüklendiği için siteyi bir yerel web sunucusuyla çalıştır:

```bash
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç.

## İçeriği düzenleme

`data/site.json` dosyasındaki `profile`, `background`, `discover` ve `accounts` alanlarını güncelle. Arka plan görselini `background.image` alanına, profil fotoğrafını `profile.avatar` alanına ekleyebilirsin. Boş bırakıldıklarında görsel kullanılmaz ve baş harf avatarı görünür.

`background.blur` bulanıklığı piksel cinsinden; `shade` karartma seviyesini; `positionX`, `positionY` ve `zoom` görselin konumunu ve ölçeğini belirler.

