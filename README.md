# Odlar Yurdu — Azərbaycana səyahət bələdçisi

Azərbaycanın turizm imkanlarını tanıdan, tam **front-end** (HTML + CSS + JavaScript) veb sayt.
Heç bir kitabxana və ya framework istifadə olunmayıb — bütün kod əl ilə yazılıb.

## Saytın bölmələri

| Bölmə | Nə edir |
|---|---|
| **Hero** | Bakının gecə panoraması, animasiyalı başlıq, sayğaclı faktlar (9/11 iqlim qurşağı, 5 UNESCO obyekti, Bazardüzü 4466 m) |
| **01 · Ölkə haqqında** | Ölkə ilə tanışlıq, əsas faktlar, 4 istiqamət: tarix, təbiət, mətbəx, mədəniyyət |
| **02 · İstiqamətlər** | 6 bölgənin slayderi (Bakı, Şəki, Qəbələ, Xınalıq, Göygöl, Laza): düymə, siçanla sürükləmə və klaviatura ilə idarə |
| **03 · Təcrübələr** | Görməli yerlərin qalereyası, kateqoriya filtri, tam ekran baxış (oxlar və barmaqla sürüşdürmə) |
| **Sitat zolağı** | Parallaks effektli Bazardüzü fotosu |
| **04 · Mətbəx** | Dolma, qutab, armudu çay, nar — seçiləndə foto və təsvir dəyişir |
| **05 · Marşrut** | 7 günlük səyahət planı |
| **06 · Büdcə planlayıcısı** | Gün, nəfər, üslub və turlara görə xərci manat və dollarla hesablayır |
| **Mövsümlər** | Hansı fəsildə nə etmək olar |
| **07 · Əlaqə** | Tez-tez verilən suallar və yoxlamalı əlaqə forması |

Əlavə: açıq/qaranlıq rejim (seçim yadda qalır), mobil menyu, aktiv bölmənin menyuda işarələnməsi, görünəndə üzə çıxma animasiyaları.

## Fayl strukturu

```
index.html   — saytın bütün məzmunu (semantik HTML)
style.css    — dizayn: rəng tokenləri, açıq/qaranlıq rejim, adaptiv düzülüş, animasiyalar
script.js    — interaktivlik: slayder, filtr, qalereya, mətbəx, parallaks, kalkulyator, forma
```

## İstifadə olunan texnologiyalar

- **HTML5** — semantik teqlər (`header`, `main`, `section`, `article`, `figure`, `dialog`), ARIA atributları
- **CSS3** — CSS dəyişənləri, Grid, Flexbox, `scroll-snap`, animasiyalar, `@media` sorğuları
- **JavaScript (ES6+)** — DOM, `IntersectionObserver`, `localStorage`, Pointer və Touch hadisələri
- **Əlçatanlıq** — klaviatura ilə idarə, “Əsas məzmuna keç” linki, `prefers-reduced-motion` dəstəyi

## Necə açmaq olar

- **Kompüterdə:** `index.html` faylını brauzerdə açın.
- **Planşet və telefonda:** saytın GitHub Pages linkini açın.
- Fotolar və şriftlər internetdən yükləndiyi üçün internet bağlantısı lazımdır.

## Foto mənbələri

Bütün fotolar Wikimedia Commons-dan götürülüb və lisenziyalarına uyğun istifadə olunur.
Müəlliflərin tam siyahısı saytın sonunda — **“Foto müəllifləri və lisenziyalar”** bölməsindədir.
