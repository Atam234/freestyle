# Multi-Bara

Larong freestyle sa Tagalog: 900 tugma (225 set, 1 hanggang 8 pantig; 500 sa mga ito ang 5 hanggang 8), may sariling beat.

- `multi-bara.apk` – app para sa Android 8 pataas, naka-target sa Android 11 (API 30). Offline, walang permission.
- `index.html` – ang parehong laro sa browser.
- `multi-bara.mp4` – video na may unang 8 set.

## Magdagdag ng tugma

Isang set bawat linya sa `src/rhymes.txt`, tapos:

    node tools/check.js                                  # tugma ba ang buong hanay ng patinig? may doble ba?
    npm i --prefix /tmp/f @fontsource/bungee @fontsource/barlow-condensed
    python3 tools/build.py /tmp/f/node_modules/@fontsource   # isinusulat ang index.html at ang asset ng app

## Buuin ang app

Buksan ang `android/` sa Android Studio, o `cd android && ./gradlew assembleRelease`.
Debug key ang pirma. Para sa Google Play, kailangan ng sariling pribadong key at mas bagong `targetSdk`.
