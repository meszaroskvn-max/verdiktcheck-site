# verdiktcheck.com – házirend Claude számára

Ez a VERDIKT Check app weboldala. Minden munka előtt olvasd el ezt a fájlt, és tartsd be.

## A legfontosabb: ez a tároló NYILVÁNOS, és a `main` azonnal élesbe megy

- Bárki láthat mindent, ami ide feltöltődik, a régebbi verziókat is.
- A `main` ágra kerülő változás perceken belül megjelenik a **verdiktcheck.com**-on (GitHub Pages, `CNAME`).
  Ezért mindig külön ágon dolgozz, PR-rel, és **soha ne vond össze (merge)** – azt a tulajdonos dönti el.

## Kommunikáció

- A tulajdonos nem programozó. Röviden, egyszerű magyar nyelven, szakszavak nélkül magyarázz.
- Mielőtt nagyobb változást csinálsz (új főoldal, oldalak törlése vagy átnevezése), mutasd meg a tervet, és várd meg a jóváhagyást.

## Soha ne kerüljön fel

- Kulcs, token, jelszó, titkos beállítás. (A `config.js`-ben lévő Supabase-cím és nyilvános „anon” kulcs szándékosan nyilvános – ezeket ne változtasd.)
- Ajándék-, meghívó- vagy kuponkód, tesztelők vagy felhasználók neve, e-mail-címe, bármilyen személyes adat.
- A tulajdonos privát e-mail-címe. Kapcsolatnak csak a `config.js`-ben lévő `support@verdiktcheck.com` szerepeljen.

## Ezeket ne törd el

- A jogi oldalak címe **nem változhat**, mert a Google Play és az app hivatkozik rájuk: `privacy.html`, `terms.html`,
  `delete-account.html`, `child-safety.html`. A tartalmukat csak akkor módosítsd, ha a tulajdonos kifejezetten kéri.
- `verify.html` (tanúsítvány-ellenőrzés), `tesztelo.html` (tesztelő-jelentkezés), `qr.html`, `f.html`: a címük és a működésük maradjon.
  A jelentkezési űrlapok mezői, a hozzájárulás jelölőnégyzete és a rejtett robotszűrő mező maradjon meg.
- A Google Play-link, a magyar/angol nyelvváltó és a lábléc jogi linkjei minden oldalon maradjanak meg.

## Tartalmi szabályok

- Az app **AI-becslést** ad, **nem hivatalos hitelesítést** – soha ne írd, hogy „garantáltan”, „100%”, „hitelesített” vagy „biztosan eredeti”.
- Nincs kitalált vélemény, értékelés, felhasználószám vagy statisztika. Szám csak akkor szerepelhet, ha igaz
  (és ha bizonytalan, kérdezz rá).
- Árat csak akkor írj ki, ha a tulajdonos megadta.
- Valódi márkák logóját, más cégek dizájnelemeit vagy védjegyeit ne másold. Bemutató képeken semleges mintaadat
  legyen (kitalált márka- és eladónevek), valódi személy neve nélkül.
- Minden szöveg magyarul **és** angolul is legyen, helyes magyar ékezetekkel.
- Az oldal ne gyűjtsön több adatot, mint most, és ne kerüljön rá új külső követő vagy hirdetési kód a tulajdonos engedélye nélkül.

## Minőség

- Telefonon is tökéletes legyen: 320, 360 és 390 pixel szélességen se legyen oldalra görgetés, levágott vagy egymásra csúszó szöveg.
- Gyors betöltés: a képek legyenek tömörítve és a megfelelő méretben; az animációk gyenge telefonon se akadjanak, és
  csökkentett mozgás beállításnál (prefers-reduced-motion) álljanak meg.
- Akadálymentesség: képeknek legyen leírása (alt), a gombok és linkek jól láthatók, elég nagyok és billentyűzettel is elérhetők.
- Minden változtatás után nézd meg az oldalt képernyőképen telefonos és gépes méretben, és ellenőrizd, hogy nincs-e hiba a konzolban.
