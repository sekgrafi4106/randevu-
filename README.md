# Sana bir sorum var...

Kısa, dallanan bir kahve daveti. Site tek bir HTML sayfasında çalışır. Harici JavaScript kütüphanesi ve derleme adımı yoktur.

## Yerelde açma

Proje klasöründe şu komutu çalıştır:

```sh
python3 -m http.server 8000
```

Tarayıcıda <http://localhost:8000/> adresini aç.

## GitHub Pages üzerinden yayınlama

1. İncelemeyi tamamladıktan sonra `index.html`, `style.css`, `script.js`, `.nojekyll`, `README.md` ve `images/` klasörünü [randevu-](https://github.com/sekgrafi4106/randevu-) deposunun `main` dalındaki kök dizine yükle. `work/` geçici geliştirme dosyaları içindir.
2. GitHub'da **Settings → Pages** bölümünü aç. **Build and deployment** altında **Deploy from a branch** seç.
3. Kaynak olarak **main** ve **/ (root)** seçip **Save** düğmesine bas.
4. Yayın tamamlandığında GitHub Pages ayarlarında gösterilen adresi aç. Varsayılan adres <https://sekgrafi4106.github.io/randevu-/> olur.

## Form

Tarih ve saat alanları Türkiye saatiyle (Europe/Istanbul) değerlendirilir. Form yalnızca `tarih` (YYYY-AA-GG) ve `saat` (SS:DD) alanlarını Formspree'ye gönderir. Başarı ekranı, sunucu başarılı bir HTTP yanıtı verdiğinde açılır. Testte Formspree yanıtı tarayıcıda taklit edilir.

## Görsel kaynakları

Görseller Wikimedia Commons ve Pexels'ten alınmıştır ve yerel olarak sunulur. Fotoğraflar web için yeniden boyutlandırılıp sıkıştırıldı. Kutlama GIF'i gerçek bir sıçrama videosundan kırpılarak hazırlandı. Durağan kutlama görseli, işletim sisteminde hareketi azaltma tercihi etkinse gösterilir.

| Dosya | Fotoğraf ve fotoğrafçı | Lisans |
| --- | --- | --- |
| 01-shy.jpg | [Barbary Macaque portrait, Zoo, Budapest.jpg](https://commons.wikimedia.org/wiki/File:Barbary_Macaque_portrait%2C_Zoo%2C_Budapest.jpg) · Ivanhoe | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| 02-smile.jpg | [Macaca nigra self-portrait (rotated and cropped).jpg](https://commons.wikimedia.org/wiki/File:Macaca_nigra_self-portrait_%28rotated_and_cropped%29.jpg) · Self-portrait by the depicted Macaca nigra female; rotated and cropped by David Slater. | Public domain |
| 03-curious.jpg | [Barbary Macaque Portrait (120775973).jpeg](https://commons.wikimedia.org/wiki/File:Barbary_Macaque_Portrait_%28120775973%29.jpeg) · Matthias | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| 03a-proud.jpg | [Philippine long-tailed macaque portrait.jpg](https://commons.wikimedia.org/wiki/File:Philippine_long-tailed_macaque_portrait.jpg) · Micluna | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 03b-shocked.jpg | [A monkey yawning in India, 2012.jpg](https://commons.wikimedia.org/wiki/File:A_monkey_yawning_in_India%2C_2012.jpg) · Pramodv1993 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 03c-disappointed.jpg | [Macaque portrait.jpg](https://commons.wikimedia.org/wiki/File:Macaque_portrait.jpg) · GottaPics | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 04-rose.jpg | [Close-up of a Little Monkey Holding Yellow Flowers](https://www.pexels.com/photo/close-up-of-a-little-monkey-holding-yellow-flowers-11907989/) · Venkata Sai Goutham Vaddi | [Pexels lisansı](https://www.pexels.com/license/) |
| 05-nervous.jpg | [Monkey Sitting on a Fence and Looking at Its Hands](https://www.pexels.com/photo/monkey-sitting-on-a-fence-and-looking-at-its-hands-11999152/) · Maksim Romashkin | [Pexels lisansı](https://www.pexels.com/license/) |
| 06-hopeful.jpg | [Long-tailed macaque (Macaca fascicularis) juvenile Kota Kinabatangan.jpg](https://commons.wikimedia.org/wiki/File:Long-tailed_macaque_%28Macaca_fascicularis%29_juvenile_Kota_Kinabatangan.jpg) · Charles J. Sharp | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 07-celebration.gif, 07-celebration-still.jpg | [Gray Langur Monkey Jumping in Forest](https://www.pexels.com/video/gray-langur-monkey-jumping-in-forest-35581696/) · Ravi Kant | [Pexels lisansı](https://www.pexels.com/license/) |
| 08-coffee.jpg | [Macaque Drinking from Disposable Cup](https://www.pexels.com/photo/macaque-drinking-from-disposable-cup-16457477/) · bimal shrestha | [Pexels lisansı](https://www.pexels.com/license/) |
| 09-happy.jpg | [Macaca fascicularis in Tarutao National Marine Park.jpg](https://commons.wikimedia.org/wiki/File:Macaca_fascicularis_in_Tarutao_National_Marine_Park.jpg) · Rushen ; Owner: Thai National Parks | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
