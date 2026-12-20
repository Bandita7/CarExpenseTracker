# CarExpense Tracker v3.4 RC1 (3.4.0)

Lezárásra jelölt kiadás a v3.3.0 BÉTA alapján. A sötétzöld B dizájn megmarad.

## Frissítés

1. Minden eszközön készíts friss JSON-biztonsági mentést a **Beállítások → Adatkezelés** alatt. Ha van függő szinkron, az adatok ellenőrzése után fejezd be a jelenlegi kiadásban.
2. A ZIP teljes tartalmával frissítsd a GitHub Pages projektedet a meglévő mappaszerkezettel és változatlan webcímmel. Az új fájlok: `ui/quality.js`, `ui/quality.css`. A korábbi `ocr-engine.js` fájlt töröld a repóból. A meglévő `.github` munkafolyamat megmaradt.
3. Online indítsd el az alkalmazást, aktiváld az esetleg felajánlott frissítést. A Névjegyben **v3.4 RC1** szerepel. A készülék adatbázisát ne töröld.
4. Frissíts minden eszközt a közös Drive-szinkron újbóli használata előtt. Ellenőrizd a korábbi rekordokat, fotókat, összegeket.

## Újdonságok

- **Egyszerű tankolás.** Kézi adatbevitel, automatikus összegszámítás. A blokkfotó, OCR-motor, élő/másolt szöveg automatikus feldolgozása és ehhez tartozó vezérlők megszűntek. A jármű fedőképe továbbra is használható. A blokkfelismeréshez a v3.3.0 forrása megőrizhető külön archivált kiadásban.
- **Statisztikák → Adatminőség.** A kiválasztott autó teljes előzménye, függetlenül a statisztika időszakától. A csökkenő óraállásoknál minden érintett forrásrekord dátuma, km-e és Szerkesztés gombja látszik. Hibás vagy hiányzó mérés, dátum és alapvető költségadat is ellenőrizhető. Mentés vagy Mégse után a program visszalép az adatminőséghez és frissíti a listát. Nem dönti el automatikusan, melyik adat a helytelen. Az ellentmondásos útérték továbbra sem számolható ki.
- **Gumiciklusok.** Hiányos vagy hibás határadatok, átfedések, nem egyértelmű garnitúra és több nyitott ciklus jelzése. A hiányzó időszak vagy km-rés észrevétel (lehet szándékos). Azonos napon és km-nél végzett csere nem hiba. A ciklus km és a felszerelt állapot a szerkesztett rekord mentésekor a határokból számolódik. Több nyitott ciklusnál előbb javítani kell az előzményeket, utána lehet új cserét rögzíteni.
- **Becsült előzmények.** A rekord szerkesztésénél jelölhető, a gumiciklus két határánál külön-külön. A becslés elfogadása nem rejti el a valódi időrendi ellentmondást. A statisztikában, érintett km-alapú számításoknál és PDF-előéletben becsült jelzés található; a grafikonon a becsült pontok/oszlopok borostyánszínűek. Pontosan egybeeső becsült és dokumentált mérésnél a dokumentált mérés az elsődleges. A korábbi szabad szöveges megjegyzésekből nem következtetünk automatikusan becslésre.
- **Adatbiztonság.** Az eddigi adatbázis és v2 JSON-séma változatlan, opcionális, rekordhoz tartozó true jelzők kerülhetnek bele: `estimatedOdo`, `estimatedPurchase`, `estimatedMounted`, `estimatedRemoved`. A meglévő azonosítók, rekordok és képek megmaradnak. Az audit csak olvas; kizárólag kifejezett mentés ír adatot. A Drive összeolvasztási algoritmusa nem változott, a jelölők is a rekord részeként szinkronizálódnak.

## Ellenőrzés és korlátok

Helyi automatizált teszt:
```sh
node --test tests/*.test.cjs
node scripts/release-check.cjs
```

A kiadás a korábbi teszteket megtartja, kivéve a már eltávolított OCR-funkció tesztjeit. Új tesztek az audit, számítás, becslések, riport és a két elkülönített szimulált készülék szinkronfolyamatára. A tényleges iPhone/iPad/Firefox és valódi Google-fiókos szinkron végső ellenőrzése a TESTPLAN.md alapján szükséges. A Drive nem kínál ehhez az alkalmazáshoz garantált atomi többkészülékes feltöltést; egyidejű módosítás esetén az előzmények megmaradnak, az ütközés feloldását kérheti a program. Nem javasolt élő adatokkal szándékosan ütközést előidézni.

---

## Archív kiadási jegyzetek

Az alábbiak a régi verziók leírásai. Az OCR-re, kamerára, verzióra és frissítési lépésekre vonatkozó részek **nem** alkalmazandók az RC1 kiadásra.

# CarExpense Tracker v3.3.0 BÉTA

A v3.2 hátralévő és a v3.3 tervezett funkcióinak közös kiadása, a v3.2.7 kipróbált sötétzöld felületére építve.

## Frissítés v3.2.7-ről

1. Minden eszközön készíts friss JSON-biztonsági mentést a **Beállítások → Adatkezelés** alatt. Ha van függő szinkron, az adatok ellenőrzése után fejezd be a jelenlegi kiadásban.
2. A ZIP teljes tartalmával frissítsd a GitHub Pages projektedet, a meglévő mappaszerkezet megtartásával, az új `ui/analytics.js` és `ui/analytics.css` fájlokkal együtt. A `.github` munkafolyamat változatlan. A program ugyanazon a webcímen maradjon.
3. A szokásos böngészőből vagy telepített PWA-ból, internetkapcsolattal nyisd meg a programot. Ha felajánlja a frissítést, aktiváld. A Névjegyben **v3.3.0 BÉTA** legyen látható. Ellenőrizd a meglévő rekordokat, autókat és fotókat. Ne ürítsd a böngésző adattárolóját.
4. Frissíts minden eszközön, mielőtt ismét több készüléken használod a szinkront. Ez a kiadás nem módosítja a Google Drive-szinkronmotort, a JSON-adatsémát és a meglévő adatállományt.

## Új Statisztikák menü

Az Áttekintésről és az oldalsó menüből elérhető. Mindig a kiválasztott járművet vizsgálja.

- Időszakok: utolsó 365 vagy 90 nap, idei év, előző év, vásárlás óta (ha van dátum), összes adat, egyéni dátumhatárok. Az egyéni időszak mindkét határnapja beleszámít.
- Futásteljesítmény, havi/éves oszlopdiagram, tényleges rögzített óraállások időarányos grafikonja, részletek, vásárlás óta megtett út és évesített becslés. Az óraállások a vásárlási adatból, tankolásból, szervizből, egyéb kiadásból vagy gumiciklusból származnak. A duplikált azonos napi azonos állás nem számolható el kétszer. A gyári szerviz-alapérték nem mérés.
- A különböző napok óraállásai közötti utat az előző mérés utáni naptól a következő mérés napjáig egyenletesen osztjuk el. Ha egy szakasz két időszakra esik, a bontás **becslés**, a méréssel nem határolt napokra nincs extrapoláció. Lefedettségből látszik, mennyi napot fednek le a mérések. A legalább 30 megfigyelt nap alapján évesített futás tájékoztató becslés. Az azonos napra eső több mérés különbsége az adott naphoz tartozik, lefedett napot nem ad hozzá. Csökkenő óraállás, hibás és jövőbeli mérés jelzése; ellentmondásos időszakra nincs megtett út érték.
- Az üzemanyagköltség változását az azonos hosszúságú közvetlenül korábbi időszakhoz viszonyítjuk. A lezáró tankolás dátuma rendeli a szakaszt időszakhoz. Az effektív ár összes kifizetett Ft/összes liter, az átlagos szakaszfogyasztás 100×összes liter/összes km, azonos érvényes szakaszokból. Az árhatás az árváltozás és a két fogyasztás középértékének szorzata. A fogyasztási hatás a fogyasztás változásának és a két ár középértékének szorzata. Együttesen (kerekítési eltéréssel) a Ft/100 km változását adják, nem az összes kiadás változását. Részleges/összevont tankolások, üzemanyag-keverék és hiányzó adatok torzíthatják a tájékoztató eredményt. Hiányos minta vagy érintett csökkenő óraállás esetén nincs összehasonlítás.
- Időszaki költségriport saját üzemanyag-, szerviz- és egyéb kiadásokból. Költségkategóriák egyenként kijelölhetők animált pipával. A program a tényleges rögzített összeggel számol, mellőzi a más fizette tételeket és a gyári alapértékeket. Kategória- és havi bontás, opcionális tételes lista a PDF-ben. A PDF helyben generálódik. A mobilos megosztás a készülék támogatásától függ.

## PDF autóelőélet

Dátumtól/dátumig megadható, akár egyoldalúan is. Üres határnapok esetén nincs dátumszűrés. A gumigarnitúrák dátum nélküli teljes nyilvántartási adatok, a gumiciklusok az időszakot érintő egész ciklusok eredeti határnapokkal.

Sablonok:
- **Eladáshoz / megosztáshoz**: szervizelőzmény, gumiadatok és gumiciklusok, az alapból elrejtett saját név, járműfotó, rendszám, VIN, költség és megjegyzések nélkül.
- **Teljes saját előélet**: minden adatcsoport és részlet választható, alapból mind kijelölve.
- **Alapbeállítás**: a korábban megszokott előéleti jelentés.
- **Egyéni összeállítás**: a pipákkal bármelyik sablon módosítható.

Megosztás előtt ellenőrizd az előnézetet és a szabad szöveges megnevezéseket is. A rendszám vagy név szerepelhet például egy szerviz megnevezésében, a jármű típusmezőjében vagy a gumigarnitúra nevében. A sablon nem automatikus anonimizáló.

## Mentett szűrések

A rekordlistáknál a **Mentett szűrések** részben névvel elmenthetők, betölthetők, törölhetők a keresési kifejezések, a pontos dátumhatárok és a rendelkezésre álló kategóriaszűrő. A profilok listánként és járművenként különülnek el (közös törzslistáknál jármű nélkül). Maximum 120 profil menthető. A dátumok nem csúszó időablakok. A mentés csak az adott böngésző helyi `localStorage`-tárában történik, a `carListFilterPresets_v330` kulcs alatt. Nem kerül át a JSON-mentésbe és a Google Drive-ba.

## Változatlan funkciók és ismert korlátok

A v3.2.7 felület, átlátszó járműképek, gyors tankolás, manuális kilométeróra-bevitel, blokkfotós OCR, mentés/visszaállítás és az eddigi szinkronfolyamat megmaradtak. A tényleges fogyasztás és futástáv mindig a rendelkezésre álló rekordoktól függ. A statisztikák nem írják vissza a becsült értékeket az adatállományba. A több eszköz pontosan egyidejű, különálló Drive-feltöltéseinek tranzakcióbiztonsága továbbra sem garantált (v3.4 téma).

## Tesztelés

A részletes készülékes tesztlista a TESTPLAN.md elején található. A csomaghoz tartozik a teljes korábbi automatikus tesztkészlet, valamint az új `analytics-v330.test.cjs`. Helyi tesztparancsok a gyökérben:

```sh
node --test tests/*.test.cjs
node scripts/release-check.cjs
```

---

## Korábbi verziók

# CarExpense Tracker v3.2.7 BÉTA

## A járműkép javítása

1. A korábbi kiadásban készíts JSON-mentést a **Beállítások → Adatkezelés** alatt. Másold a teljes új csomagot a régi helyére az `ui/` mappával együtt. Ugyanazon a webcímen, a megszokott böngészőből vagy telepített alkalmazásból nyisd meg a programot. Ha felajánlja a frissítést, aktiváld. Ellenőrizd a v3.2.7 BÉTA verziót a Névjegyben.
2. Ha a régi képed mögött fehér téglalap látszik, válaszd a **Beállítások → Járművek → Szerkesztés** lehetőséget az adott autónál. A jármű borítóképénél válaszd ki újra az eredeti, átlátszó PNG-t. A 3.2.6 és korábbi verziók a hátteret már beleírták a mentett JPEG-be. A frissítés a korábbi képeket változatlanul hagyja.
3. Ellenőrizd az előnézetet. Ha a zöld minta látható az autó körül, nyomd meg a **Mentés** gombot. Ha az eredeti fájlban is fehér a háttér, az alkalmazás azt is megtartja a fehér karosszéria védelmében.

Az Áttekintés és a Tankolás kártyáján az autó saját helyet kap a cím és az óraállás alatt. A kép a lehető legnagyobb méretben, keret nélkül, eredeti oldalaránnyal látható. A megjelenítés követi a feliratok tördelését.

A képfeldolgozás a készüléken történik. A program az újonnan kiválasztott átlátszó képeknél csak a teljesen átlátszó külső margót vágja le. Az átlátszó képet PNG vagy átlátszóságot támogató WebP formátumban tárolja. Ha nincs WebP-kódoló, szükség esetén kisebb PNG készül. Az átlátszatlan fotókhoz JPEG-et használ. A méretkorlát továbbra is 95 000 bájt járművenként. A mentett járműkép a JSON-mentésben és a Drive-szinkronban is szerepel.

Az adatséma és a blokkfelismerő változatlan. Az új képek megjelenítéséhez minden eszközön frissítsd az alkalmazást.

---

## Korábbi verziók

# CarExpense Tracker v3.2.6 BÉTA

## Frissítés a 3.2.5 verzióról

1. A jelenlegi alkalmazásban nyisd meg a **Beállítások → Adatkezelés** menüt, és készíts JSON biztonsági mentést.
2. A ZIP teljes tartalmát másold a régi kiadás helyére. Az új **ui/** mappa tartalmazza a stíluslapot, a műszerfal működését, az illusztrációkat, a betűtípusokat és a licenceket. A mappaszerkezet maradjon meg.
3. Ugyanazon a webcímen, a megszokott böngészőből vagy a már telepített alkalmazásból nyisd meg a programot internetkapcsolattal. Ha felajánlja a frissítést, aktiváld. A **Beállítások → Névjegy** alatt a v3.2.6 BÉTA verziót keresd. Ellenőrizd az autódat és az utolsó tankolást. A helyi tárolót hagyd meg.
4. A sötétzöld felület az alapértelmezés új telepítéskor. A korábban elmentett világos vagy rendszer szerinti színséma megmarad. A terv szerinti sötét megjelenéshez válaszd a **Beállítások → Megjelenés → Színséma → Sötét** lehetőséget.

## A B terv alapján készült műszerfal

- Az **Áttekintés** a kiválasztott autó saját fotóját használja. Ha nincs fotó, egy kombi illusztrációja jelenik meg. Az óraállás a rögzített adatokból származik.
- A grafikon a legutóbbi 3, 6 vagy 12 értékelhető tankolási szakaszt mutatja. Az átlag a tankolt mennyiségek összege osztva a teljes megtett úttal, száz kilométerre vetítve. Az Áttekintésen az évszűrő a szakasz záródátumára vonatkozik. A külön összesített fogyasztási kártya az összes év szakaszait mutatja. A részleges tankolások miatt az értékek tájékoztató jellegűek.
- Telefonon alul az **Áttekintés**, a **Tankolás** és a **Napló** érhető el. A többi menüpontot a felső menügomb nyitja. A napló mobilon kártyás, nagy képernyőn táblázatos. A dátumszűrés, az ismeretlen üzemanyagok besorolása és a JSON-mentés a **Szűrők és műveletek** gomb mögött található.
- Számítógépen a bal oldali **Új tankolás** nyitja meg a bevitelt. A mellette megjelenő grafikon az összes év legutóbbi szakaszait veszi figyelembe.
- A **Telitank** és az **Összevont tankolás** a saját feliratával is kapcsolható. A jelölőnégyzetek követik a rendszer csökkentett mozgás beállítását.

## Tankolás

A kilométeróra állását kézzel, egész kilométerben kell megadni. A dátum és az óraállás alapján megjelenik az előző tankolás óta megtett út, amikor kiszámítható. Az összeg szerkeszthető, a mennyiség vagy az egységár módosítása újraszámolja.

A **Blokk beolvasása** gombbal választhatsz képet. A **Blokkszöveg / Élő szöveg** alatt a szöveg közvetlenül beilleszthető. A beolvasó a dátumot, a mennyiséget, az egységárat, a végösszeget és az üzemanyagtípust veheti át. Mentés előtt ellenőrizd az adatokat. A fotó és a nyers szöveg kimarad a mentésből. A Tesseract.js 6.0.1 a böngészőben fut, a felismerő betöltéséhez internet kellhet. A kézi rögzítés a PWA első sikeres betöltése után offline is használható.

Az adatséma, a helyi adatbázis, a blokkfelismerő motor, a Drive-szinkron és a GitHub Actions munkafolyamat a 3.2.5 alapjaira épül. A projekt gyökeréből a `node --test tests/*.test.cjs` és a `node scripts/release-check.cjs` futtatásával ellenőrizheted a kiadást.

---

## Korábbi kiadások leírása

Az alábbi szövegek a korábbi verziók használatát dokumentálják.


# CarExpense Tracker v3.2.5 BÉTA

## Tankolás

- A kilométeróra állását kézzel, egész kilométerben írd be. A kötelező mező mobilon számbillentyűzetet kér. Az alkalmazás a régi bejegyzéseket változatlanul hagyja.
- A **Blokk beolvasása** egyetlen képválasztót nyit. A böngészőtől függően kamerából, galériából vagy fájlból választhatsz legfeljebb 15 MB-os képet. Képválasztás után a felismerés automatikusan elindul. Az űrlap alján a **Blokkszöveg ellenőrzése vagy beillesztése** résznél az iPhone Élő szöveg funkciójával kimásolt szöveget is beillesztheted.
- A blokk csak a dátumot, a mennyiséget, az egységárat, az összeget és az üzemanyagtípust töltheti ki. Mentés előtt ellenőrizd az adatokat. A **Kép eldobása** a fotót és a felismert szöveget törli, a mezőkbe átvett értékeket meghagyja.
- A Tesseract.js 6.0.1 a böngészőben fut. Betöltéséhez internet kellhet. A blokkfotó és a nyers szöveg nem része a mentésnek és a szinkronnak.

## Frissítés

1. A Beállításokban készíts JSON biztonsági mentést.
2. A ZIP tartalmát bontsd ki a korábbi verzió helyére, a mappaszerkezet megtartásával. A GitHub Actions munkafolyamat, az adatséma és a Drive-szinkron változatlan.
3. Nyisd meg újra az alkalmazást, és ellenőrizd a v3.2.5 BÉTA verziót a Névjegyben. A korábbi adatok megtartásához ugyanazt a webcímet használd.
4. A kiadás ellenőrzésére a projekt gyökeréből futtatható a `node --test tests/*.test.cjs` és a `node scripts/release-check.cjs`.

---

## Korábbi verziók archívuma

Az alábbi leírások a korábbi kiadásokra vonatkoznak. A kilométeróra fotós felismerése a 3.2.5 verzióból kikerült.

# v3.2.4 BÉTA – Receipt & ODO Refinement

- Blokk: a liter × egységár terméksor alapján a sérült `Ft/)`, `Ft/?` és hasonló OCR-egységjelek is kezelhetők; az eltérő árak nem kerülnek automatikusan kiválasztásra. A felismert összeg ellenőrzése és a számított összeg külön jelzése megmarad.
- A sortörés nélkül felismert szövegben is több összegcímke és vásárlási dátum dolgozható fel; a promóciós lejáratokat dátumonként szűri.
- Két közös képválasztó gomb (Blokk beolvasása / Km-óra beolvasása), `capture` nélkül. Az iOS választója kínálja a kamera, fotókönyvtár és fájl lehetőségeket; más böngészők választója eltérhet.
- ODO kijelölés: első érintés zöld pont, második érintés téglalap, kivágott előnézet és automatikus újrafelismerés. A releváns vezérlők OCR futása közben inaktívak.
- Az OCR-motor változatlan (Tesseract.js 6.0.1); online CDN betöltés, teljes offline OCR nem garantált. A képek ideiglenesek, kézi mentés szükséges. A szinkronmotor, az adatséma és a GitHub Actions workflow változatlan.
- 244/244 Node-teszt, 14/14 kiadásellenőrzés. A készülékes OCR és felület tesztelése hátravan.

---

# v3.2.1 BÉTA – Receipt Parser Hotfix

Shell blokk regresszió: ismételt dátumok, Ft/1, ezres tagolás, külön soros végösszeg, FS 95. Ellenőrizd a járműhöz engedélyezett üzemanyagtípust, eltérő összegeket és a kézi jóváhagyást. OCR-motor, adatséma és szinkron változatlan.

# v3.2.0 BÉTA – Kamerás tankolássegéd

A Tankolások → + Új rekord és a „📷 Kamerás tankolás” gomb alatt blokk- és kilométeróra-fotó választható. A kép csak átmeneti memória URL-ként jelenik meg, mentésbe, IndexedDB-be, Google Drive-ra nem kerül. A „Kép eldobása”, Mégse és lapváltás elengedi a kép URL-jét.

**OCR-korlát:** a képfelismerés automatikusan csak TextDetector-kompatibilis böngészőben működik. Az iOS Safari jelenleg nem biztosítja ezt az API-t; ott a Fotók alkalmazás Élő szöveg (Live Text) szolgáltatásából kimásolt szöveget lehet beilleszteni. Nincs beépített Tesseract OCR, nincs külső hálózati API, nincs felhőbe képfeltöltés. A felismerés nem garantált.

A program csak felismerhető dátumot, litert, Ft/L árat és összeget, illetve egyértelmű kilométeróra-javaslatot visz át a normál űrlapmezőkbe. Minden adat mentése a felhasználó ellenőrzését és a meglévő Mentés gombot igényli.

**Kötelező tesztek:** iPhone/iPad kameraválasztó, Fotók → Élő szöveg → szöveg másolása, beillesztés, előnézet törlése; PC-n képválasztó, felismerés támogatott és nem támogatott környezetben; rosszul felismert liter/ár/összeg ne mentődjön automatikusan.

# v3.2.0 BÉTA – Tárhely- és mentésleltár

A v3.0 STABLE alapjaira épülő, adatmodell- és szinkronprotokoll-változás nélküli kiadás.

A Beállítások → Adatkezelés → „Tárhely- és mentésleltár (csak olvasás)” gomb megmutatja a helyi JSON-kivonat becsült méretét, a rekorddarabszámokat, a helyi szinkronalapot, a böngészőtárhely becslését, és aktív Google Drive kapcsolat esetén az összes lapozott, kézi JSON-biztonsági mentés számát és méretét. A Drive-pillanatképek nem részei a kézi backup listának. A leltár nem töröl, nem tölt fel és nem módosít rekordot. Az eredmények tájékoztató jellegűek; a mentések tényleges visszaállíthatóságát külön kell tesztelni.

Teszt: aktív/inaktív Drive bejelentkezés; több mint 100 Drive-mentés lapozása; offline állapot; helyi és Drive-adatok változatlansága; PWA frissítése PC/iPhone/iPad eszközökön.

---

# CarExpense Tracker v3.0 STABLE – Release

A felhasználó által kipróbált v3.0 RC1 funkcionálisan változatlan stabil kiadása. A szinkronmotor és az adatséma nem módosult. A Google Drive pontosan egyidejű, többeszközös feltöltései továbbra sem tranzakcióbiztosak; rendszeres készülékenkénti JSON-mentés javasolt.

# CarExpense Tracker v3.0 STABLE – Release Candidate

**Kiadásjelölt, nem stabil kiadás.** A v2.10.2 BÉTA funkcióira épülő, változatlan szinkronmotorú és változatlan `schemaVersion: 2` adatmodellű kiadás. A verziójelzések, PWA cache-azonosító, tesztcsomag és kiadás előtti dokumentáció frissült.

### Biztonsági szabályok

- Minden érintett eszközön friss, ellenőrzött, külön JSON-mentés szükséges tesztelés előtt.
- A visszaállítást csak elkülönített böngészőprofilban és próbaadatokkal szabad tesztelni.
- A több készüléken pontosan egyidejűleg induló Drive-feltöltés nem garantáltan tranzakcióbiztos. Valós adatokkal ilyen stressztesztet ne végezz.
- Google OAuth tokenlejáratnál kézi újracsatlakozás lehet szükséges.
- A képek opcionális `photoDataUrl` mezőben maradnak; a képek és a gumimérések mentésének, exportjának és visszaolvasásának külön készülékes ellenőrzése szükséges.

### GitHub Actions

A `.github/workflows/safety-check.yml` **változatlan**, nem kell külön feltölteni. Frissítsd a `scripts/`, `tests/`, `index.html`, `sw.js`, README és TESTPLAN fájlokat.

---

CarExpense Tracker v2.10.2 BÉTA – Display Refinement

# CarExpense Tracker v2.6.0 BÉTA

**Stabil kiadás – 2026-11-25.** A felhasználó által sikeresen tesztelt v2.1 RC2 változat kiadási jelölése. A kétirányú automatikus szinkron eszközönként külön engedélyezhető, a megbízható kézi szinkron megmarad. A PC-s JSON-export működését az RC2-ben javítottuk és ellenőriztük. Az IndexedDB-adatmodell és a szinkronmotor változatlan.

**Fontos korlát:** a Google Drive nem biztosít atomi zárolást a külön eszközök pontosan egyidejű feltöltésére; ütközésnél szükség lehet kézi beavatkozásra. Külön JSON-mentések továbbra is javasoltak.

**GitHub:** `.github` változatlan; a `scripts/`, `tests/`, `index.html`, `sw.js`, README és TESTPLAN frissítendő.

---

# CarExpense Tracker v2.1 RC1 – Auto Sync Scheduling Safety

A 2.1.2 változatra épülő frissítés: ha a helyi mentéskor vagy egy előtérbe váltáskor éppen Drive-művelet fut, az automatikus szinkronigényt a rendszer később újraütemezi. A 12 másodperces minimális indítási intervallumban keletkezett kéréseket sem dobja el. Hiba, lejárt token, offline állapot vagy kézi feloldást igénylő ütközés esetén nincs automatikus végtelen újrapróbálás. A Drive-adatmodell és a konfliktusfeloldás változatlan.

A pontosan egyidejű, több eszközről történő feltöltés továbbra sem tranzakcióbiztos. Automatikus mód csak kísérleti jelleggel, mentés mellett, nem egyidejű módosításokkal ajánlott.

## GitHub
A `.github` mappát nem kell frissíteni. A teljes csomag többi fájlját, a `tests/` mappát is töltsd fel.

---

# CarExpense Tracker v2.1.1 BÉTA – stabil kiadás

**Stabil kiadás (2026-11-25).** A sikeresen tesztelt v2.0 STABLE-ből készült. A járműadatok sémája és a szinkronalgoritmus változatlan.

## Stabil kiadás tartalma

- Teljes automatizált regressziós tesztkészlet és kiadáskonzisztencia-ellenőrzés.
- A JSON-export valódi mentésének kézi megerősítése, import/visszaállítás előtti védelem, helyi ellenőrzések és PWA-frissítés védelme.
- iPhone + iPad + asztali böngésző manuális tesztje a TESTPLAN.md szerint.
- A Google Drive-os kézi szinkron és az ellenőrzött IndexedDB-gyorsítótár megtartása.

## Kiadáskorlátok

- Az automatikus, jóváhagyás nélküli feltöltés **tiltott**.
- A több eszközről pontosan egyszerre induló Drive-feltöltés nem tranzakcionális; éles adatokkal ne teszteld.
- A Google OAuth új engedélyezést kérhet. A felhőfigyelés olvasási művelet, nem szinkronizáció.
- A helyi/Drive állapotellenőrzések nem bizonyítják, hogy egy külön JSON-mentés ténylegesen el van tárolva.
- Az RC1 készülékes tesztjei sikeresek voltak; a további használat során is ajánlott a rendszeres JSON-export.

## GitHub feltöltés

Töltsd fel a csomag tartalmát, kivéve a változatlan `.github/` könyvtárat. A `scripts/` és `tests/` könyvtárat viszont frissítsd. A meglévő Safety & Release Check workflow változatlan.

---

# CarExpense Tracker v1.7.8 BÉTA — Safety & Regression

A futtatható PWA fájljai a gyökérkönyvtárban vannak. A `tests/` és `scripts/` fejlesztői eszközök, nem tartalmaznak felhasználói adatot.

A készülékes ellenőrzési lépések: `TESTPLAN.md`.

**Kiadás előtti kötelező ellenőrzés:** `node scripts/release-check.cjs` és `node --test tests/*.test.cjs`. Node.js 20+ szükséges.

**2026-11: v1.7.8 — Safety & Regression**
- Kiadási ellenőrzés: HTML `<title>`, fejléc, Névjegy, Súgó, verziótörténet, service worker cache és csomagfájlok egyezése.
- A jelenlegi JavaScript-függvényeket futtató tesztek: adatellenőrzés, helyi/felhő merge, törlés-módosítás ütközés, elágazó felhőgráf, megszakadt letöltés és sérült gráf.
- Helyi tranzakció forráskód-szerkezeti ellenőrzése és kézi tesztterv a valódi IndexedDB-hez.
- A protokoll, a rekordtárolás, a Google-token kezelés és a felhasználói adatok nem változtak.
- **Korlát:** a tesztek nem igazolják a két valóban egyidejű feltöltés atomi biztonságát; az automatikus szinkron tiltva marad.

## Korábbi kiadások

## v1.5.1 — történeti bejegyzés

## Biztonsági változások
- Szinkronizáció előtt és feltöltés után az összes szinkronpillanatkép szülőkapcsolatának ellenőrzése.
- Különálló párhuzamos felhőágak esetén a rendszer **nem választ önkényesen legújabb állapotot**, hanem leáll. A pillanatképek megmaradnak.
- Hiányos vagy sérült előzmény esetén a szinkron nem módosítja a helyi adatokat.
- Javított ütközésfeloldás: a „felhőváltozat megtartása” valóban a felhőbeli rekordot választja.
- Az automatikus szinkron szünetel, ha párhuzamos ágakat észlel.

## Ismert korlát
A Google Drive fájllista és az új fájl létrehozása nem alkot szerveroldali atomi tranzakciót. Az egyszerre futó feltöltések megelőzése **nem garantált**; a létrejött párhuzamos ágakat a következő ellenőrzés észleli és leállítja. Az ágak automatikus egyesítése még nincs megvalósítva. Ezért a két eszközön az automatikus szinkron egyidejű bekapcsolása továbbra sem javasolt.

## Teszt
1. JSON biztonsági mentés mindkét eszközön.
2. Frissítés után kézi szinkron mindkét eszközön egymás után.
3. Eltérő teszthatáridővel ütközés létrehozása; **felhőváltozat** kiválasztásának tesztelése.
4. Ellenőrizd, hogy a kiválasztott dátum mindkét eszközön megjelenik.

## v1.5.1 Google OAuth biztonság
- Megjegyzi a korábbi csatlakozás tényét, nem tárol tartós tokent.
- Lejárat/401 után leállítja a Drive-hozzáférést és a függő automatikus szinkronidőzítést.
- Újrakapcsolódáskor nem kényszeríti ki minden alkalommal a consent képernyőt.
- Google-fiókválasztás vagy jóváhagyás továbbra is szükséges lehet.
- A párhuzamos Drive-pillanatképek automatikus egyesítése még nem megoldott.


## v1.5.2 BÉTA
- Ütközéskor rekordtípus, felismerhető rekordnév és mezőnkénti helyi/felhő összehasonlítás jelenik meg.
- A JSON csak külön lenyitható technikai részlet; a döntés továbbra is teljes rekordra vonatkozik.
- A törlés külön figyelmeztetést és egyértelmű választási lehetőséget kap.
- A meglévő Drive-szinkronizációs protokoll változatlan; a párhuzamos feltöltés még nem tranzakcionális.

## v1.5.3 BÉTA – Data Integrity
- Kötelező és opcionális adattáblák szerkezeti ellenőrzése.
- Hiányzó/duplikált rekordazonosítók kiszűrése JSON-visszaállítás és szinkron során.
- A helyben megjegyzett közös felhőállapot azonosítójának ellenőrzése a Drive-előzményben.
- Az egyesített állapot ellenőrzése feltöltés előtt.
- Nem teljes séma-validáció: az összes üzleti mező és hivatkozás még nem ellenőrzött.
- Az egyidejű Drive-feltöltés továbbra sem atomi; automatikus szinkront egyelőre ne kapcsold be.\n
## v1.5.4 BÉTA – Szervizszerkesztő hibajavítás
- A kategóriaváltáskor a teljes Megnevezés mezőblokk cserélődik, a felirat nem sokszorozódik.
- Kategóriaváltáskor a korábbi kategóriához tartozó megnevezés törlődik, új tétel választandó.
- A járműlap kapcsolódó legördülőjének ugyanilyen frissítési hibája is javítva.
- Meglévő szervizrekord kategória/megnevezés átírásakor az egyszerű költségmód régi tételhivatkozása nem marad meg.
- A szinkronizációs protokoll és az adatmodell nem változott.

- Az Egyéb költségek táblázatban a rögzített kilométeróra-állás immár külön oszlopban látható (üres adatnál —); adatmigrációra nincs szükség.


## v1.6.0 BÉTA – Data Safety Plus
- Visszaállítás előtt interaktív, közérthető mentés-előnézet a rekordok számával, blokkoló hibákkal és figyelmeztetésekkel.
- Járműre mutató idegen kulcsok ellenőrzése; hiányzó/duplikált rekordazonosítók blokkolása; típus-/gumihivatkozásoknál nem blokkoló figyelmeztetés.
- Tankolási kilométeróra-időrend ellenőrzése (nem blokkoló figyelmeztetés).
- A tényleges helyi adatcsere, a korábbi állapot helyi megőrzése és a szinkronalap törlése egyetlen IndexedDB-tranzakcióban.
- Visszaállítás előtt külön JSON-mentést kér, amelyet a felhasználó megerősít.
- Új „Adatállomány ellenőrzése” és „Helyi helyreállítási pont” gomb az Adatkezelés menüben.
- A helyreállítás automatikusan kikapcsolja az automatikus szinkronizációt; az első szinkront utána kézzel kell végezni.
- A meglévő schemaVersion=2 és IndexedDB v1 változatlan maradt, hogy a v1.5.x kompatibilitás megmaradjon.
- A helyi helyreállítási pont nem helyettesíti a külön mentett JSON-t: azonos böngésző-tárhelyen van, és a következő visszaállítás felülírja.
- Egyidejű Google Drive-feltöltések továbbra sem atomi műveletek: a kézi, egymás utáni szinkronizáció javasolt.


## v1.7.0 BÉTA – Sync Safety, kézi felhőág-egyesítés
- A v1-es szinkronfájlokat változatlanul olvassa. Az új pillanatképek `carexpense-sync-v2` formátumúak, több `parents` azonosítóval. A v1.6 vagy régebbi eszközök **nem tudják** az új v2 fájlokat olvasni: minden eszközt frissíts.
- A felhőgráf összes csomópontjának szerkezeti, rekord- és szülőellenőrzése (hiányzó szülő, kör, független gyökerek tiltása).
- Párhuzamos felhőágaknál közös ős alapján, háromutas egyesítéssel dolgozik; eltérő ugyanazon rekordnál az ismert döntési felületet használja. A törlés és módosítás ütközést okoz.
- Kézi megerősítés után immutábilis, több szülőhöz kapcsolt új felhőpillanatkép készül. A régi fájlokat sosem törli.
- Felhőelőzmény újraellenőrzése feltöltés előtt/után, helyi szinkronalap tartalmának összevetése a felhőben lévő őssel.
- Egy IndexedDB-tranzakcióban történik a helyi adat és a sikeres felhőazonosító elmentése; közben megváltozott helyi rekordoknál a művelet leáll.
- NINCS szerveroldali compare-and-swap/lock: az egyszerre feltöltő eszközök továbbra is új ágakat hozhatnak létre. Automatikus szinkronizációt ne kapcsold be.
- Független, közös ős nélküli Drive-előzmények esetén nem találgat: megszakítja az egyesítést.
- Első telepítéskor készíts JSON-mentést minden eszközön; tesztelj manuálisan, különböző tesztrekordokkal.

- Az automatikus szinkron kapcsolója v1.7.0-ban tiltva van; a korábban beállított automatikus szinkron bekapcsolását felülírja.


## v1.7.1 BÉTA – szinkron-kompatibilitási hotfix
- Korábbi szinkronalapoknál csak a ténylegesen szinkronizált rekordtáblákat hasonlítja a Drive-on szereplő közös ős megfelelő tábláihoz; a metaadatok (`exportedAt` és egyéb nem szinkronizált mezők) eltérése nem ok a leállásra.
- A rekordadatok, törlések és szerkezeti ellenőrzések változatlanul szigorúak: eltérésnél leállás, nincs automatikus felülírás.
- Ha egy sikeres szinkron nem hoz létre új felhőfájlt, akkor a helyi `syncBase.snapshot` a tényleges Drive-pillanatképre mutató tartalomként frissül, nem a csak szemantikailag azonos helyi JSON-ra.
- A v2 szinkronprotokoll, JSON-séma és az automatikus szinkron tiltása változatlan.
- Az újracsatlakozás és a Drive-integráció élő tesztje szükséges iPhone-on/iPaden.

## v1.7.2 BÉTA – Sync Recovery és törlési figyelmeztetés
- A helyi rekordokat ténylegesen módosító sikeres szinkronok előtt az előző `all` állapot a külön `syncRecovery` kulcson kerül megőrzésre ugyanabban az IndexedDB tranzakcióban. Ez nem írja felül az import/visszaállítás `restoreRecovery` mentőpontját.
- A Beállítások → Adatkezelés → Szinkron előtti állapot gomb mentés-előnézettel, explicit megerősítéssel és külön JSON-exporttal teszi lehetővé az előző szinkron előtti helyi állapot visszaállítását. A visszaállítás a szinkronalapot törli.
- Ha ütközésnél a rekord egyik oldalon törölt, külön figyelmeztetés jelenik meg az esetleges következményekről.
- A szinkronprotokoll továbbra is carexpense-sync-v2; a JSON schemaVersion=2 változatlan.
- NINCS atomi, szerveroldali Drive CAS/lock; automatikus szinkron továbbra is tiltva.
- A szinkronmentőpont ugyanabban a böngészőtárhelyben van, minden következő módosító szinkron lecseréli; nem helyettesíti a külön mentett JSON-t.


## v1.7.3 BÉTA – iPad Határidők űrlap hotfix
- Csak a Határidők rekord szerkesztő rácsát módosítja.
- 1400 CSS px alatt tabletméretben két oszlop, 760 CSS px-ig egy oszlop.
- A dátummező nem csúszhat rá a mellette lévő mezőre; az iPad Safari natív mezőjének min-width/appearance kezelése javítva.
- A szinkronizációs algoritmus, JSON séma és IndexedDB szerkezet nem változott.


## v1.7.4 BÉTA – iPad Safari date input hotfix
- Határidők dátummező: egységes 48px magasság üresen és kitöltve, kétoszlopos iPad nézetben is.
- Visszaállítva a natív Safari dátumvezérlő; kizárólag a Határidők űrlap CSS-ét módosítja.
- A szinkronizáció és az adatmodell nem változott.
\n\n## v1.7.5 BÉTA – iPad dátummező és verziótörténet\n- A Határidők dátummezőnél eltávolítottuk a korábbi, iPad Safari alatt túlméretező belső pseudo-element szabályokat. A dátummező minden állapotban 46px magasságot kap, maximált mérettel és 100%-os szélességgel.\n- A verziótörténet kiadásainak számozását és sorrendjét javítottuk (v1.6.0, v1.7.0, v1.7.2, v1.7.3).\n- A Súgó és a Beállítások korábbi verzióhivatkozásai frissültek.\n- Nem változott: adatséma, szinkronprotokoll, üzleti logika.\n- Ellenőrizendő valódi iPadOS Safari alatt: üres és kitöltött dátummező, álló/fekvő nézet.\n
## v1.7.6 BÉTA – iPad Safari dátummező

A Határidők esedékességi dátummezője egységes 46 px magas, balra igazított kijelzést kapott, üres és kitöltött állapotban egyaránt. A látható dátumot az átlátszó, kattintható natív `<input type="date">` vezérlő frissíti; az értékbeolvasás és a kötelezőmező-ellenőrzés változatlan. A szinkronizációs motor, a séma és a mentések nem változtak.

Valódi iPadOS Safari ellenőrzés szükséges: üres állapot, dátumválasztás, mentés, szerkesztés, álló és fekvő tájolás.

## v1.7.7 – ellenőrzött kiadás
Korábbi v1.7.6 ZIP hibája: az index.html fejléc és title v1.7.5-öt mutatott, bár a service worker verziószáma v1.7.6 volt. Most minden élő verziójelző v1.7.7. A dátummező v1.7.6-os megjelenítése megmaradt. A Google Drive és az adatséma nem változott.


## v1.8.0 BÉTA – Reliable Sync I

A Drive GET olvasások átmeneti hálózati hibánál vagy HTTP 429/500/502/503/504 esetén korlátozottan (legfeljebb összesen három próbálkozással) ismétlődnek, 350/900 ms várakozással. A tokenlejárat és az offline állapot külön hiba marad. **POST feltöltés automatikus ismétlése tilos**, mert a szerver már létrehozhatta a pillanatképet. Ilyenkor az alkalmazás a helyi adatokat megtartja, és következő kézi szinkronban ellenőrizhető a Drive előzmény.

A kiadás **nem** oldja meg atomi módon az egyidejű feltöltéseket, ezért az automatikus szinkron továbbra is le van tiltva. Ez egy konzervatív, első Reliable Sync részkiadás, nem a teljes v1.8-as cél lezárása.


## v1.8.1 BÉTA – Egygombos Google-csatlakozás és kézi szinkron
- Ha egy korábban csatlakoztatott Google-fiók hozzáférési tokenje lejárt, a Szinkronizálás most gomb nem tiltott: Google-csatlakozás és szinkronizálás feliratot mutat.
- A felhasználói gombnyomásból kér rövid életű tokent; annak sikeres beérkezése és a Drive mentéslista sikeres lekérése után a szokásos megerősítéssel indítja a kézi szinkront.
- Google hibánál vagy sikertelen listaolvasásnál nem indít szinkront.
- A már érvényes tokennel a szokásos kézi szinkron működik. Automatikus szinkron továbbra is tiltott.
- Nem érinti a helyi adatbázist, a rekordokat és a Google Drive-pillanatképek formátumát.


## v1.8.2 BÉTA – Reliable Sync II
- Bizonytalan eredményű Drive POST feltöltést soha nem ismétel automatikusan.
- Az egyedi nevű felhőpillanatképet GET-tel visszakeresi, a szülőket és az összes szinkronizált rekordot ellenőrzi.
- Csak egyetlen, ellenőrzött találatnál használja az új pillanatkép-azonosítót.
- Hiányzó, hibás vagy többértelmű eredménynél biztonságosan megáll, a helyi állapot marad.
- A szinkron előtti JSON-biztonsági mentésről szóló figyelmeztetés emlékeztető; továbbra sem készít automatikus fájlmentést.
- **Az automatikus szinkron továbbra is letiltott**, mert két eszköz ténylegesen egyidejű írása nem atomi.
- A mentési séma, Drive-fájlformátum és `.github/workflows/safety-check.yml` változatlan.


## v1.8.3 BÉTA – Reliable Sync III

- Ha a böngésző támogatja a Web Locks API-t, ugyanazon webhely és böngészőprofil párhuzamos lapjai/PWA-ablakai közül egyszerre csak egy indíthat kézi szinkront. Ha foglalt, az új kérés figyelmeztetéssel leáll.
- A feltöltés nélküli, csak helyi szinkron is újraellenőrzi a felhőelőzmény-végpontokat közvetlenül az IndexedDB-mentés előtt. A közben megváltozott felhőnél nem mentünk elavult szinkronalapot.
- **Korlát:** Web Locks nincs minden környezetben; a zárolás nem működik külön eszközök és külön böngészőprofilok között. A Google Drive továbbra sem biztosít atomi összehasonlítás-plusz-feltöltést. A ténylegesen egyidejű iPhone/iPad feltöltést ezért NEM tekintjük biztonságosnak; automatikus szinkron kikapcsolva marad.
- Drive protokoll, JSON adatséma, felhasználói rekordok és workflow-fájl **nem változtak**.
- Új célzott tesztek: az egyablakos zárolás, foglalt zárolás, Web Locks nélküli kompatibilitás és a végső no-upload felhőellenőrzés ellenőrzése.


## v1.8.4 BÉTA – Határidő dátumválasztó asztali böngészőben
A finom mutatós, hover-képes eszközökön a határidő natív dátummezője ismét látható, így a naptár ikon és a dátumválasztó az eredeti böngészős módon használható. Az iPhone/iPad érintős megjelenítése változatlan.
A Google Drive-szinkron és a JSON-adatformátum nem változott.


## v1.8.6 BÉTA – Reliable Sync IV + dátumválasztó
- A v1.8.4 asztali Határidők natív date picker CSS-javítását tartalmazza.
- A sikeres Drive POST után kötelező független GET visszaolvasás; format, szülőazonosítók és rekordok ellenőrzése.
- Visszaolvasási hiba vagy tartalmi eltérés esetén a helyi adatállomány és a közös szinkronalap változatlan marad. Újabb POST nem indul.
- Nem szünteti meg a külön eszközök közti atomi feltöltés hiányát. Automatikus szinkron továbbra is tiltva.
- A `.github/workflows/safety-check.yml` fájlt nem kell módosítani; a tesztmappa új tesztet kapott.


## v1.8.6 BÉTA – Reliable Sync V és asztali dátummező
A PC-s Határidők dátummező a Tankolások és Szerviz natív HTML date mezőjét használja. A speciális, rétegezett dátumkijelzés kizárólag iPhone/iPad eszközön jön létre. A Drive-feltöltés utáni ellenőrzést rövid stabilizációs várakozás és még egy teljes felhőelőzmény-olvasás követi, mielőtt a helyi állapot mentése megtörténne. Ez csökkenti a közel egyidejű feltöltések kockázatát, DE nem teszi atomi műveletté. Az automatikus szinkron kikapcsolva marad.


## v1.8.7 BÉTA – Reliable Sync VI: gyorsított, ellenőrzött előzményolvasás
A 70 mp-es kézi szinkron egyik valószínű oka, hogy az előzmények összes fájlját minden szinkronfázis újra letöltötte. Most a műveleten belül az azonos ID-val, módosítási idővel és mérettel listázott, korábban beolvasott JSON ismételt letöltése elmarad. A Drive fájllistáját minden biztonsági ellenőrzéskor frissen kérjük, és a korábban nem látott vagy változott fájlt visszaolvassuk. A frissen feltöltött fájl önálló tartalmi visszaellenőrzése nem marad el. A késleltetett ellenőrzést és a 1,2 mp-es várakozást megtartjuk, mert másik eszköz új felhőágát csak így van esélyünk észlelni. A szinkron időtartama az adatkezelési panelen megjelenik. A tényleges gyorsulás Drive- és eszközfüggő; nincs garantált idő.
A felhőben létrejövő párhuzamos ágak atomi kezelése továbbra sem garantált. Auto-sync továbbra is tiltott.


## v1.9.0 BÉTA – Reliable Sync VII
- A felhőállapot aláírása most minden ismert Drive-pillanatkép-azonosítóhoz a `modifiedTime` és `size` metaadatot is hozzárendeli. Így a már meglévő fájl módosítását is észlelheti a szinkron véglegesítése előtt.
- A szinkron alatt elkülönülő GET-kérésszám, olvasási újrapróbálás, média-letöltés, gyorsítótár-találat és szakaszidők láthatók. Az adatrekordok és a Google OAuth-token nem kerülnek naplózásra.
- Nem változik az adatséma, az OAuth-folyamat vagy a szinkron pillanatkép formátuma. Az automatikus szinkron kikapcsolva marad.
- Korlát: két független eszköz tökéletesen egyidejű Drive-feltöltése továbbra sem atomi, a feltöltések új felhőágat hozhatnak létre.


## v1.9.0 BÉTA – Ellenőrzött, tartós gyorsítótár
A Google Drive-fájlok minden szinkron előtt újra listázódnak. A már ellenőrzött történeti fájlok tartalma az IndexedDB-ben opcionális gyorsítótárba kerül, és csak azonos Drive ID + módosítási idő + méret + MD5 mellett használható újra. Ha az MD5 hiányzik, új letöltés történik. A hibás vagy tele tárhely nem gátolja az adatok szinkronizálását. A szinkron biztonsági ellenőrzései és a kézi üzemmód megmaradnak. A gyorsítótár nem szerepel a JSON exportban.


## v1.9.0 BÉTA – Reliable Sync IX
Feltöltés után észlelt párhuzamos Drive-felhőágak esetén az alkalmazás egyszer megkísérli az ütközésmentes egyesítést és egy változatlan előzményeket megőrző új, több szülős pillanatképet hoz létre. Azonos rekord eltérő módosításakor / törlés-módosításkor megáll, a helyi adatok változatlanok. Újabb versenyhelyzet esetén nem ismételgeti korlátlanul a feltöltést. A Drive nem támogat itt tranzakciós compare-and-swap-t; teljes egyidejűségi garancia nincs. Auto-sync tiltva.


## v1.9.1 BÉTA – Közös ősök biztonságos kezelése
A több egymással nem összehasonlítható közös ős nem blokkol minden esetet. Azonos szinkronrekordoknál az egyik bázis egyenértékű. Eltérő rekordsorozatoknál a közös gyökér konzervatív összevetési alap; az eltérő közös-ős rekordoknál a végpontok eltérését kötelező felhasználói konfliktusként kérjük feloldani. A többi független módosítás háromutas egyesítéssel kezelhető. Több mint két aktuális felhővégpont ilyen konfliktusánál biztonsági leállás. A Google Drive korábbi pillanatképei megmaradnak.


## v1.9.2 BÉTA – Reliable Sync stabilizáció
- A választható, helyi IndexedDB pillanatkép-cache váratlan olvasási hibája esetén a szinkron továbbra is végrehajtható friss felhőellenőrzéssel. A UI zárolása minden esetben felszabadul.
- Új, futtatható hiba-/ütközés-/helyreállítási regressziós tesztek, amelyek a tényleges függvényeket futtatják szimulált Drive- és IndexedDB-hibákkal.
- Szerveroldali atomi CAS hiányában a két eszköz szándékosan egyidejű feltöltésének biztonsága továbbra sem garantált. Automatikus szinkron változatlanul tiltva.
- A Drive-fájlformátum, a helyi adatmodell és a `.github/workflows/safety-check.yml` változatlan.


## v1.9.3 BÉTA – Felhőelőzmény ellenőrzése és biztonságos diagnosztika
- Új csak olvasó felhőellenőrzés: teljes DAG-validáció, felhőágak száma, helyi közös szinkronalap ellenőrzése.
- Eredmény a Beállítások → Adatkezelés oldalon jelenik meg; a művelet nem végez Drive POST-ot és nem írja át a helyi rekordokat.
- Diagnosztikai összefoglaló másolása: csak szinkronidők, kérésstatisztikák és állapot, személyes autóadatok nélkül.
- A kézi egyesítés, az MD5-ellenőrzött tartós gyorsítótár és az automatikus szinkron tiltása változatlan.


## v1.9.4 BÉTA – Előtérbeli, csak olvasó felhőellenőrzés
Az Adatkezelésben külön aktiválható automatikus felhőelőzmény-ellenőrzés, ha az alkalmazás láthatóvá válik. Legfeljebb ötpercenként próbálkozik, aktív token és internet kell hozzá. Nem indít feltöltést, helyi rekordcserét vagy automatikus Google-engedélyezést. Az automatikus kétirányú szinkron továbbra is tiltott.

## v1.9.5 BÉTA – Felhőváltozás-jelzés
- Opt-in előtéri csak olvasó Drive-előzmény-ellenőrzés továbbra is minimum ötpercenként.
- Az alkalmazás tetején tartós értesítés jelenik meg, ha a korábbi sikeres szinkronalaphoz képest a felhőben eltérő rekordállapot van. Párhuzamos ágak, ismeretlen/eltérő szinkronalap és első szinkron esetén külön üzenet.
- Hiba esetén nem törli a korábbi figyelmeztetést. Sikeres kézi szinkron vagy Google-kijelentkezés törli.
- Nincs automatikus Drive-feltöltés, engedélykérés, rekordmódosítás vagy új adatmodell. A Google Drive tranzakcionális zárolása továbbra sem biztosított.


## v1.9.6 BÉTA – egygombos szinkron a felhőváltozás-jelzésből
- Új felhőadat / párhuzamos ág: a felső értesítésben **Szinkronizálás most**. A gomb az Adatkezelés oldalra navigál, majd a meglévő, egygombos kézi szinkront indítja (lejárt token esetén a szokásos Google-csatlakozással). A biztonsági JSON-figyelmeztetés, ütközéskezelés és jóváhagyás megmarad.
- Eltérő helyi alap / első szinkron: **Adatkezelés megnyitása** – nincs közvetlen szinkronindítás.
- Sem az értesítés, sem a háttérbeli felhőellenőrzés nem indít automatikus feltöltést vagy bejelentkezést. Az automatikus szinkron tiltott.


## v1.9.7 BÉTA – Smart Sync állapotáttekintés
A csak olvasó felhőellenőrzés után külön megjelenik a helyi, utolsó szinkron óta módosult adatkategóriák száma, a távoli felhőállapot és a felhőágak száma. A másolható diagnosztika csak ezeket az összesítő értékeket tartalmazza, nem tartalmaz járműadatokat vagy rekordazonosítókat. A funkció nem indít automatikus szinkront, OAuth-ot vagy feltöltést.


## v1.9.8 BÉTA – V2.0 előtti helyi ellenőrzés

Az Adatkezelés oldal új **Helyi állapotellenőrzés (csak olvasás)** gombja frissen olvassa az IndexedDB-ben elmentett adatállományt. A korábbi ellenőrző szerkezeti hibáit/figyelmeztetéseit darabszámként mutatja, ellenőrzi a szinkronalap adatszerkezetét, és ha elérhető, megjeleníti a böngésző teljes webhelyhez tartozó becsült tárhely-kihasználtságát. Nem módosít adatot, nem indít Drive-kérést vagy szinkront, és nem helyettesíti a külön JSON-mentést.

A szinkronprotokoll, az automatikus szinkron tiltása és a tartós gyorsítótár változatlan.


## v1.9.9 BÉTA – v2.0 előkészítő ellenőrzőjelentés
Az Adatkezelésben új, kizárólag helyi olvasási művelet: mentett IndexedDB szerkezeti ellenőrzése, JSON körút (serializálás és visszaolvasás), helyi szinkronalap szerkezete, PWA service worker és becsült tárhelyhasználat. Másolható technikai jelentés, rekordértékek és azonosítók nélkül. Nem készít tényleges biztonsági mentést és nem ellenőrzi a Drive aktuális állapotát. A szinkronizációs motor és adatséma változatlan.


## v2.1.1 BÉTA – KÍSÉRLETI automatikus szinkron
A v2.0 STABLE kiadástól külön tesztverzió. Alapértelmezett mód: kézi szinkron. Az Adatkezelésben eszközönként, Google-kapcsolat és előzetes sikeres kézi szinkron után, külön figyelmeztetés jóváhagyásával lehet bekapcsolni. Előtérbe kerüléskor kb. 3 mp, helyi mentés után kb. 20 mp késleltetés; csak online és érvényes token mellett. Automatikus újrabejelentkezést nem próbál. Konfliktus, több felhőág, hiba esetén felfüggesztés és kézi ellenőrzés. A Drive NEM ad atomi többkészülékes zárolást: ne engedélyezd egyszerre két készüléken éles adatokkal! Előbb készíts ellenőrizhető külön JSON-exportokat.


## v2.1.1 – Szinkronizáció eredményének megjelenítése
Minden sikeres automatikus és kézi szinkron után a felső státuszban megjelenik a felhőbe és a felhőből átvett rekordváltozások száma, időtartam, időpont. A számítás a szinkron előtti és végleges rekordállapotból történik; új, szerkesztett és törölt rekord egyaránt számít. Az eredmény későbbi lapváltáskor és újraindításkor is látható. A push értesítés továbbra sem része a szerver nélküli kiadásnak.


## v2.1.2 BÉTA – Auto Sync hibatűrés és visszajelzés
A felső státuszsor külön jelzi a pillanatnyi offline helyzetet, a lejárt vagy hiányzó Google-hozzáférést és a sikertelen automatikus szinkront. A sikertelen művelet figyelmeztetése újraindítás után is megmarad; sikeres szinkron törli. Az utolsó sikeres szinkron külön látható, de nem bizonyítja a jelenlegi felhőegyezést. A kézi szinkron és a Drive-adatmodell változatlan.


## v2.1 RC1 – kiadásjelölt
Az RC1 a v2.1.3 BÉTA tesztelt funkcionalitására épül: opcionális automatikus kétirányú szinkron, tartós gyorsítótár, hibajelzés, helyreállítás, ütemezési védelem. A motor és az adatséma változatlan. A külön eszközök közel egyidejű Google Drive-feltöltése továbbra sem tranzakcióbiztos, ezért az automatikus szinkron kísérleti és készülékenként külön kapcsolható.


## v2.1 RC2 – asztali JSON-export javítás
Windows/asztali böngészőn a JSON mentés közvetlen letöltéssel indul; a mobilos megosztás megmarad. Az export státusza nem keveredik a visszaállítással. Visszaállítás előtt továbbra is kötelező külön mentés és a mentés felhasználói megerősítése. A szinkronmotor és az adatséma változatlan.


## v2.3.0 BÉTA – Gördülő átlag és megjelenés
Az Áttekintés fogyasztásdiagramján választható a 3 / 5 / 10 tankolási szakaszos gördülő átlag. A számítás az utolsó N értékelhető szakasz teljes literéből és távolságából történik, nem az egyes százkilométeres értékek számtani átlagából. A felület fejlécében Világos / Sötét / Rendszer szerint mód választható. A beállítások kizárólag helyi localStorage kulcsok, nem részei az IndexedDB járműadatainak és a Drive-szinkronnak.


## v2.3.0 BÉTA – Karbantartási áttekintés
A Szervizfigyelő már meglévő MasterData, járműspecifikus intervallum és szervizelőzmény alapján számolja az esedékességet. Új: állapotjelzés az Áttekintésen, állapotszűrő a Szervizfigyelőben, valamint hiányzó szerviz-alapadatok és kevés tankolási szakasz egyértelmű jelzése. Nincs adatmodell- vagy Drive-protokoll változás.


## v2.4.0 BÉTA – Rekordszűrés, járműarchívum, grafikon tooltip
A keresés mellett dátumtartomány- és kategóriaszűrés; archivált járművek megjelenítése és visszaaktiválása. Áttekintés SVG diagramokon pontos érték egérrel, érintéssel, fókuszban. Az adatséma és a Drive-szinkronprotokoll változatlan.


## v2.6.0 BÉTA – Költségösszehasonlítás és 12 havi trend
- Az Áttekintésen minden jármű (archivált is) összesített költsége és Ft/km mutatója megjelenik a kiválasztott évben vagy összes évre.
- A hiányos kilométeróra-adatokból nem készül megtévesztő Ft/km mutató.
- A kiválasztott járműnél havi és 12 havi gördülő költséggrafikon látható. A teljes 12 havi ablak előtt nincs görbe.
- Az adatmodell, a Drive-szinkron, az automatikus szinkron ütemezése és a .github/workflows/safety-check.yml változatlan.


## v2.6.0 BÉTA – Gumiprofilmérés és DOT
A meglévő DOT mező értelmezése és egy garnitúra rekordjához opcionálisan csatolt, dátumozott négy pozíciós profilmélység-előzmény. Régi rekordokhoz nem kell alapérték, sémaverzió nem változik. Az azonos garnitúrát különböző eszközökön egyidejűleg módosítva a meglévő rekordütközés-védelem lép életbe. A mérések nem helyettesítik a gumik szakszerű állapotfelmérését.


## v2.8.0 BÉTA – PDF autóelőélet
A főmenü új **PDF autóelőélet** oldalán járművenként nyomtatható előnézet készül a szerviz-, tankolási, egyéb költség-, gumigarnitúra- és gumiciklus-bejegyzésekből. A rendszám, VIN, költségek és megjegyzések alapértelmezetten nincsenek benne a megosztható változatban. A **PDF mentése / nyomtatás** a böngésző natív nyomtatási párbeszédablakát indítja: válaszd a PDF-mentést. A kimenet a készüléken készül, offline is működik. Nem igényel külső PDF könyvtárat, Drive engedélyt vagy új adatmodell mezőt.


## v2.8.0 – Mobil PDF és járműfotó
A jármű adatlapon és a riportban egy JPEG formátumra alakított, legfeljebb 95 KB méretű kép menthető. A kép a járműrekord része: a JSON exportba, Drive-szinkronba és annak pillanatkép-előzményeibe is bekerül. A nagyobb tartalmi méret miatt szinkron lassulás lehetséges. Másik eszközön csak frissített v2.8 klienssel szerkeszd.
A PDF offline, böngészőoldali Canvas→JPEG→PDF eljárással készül; iOS-en a megosztási felületből válaszd a Mentés a Fájlokba lehetőséget, Windows alatt a letöltés működik. A PDF nyomtatható és többoldalas; a szöveg képként kerül a PDF-be (nem kijelölhető).


## v2.9.0 BÉTA – PDF és UI finomítások
A PDF készítője az oldaltörések előtt összeszámolja a szakaszcím, oszlopfejléc és táblázatsorok várható magasságát. Egy teljesen elférő táblázatot nem bont oldalakra, hosszabb táblázatnál pedig az oszlopfejlécet megismétli. A szakaszcím az első rekordokkal együtt marad. A felület a billentyűzetfókuszt, vezérlőméretet, státuszok tördelését, PDF-beállításokat és sötét módot egységesíti. Nincs adatmodell- vagy szinkronprotokoll-módosítás.


## v2.10.1 BÉTA – Mobile Navigation & Appearance
Mobil menü bal/jobb oldal választással; hamburgergomb a választott oldalon. Megjelenés a Beállítások részen, helyi színséma és sűrűség. iOS natív dátummezők szélességvédelme. Szinkron és adatséma változatlan.


## v2.10.1 BÉTA – Mobil hotfix
A Járművek űrlapon az iOS dátummező kereten belüli kijelzést és natív dátumválasztót kap. A mobilmenü a kiválasztott képernyőszél felől behúzható és visszasöpörhető; a hamburgergomb és a menüoldal választása változatlanul működik. Az adatséma és a szinkronmotor változatlan.


## v2.10.2 BÉTA – Megjelenítés finomítása
- Normál / Kompakt: látványosan eltérő táblázatsorok, kártyák, margók és térközök.
- Betűméret: Kicsi / Normál / Nagy / Extra nagy (készülékenként tárolt).
- A szinkron, az adatmodell és a PDF-export változatlan.

## v3.2.2 BÉTA – Local OCR Engine (online bootstrap)
- Külön kamera/galéria mindkét fotótípushoz; automatikus OCR és űrlapjavaslat.
- Tesseract.js 6.0.1 (Apache-2.0), core 6.0.0, hun+eng blokkhoz, eng ODO-hoz. https://github.com/naptha/tesseract.js
- Az OCR-függőségek CDN-ről töltődnek; első és esetenként későbbi felismeréshez internet szükséges. A teljes offline OCR nincs garantálva. A fotó helyben, memóriában marad; a CDN csak programot és nyelvi adatokat szolgáltat. Élő szöveg továbbra is használható.
- Az ODO-t közelről fotózd; ellenőrizd az átvett mezőket. A mentés kézi.

## v3.2.3 BÉTA – Smart Image Processing
- Shell OCR: `Ft/}`, vesszővel tagolt HUF, részösszeg/kártyás összeg (csak ellenőrzött tartalék), promóciós lejárati dátum kiszűrése. A hiányzó évszámot nem találgatja.
- ODO: a teljes műszerfal helyett az eredeti képből kivágott, felnagyított egyetlen sor; fehér számjegyek küszöbölése és invertálása, szükség esetén kontrasztos második felismerés. Az automatikus kezdőterület a beküldött Kia-fotó kompozíciójára készült, nem univerzális.
- Eltérő fotó esetén: ODO terület kijelölése → bal felső és jobb alsó sarok érintése → Szöveg felismerése újra. Csak a javasolt érték kerül az űrlapra, mentés továbbra is kézi. A kép nem kerül az adatbázisba/Drive-ra.
- A tényleges iOS WebAssembly felismerés készüléken tesztelendő; az OCR könyvtár CDN-betöltése miatt az offline OCR továbbra sem garantált.
- A szinkronmotor és az adatséma változatlan.
