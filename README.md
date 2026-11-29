# Senpaii TR

Profil ve sosyal bağlantı sayfası. İçerik, tema ve görünüm ayarları tek bir kök `data.json` dosyasından yüklenir.

## Yerelde çalıştırma

Tarayıcı JSON dosyasını `fetch` ile okuduğu için projeyi bir web sunucusunda aç:

```bash
python -m http.server 8000
```

Sonra `http://localhost:8000` adresine git. Dosyayı doğrudan `file://` ile açmak JSON isteğini engelleyebilir.

## İçeriği değiştirme

`data.json` içindeki alanlar:

- `profile`: `photoUrl`, `name`, `username`, `bio`, `verified`, `avatarFrame` ve `tag`.
- `background`: görsel URL'si, blur, karartma, yakınlaştırma, X/Y konumu ve doygunluk.
- `accounts`: bağlantı kartları. Her kayıtta `platform`, `name`, `username`, `avatarUrl`, `description`, `url`, `verified`, `visible` ve `order` alanları bulunabilir. Bir hesabı kaldırmak için diziden sil veya `visible` değerini `false` yap.
- `general`: sekme başlıkları, site adı, footer, karşılama metni, Hesaplar sayfası metinleri, Powered by bağlantısı ve animasyon ayarı.
- `theme`: koyu zemin, beyaz metin ve mor vurgu renkleri.
- `introCard`: ana sayfadaki isteğe bağlı kısa tanıtım kartı.

Hesap kartları için `platform` değerleri `instagram`, `tiktok`, `youtube`, `x`, `discord`, `github` veya tanınmayan değerlerde genel bağlantı ikonu olabilir. Profil ve hesap doğrulama işaretleri yalnızca JSON'daki `verified: true` değerinde görünür; bunlar platform doğrulaması anlamına gelmez.

Profil ve hesap fotoğraf URL'leri yüklenemezse yerel harf avatarı veya platform ikonu gösterilir.

