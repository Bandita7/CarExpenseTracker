# CarExpense Tracker v3.4 RC1 – végső ellenőrzési terv

Frissítés előtt ments minden érintett készülékről JSON-t; ne töröld az alkalmazás adatait. Szándékosan hibás vagy párhuzamosan módosított tesztadatokhoz külön böngészőprofilt, teszttelepítést és elkülönített Drive-t használj, ne az éles előzményeket.

## Első kör – lényeges készülékes ellenőrzések

- [ ] A teljes csomag telepítése a v3.3.0 helyére; online frissítés azonos URL-en, **v3.4 RC1** a Névjegyben. Járművek, fotók, tankolások, szervizek, költségek, gumiciklusok és szűrők megmaradnak.
- [ ] Tankolás: csak kézi űrlap, 5–6 számjegyű km, 43 L × 573 Ft = 24 639 Ft. Nincs blokkfotó és nincs OCR-beolvasás. Mentés, módosítás, megszakítás. Járműképet továbbra is lehet választani.
- [ ] A **Statisztikák → Adatminőség** nyissa meg a korábbi csökkenő óraállásokat. Mindkét határrekord megjelölt dátummal, km-rel és Szerkesztés gombbal jelenik meg. Mégse visszavisz, nem ír adatot; módosítás után frissül a lista. Időszakváltásnál az audit nem szűkül, autóváltásnál csak az új autót mutatja.
- [ ] Külön tesztautó: 2026.01.01 = 10 000 km, 2026.01.11 = 9 900 km. A 100 km-es csökkenés jelzett, az érintett útra ne legyen számolt érték. A második érték megjelölése becsültként ne rejtsen el hibát. Javítsd 10 200-ra: a csökkenés eltűnik, a 200 km becsült; a jelölés mentés, újratöltés és JSON-export után megmarad.
- [ ] Gumiciklus: régi garnitúra leszerelése 2026.04.01 10 000 km-nél, új felszerelése ugyanezen a napon és km-nél: nincs rés. Módosítsd a következő kezdőt 2026.04.02-re és 10 020 km-re: észrevétel. Átfedő dátum, ugyanazon napi km-átfedés vagy több nyitott ciklus: figyelmeztetés. Javítsd a határokat, ellenőrizd a számított ciklus km-t és felszerelt állapotot. Becsült határok külön jelölhetők.
- [ ] Statisztika és PDF: ellenőrizd a becsült feliratot, a színezett grafikonpontokat, a riport dátumait, értékeit és a megosztási sablonok adatvédelmét. A csupán megnyitott nézetek ne módosítsák a backup tartalmát.
- [ ] iPhone 15 Pro Safari és telepített PWA, iPad, PC/Firefox: sötét/világos téma, szűk kijelző, pipák, adatminőségi szerkesztés, görgetés, PDF. Online indítás után offline új tankolás, újratöltés, adatok és statisztika megmaradnak.
- [ ] Régi JSON import külön tesztprofilban; új JSON export, ismételt import; a becsült jelölők megmaradnak, a visszaállítás után az automata szinkron kikapcsolt állapotban marad.

## Második kör – szinkronbiztonság

A v3.3.0 motorja változatlan, helyben két izolált készülékmodell is ellenőrizte a közös szinkronalapról érkező párhuzamos mentéseket. Éles adatállományt ne használd ütközési teszthez.

- [ ] Frissíts minden készüléket. Mentés után az egyik eszközön rögzíts egy tesztbejegyzést, szinkronizálj, töltsd le a másikon. Fordítva is próbáld; becsült jelölés és járműkép is maradjon meg.
- [ ] Elkülönített tesztadatok és közös szinkronalap: egyik készüléken kapcsolat nélkül módosíts egy rekordot, a másikon egy másikat. Kézi szinkron mindkét oldalon egymás után: mindkét változás maradjon meg.
- [ ] Elkülönített teszttel, közös szülőre két független változás párhuzamos feltöltése: vagy sikeres egyesítés, vagy biztonságos leállás és új kézi szinkron. A két rekord maradjon meg. Ismételd meg ugyanazon rekord eltérő szerkesztésével: ne vesszen el egyik változat sem automatikusan, legyen explicit konfliktusfeloldás.
- [ ] Megszakadt hálózat, lejárt belépés és újracsatlakozás, megszakított feloldás. Nem jelenhet meg téves siker. Automatikus szinkron csak az eddigi feltételekkel, konfliktusnál szüneteltetve.
- [ ] Eltérő vagy régi mentés helyreállítása kizárólag megerősített backup után. Ne fusson ellenőrizetlen automatikus feltöltés.

## Korábbi regressziós ellenőrzések

Az alábbi korábbi teszttervek a megmaradt funkciókhoz használhatók. A régi verziószámokat, OCR- és blokkfotó-teszteket, illetve az elavult frissítési lépéseket hagyd figyelmen kívül.

# CarExpense Tracker v3.3.0 BÉTA – ellenőrzési terv

A közös v3.2/v3.3 kiadást nagyobb készülékes tesztkörben ellenőrizd. Az alábbi tesztadatokhoz lehetőleg külön böngészőprofilt vagy külön teszttelepítést használj. A tényleges adatállományról előtte készíts JSON-mentést.

## 1. Frissítés, adatbiztonság és offline

- [ ] Készíts mentést a 3.2.7-ben, jegyezd fel járműveid és rekordjaid számát, néhány összeget és az utolsó rögzített óraállást. A teljes új ZIP-et azonos webcímre telepítsd. Aktiváld a frissítést, ellenőrizd a 3.3.0 verziót; a korábbi adatok, fotók, témaválasztás és menübeállítás maradjanak meg.
- [ ] iPhone 15 Pro telepített PWA, Safari, iPad, Windows/Firefox: minden régi és új nézet megnyílik, olvasható, a dátummezők és a pipák nem lógnak ki. Kompakt és nagy betűmérettel, világos és sötét témában is.
- [ ] Online megnyitás után offline indítás. Statisztikák, dátumválasztás, mentett szűrés, PDF-fájl, manuális tankolás, újratöltés és adatmegőrzés.
- [ ] Meglévő JSON-mentés importja külön tesztprofilban. A régi és új nézetek ugyanazon rekordokat és összegeket mutatják. A statisztikák, sablonok és PDF-export nem változtatják a rekordokat és szinkronrevíziókat.
- [ ] Drive-szinkron csak az összes eszköz frissítése után. Egy eszközön mentés, másikon letöltés, utána fordítva; tesztadatokkal, egymás után. A v3.4 párhuzamos szinkron nem változott.

## 2. Futásteljesítmény ellenőrzése

- [ ] Válassz külön tesztautót. Ezután rögzíts 2026.01.26-on 10 000 km-t és 2026.02.05-én 10 100 km-t. Csak ez a két állás legyen az adott autóhoz. Január 50 km, február 50 km, mindkét havi érték becslés, 5-5 nap lefedettség. 01.27–02.05 időszakra pontosan 100 km, márciusra nincs mérésből számolható érték.
- [ ] Ugyanazon óraállás és dátum szervizben is: ne legyen duplázás. Azonos napi eltérő növekvő állások különbsége hozzáadódik az adott naphoz.
- [ ] Havi/éves váltás, az összesített érték és csoportok. Évváltásnál és szökőévnél, valamint egyetlen óraállásnál is ellenőrzés. Vásárlás óta érték és évesített mutató (legalább 30 határolt nap kell).
- [ ] Korábbinál kisebb óraállás bevitele tesztadatokkal. Jelenjen meg figyelmeztetés, az érintett időszakhoz ne legyen számolt út. Előzmények alatt jelenjen meg az ellentmondás. Ellenőrizd a hibás és jövőbeli adatokat is.
- [ ] A grafikon pontjain a dátum/érték tooltip érintéssel, egérrel és billentyűzettel olvasható. A havi diagram a legutóbbi 24 csoportot mutatja, a részletes táblázat teljes.
- [ ] Üres, fordított vagy jövőbeli egyéni tartománynál figyelmeztetés; másik autóra váltáskor ne keveredjenek a rekordok.

## 3. Ár- és fogyasztási hatás, ellenőrző minta

Egy másik, üres tesztautóval, minden tankolás telitank:

| Dátum | Km | Liter | Ft/l | Összeg Ft |
|---|---:|---:|---:|---:|
| 2026.01.01 | 10 000 | 20 | 500 | 10 000 |
| 2026.01.15 | 10 200 | 20 | 500 | 10 000 |
| 2026.01.31 | 10 400 | 20 | 500 | 10 000 |
| 2026.02.14 | 10 600 | 16 | 600 | 9 600 |
| 2026.02.28 | 10 800 | 16 | 600 | 9 600 |

- [ ] Válassz 2026.02.01–2026.02.28 időszakot. A megelőző azonos hosszú időszak 2026.01.04–01.31. Mindkét időszak értékelhető útja 400 km, 2-2 szakasz. Az előző átlagár 500 Ft/L, fogyasztás 10 L/100 km, költség 5 000 Ft/100 km. Az új értékek 600 Ft/L, 8 L/100 km, 4 800 Ft/100 km. Az árhatás +900, a fogyasztási hatás −1 100, a változás −200 Ft/100 km.
- [ ] Hiányzó korábbi szakasz vagy ellentmondó óraállás esetén nincs hamis összehasonlítás. A metódus korlátainak szövege a kinyitható részben megtalálható.

## 4. Időszaki költségriport és PDF

- [ ] A 3. pont tesztjárművéhez rögzíts februárra 15 000 Ft saját fizetett szervizt és 3 000 Ft saját egyéb kiadást. Más által fizetett 1 000 Ft szerviz és egy gyári alapérték ne növelje az összeget.
- [ ] Februári költség összes kategóriával 37 200 Ft; csak szerviz kijelölésével 15 000 Ft. Mind kijelölése, kijelölés törlése, azonos nevű kategória eltérő típus alatt. Üres kijelölésnél a PDF gomb letiltott.
- [ ] PDF tételes lista nélkül és azzal. Havi és kategóriaösszegek, dátumhatárok és megfelelő járműnév. Többoldalas riport sok tétellel; olvasható, ismételt táblázatfejlécek.
- [ ] PC letöltés, iPhone/iPad fájlmentés vagy megosztás, megszakítás után visszatérés. A PDF-generálás nem módosít adatot.

## 5. PDF autóelőélet

- [ ] Januári és februári szerviz, tankolás, kiadás, gumiciklus. Februári intervallumban csak a dátumhoz tartozó események és a februárt érintő ciklusok. Gumigarnitúrák teljes jegyzéke. Egyoldalú dátumszűrés és „Összes időszak”.
- [ ] Eladáshoz / megosztáshoz sablon: ne legyen saját járműnév, kép, rendszám, VIN, összeg vagy megjegyzés. A szabad szöveges mezőket kézzel ellenőrizd. Előnézet és tényleges PDF egyezzen.
- [ ] Teljes saját előélet, alapbeállítás, egyéni pipák. Hibás dátumtartományban PDF-gomb letiltva. Másik autóra váltás és a dátumok ellenőrzése.

## 6. Mentett szűrés és regresszió

- [ ] Szervizlistában kereső, dátum és kategória beállítása, névvel mentés; töröld az aktuális szűrőket, töltsd vissza a profilt. A megfelelő sorok maradjanak.
- [ ] Újratöltés után is töltsd be. Másik autó vagy lista profilja ne jelenjen meg. Névütközés, törlés, és új szűrő elmentése; állományexport és szinkron ne vigye át ezeket a profilokat.
- [ ] Korábbi gyors és részletes tankolás, blokk kiválasztása, OCR és jóváhagyás, kézi km-bevitel. A kamerás kilométeróra-bevitel továbbra sem része az alkalmazásnak. Valódi, különböző kúthálózatok blokkjait továbbra is érdemes tesztelni.
- [ ] Áttekintés járműképpel, PNG átlátszóság, határidők, szervizfigyelő, gumiadatok, napló, import, export és offline mentés. Eddigi folyamatok változatlanok.
- [ ] Automatikus ellenőrzés: `node --test tests/*.test.cjs` és `node scripts/release-check.cjs`.

---

## Korábbi ellenőrzési tervek

# CarExpense Tracker v3.2.7 BÉTA – ellenőrzési terv

1. A 3.2.6 verzióval ments el egy JPEG-fotós és egy kép nélküli járművet. Készíts JSON-mentést. Azonos webcímen frissíts a teljes 3.2.7 kiadásra. A korábbi fotó, a helyettesítő rajz és a rekordok maradjanak meg.
2. Az első autó szerkesztésénél válassz átlátszó PNG-t széles üres margóval, fehér részletekkel és félig átlátszó árnyékkal. A zöld háttér az előnézetben látszódjon. Az üres margó tűnjön el, a fehér részek és az árnyék maradjanak meg. A Mégse hagyja érintetlenül a korábbi képet.
3. Mentsd a PNG-t. Ellenőrizd az Áttekintés, a Tankolás, a járműadatlap és az előéleti jelentés nézetét. Az autóhoz tartozó feliratok és az óraállás maradjanak olvashatók. Próbálj hosszú járműnevet, álló fotót, telefonos, táblagépes és széles elrendezést is.
4. Tölts fel nagyméretű átlátszó képet. A mentett fájl legyen legfeljebb 95 000 bájt, átlátszó háttérrel. A teljesen átlátszó vagy hibás kép kiválasztása esetén jelenjen meg üzenet, és az előző fotó maradjon meg.
5. Újratöltés és offline indítás után ellenőrizd, hogy a fotó megmarad. Próbáld ki az exportot és az importot tesztadatokkal. Eszközök közti szinkron előtt mindenhol frissíts.
6. A projekt gyökerében futtasd a `node --test tests/*.test.cjs` és a `node scripts/release-check.cjs` parancsokat.

---

## Korábbi ellenőrzési tervek

# CarExpense Tracker v3.2.6 BÉTA – ellenőrzési terv

## Frissítés és megjelenés

1. Tesztadatokkal indítsd a 3.2.5 kiadást. Válassz világos témát, készíts JSON-mentést, majd frissíts azonos webcímen a teljes csomaggal. Ellenőrizd a verziót, a rekordokat és a színséma megtartását. Üres böngészőprofilban a sötét téma induljon.
2. Új profilban az Áttekintésről adj hozzá egy 95-ös üzemanyagtípust és egy autót. Ellenőrizd az automatikus járműválasztást és az üres fogyasztási kártyát. Próbáld ki a saját járműfotót és az illusztrációt is.
3. iPhone-on ellenőrizd a három alsó menüpontot, a jobb és bal oldali menünyitást, a nagyméretű betűket és a biztonsági sávot a képernyő alján. iPaden és asztali böngészőben az oldalsávot és a táblázatos naplót is próbáld ki.
4. A Telitank, az Összevont tankolás és a PDF-jelölőnégyzetek legyenek érintéssel, feliratra kattintással és billentyűzetről is kezelhetők. Csökkentett mozgás mellett a pipa azonnal váltson.

## Tankolás és műszerfal

1. Egy 40 310 km-es előzmény után adj meg 40 933 km-t. A várt távolság +623 km. Módosításkor a rekord saját korábbi értéke maradjon ki az előzményekből. Egy korábbi napnál kisebb óraállásra jelenjen meg figyelmeztetés.
2. Próbáld ki a blokkfotót és az Élő szöveg beillesztését. A Shell-minta 2026. 11. 28-án 43 l × 573 Ft/l, összesen 24 639 Ft. A kézzel megadott óraállás maradjon változatlan. Az összeg legyen kézzel felülírható. A Kép eldobása hagyja meg az átvett mezőket.
3. Mentsd el, majd nyisd meg újra a naplót. A legújabb bejegyzés legyen az első. Ellenőrizd a szerkesztést, a Mégse gombot, a keresőt, a dátumszűrést, a szűrők törlését és a JSON-mentést.
4. A fogyasztási grafikonon válts 3, 6 és 12 szakasz között. Egyetlen pont és azonos fogyasztások esetén is legyen érvényes az ábra. Autóváltáskor az előző jármű adatai tűnjenek el. Ha a kiválasztott év hiányzik, álljon vissza a Minden év nézet.
5. Egyszeri online betöltés és PWA-frissítés után internet nélkül indítsd újra az alkalmazást, rögzíts kézzel egy tankolást, majd töltsd újra. Az új rekordnak, a grafikonnak, az ikonoknak és a helyi betűtípusoknak elérhetőnek kell lenniük.
6. Az élő Google Drive-kapcsolatot külön tesztfiókkal ellenőrizd. Az automatikus szinkron alapértelmezetten kikapcsolt állapotú.

---

## A korábbi kiadások ellenőrzési tervei


# CarExpense Tracker v3.2.5 BÉTA – ellenőrzési terv

1. Frissítés előtt készíts JSON-mentést. Telepítsd az új kiadást a megszokott helyre. Ellenőrizd a Névjegyet, a korábbi járműveket, a tankolásokat és az óraállásokat.
2. Nyiss új tankolást. A kilométeróra mező kötelező, kézi és egész számot vár. Próbálj 40933 és 123456 értéket külön-külön. A mező üresen ne engedjen menteni. Ne legyen órafotó, kijelölés vagy km-javaslat.
3. A Blokk beolvasása gombbal iPhone-on próbáld ki a kamerát, a fotótárat és a fájlválasztót. A választó megszakítása ne törölje a már begépelt adatokat. Az első felismerést internetkapcsolattal próbáld.
4. A Shell-minta várt adatai 2026. 11. 28., 43 liter, 573 Ft/liter, 24 639 Ft, 95-ös benzin. Ellenőrizd külön a beillesztést és a fotós felismerést. A szövegbe írt „ODO 123456 km” se módosíthassa a megadott 40933 értéket.
5. Ellenőrizd az újraolvasást, az eldobást, a Mégse gombot és a lapváltást futó felismerés közben. A félbehagyott felismerés eredménye ne módosítsa az új űrlapot. Az alkalmazás kézi adatbevitellel internet nélkül is használható legyen.
6. Mentés, újranyitás, szerkesztés és JSON-export után a kilométeróra legyen meg, a blokkfotó és a nyers szöveg maradjon ki. Az éles adatok módosítása nélkül, tesztjárművel ellenőrizd a szokásos szinkront.

---

## Korábbi verziók archívuma

Az alábbi leírások a korábbi kiadásokra vonatkoznak. A kilométeróra fotós felismerése a 3.2.5 verzióból kikerült.

# v3.2.4 BÉTA – Receipt & ODO Refinement

1. JSON-mentés, feltöltés (.github változatlan), zöld GitHub Actions, v3.2.4 BÉTA verzió.
2. iPhone: a Blokk beolvasása és Km-óra beolvasása gomb natív fotóválasztót nyit, a kamera/galéria/fájl elérhető; megszakított választás nem váltja át az előző képet vagy felismerési módot.
3. Az új Shell OCR-szöveg (Ft/), vesszős ezres tagolás, egysoros szöveg, kupondátum): 2026-11-28, 43 L, 573 Ft/L, 24639 Ft, 95. Különböző felismert árak/eltérő összeg esetén ne legyen találgatás.
4. ODO: első érintés zöld pont, második érintés téglalap, kivágott előnézet és automatikus újrafelismerés; az eredeti képen 40933 km. OCR közben a kiválasztó és újrafelismerő gombok inaktívak.
5. Eldobás, új kép és kilépés; korábbi felismerés ne írjon át új űrlapot. Live Text, normál mentés, Drive-szinkron, PWA-frissítés regresszió. Első OCR internetkapcsolattal.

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

# v3.0 STABLE – publikálás utáni ellenőrzés

1. GitHub Actions: Safety & Release Check zöld. 2. A verziószám PC-n, iPhone-on és iPaden v3.0 STABLE. 3. Kézi JSON-export és offline megnyitás rendben. 4. Automatikus szinkron oda-vissza, egymást követő műveletekkel, külön JSON-mentések mellett. 5. PDF és dátummezők ellenőrzése.

# CarExpense Tracker v3.0 STABLE – készülékes végső tesztmátrix

**Az RC1 nem bizonyítja a minden körülményre kiterjedő, atomi többeszközös szinkront.** A következő teszteket csak külön JSON-mentések után végezd.

| Terület | Eszköz / lépés | Elvárt eredmény |
|---|---|---|
| Telepítés | GitHub Actions, PC, iPhone, iPad | v3.0 STABLE; Safety & Release Check zöld; megfelelő PWA-frissülés |
| Járművek | PC, iPhone, iPad | Járműkép, archivált járművek, dátumválasztók, mentés, adatlap, bal/jobb menü |
| Megjelenés | iPhone, iPad | Sötét/világos/rendszer; normál/kompakt; négy betűméret; beállítások megtartása |
| Adatlista | iPhone, iPad | Tankolás, szerviz, kiadás, gumik, határidők és szűrők jól láthatók |
| Fogyasztás | PC, iOS | 3/5/10 gördülő átlag, kis adathalmaznál hiányjelzés, interaktív grafikon |
| Karbantartás | PC, iOS | Km + idő alapú figyelmeztetés és szűrők |
| PDF | PC, iPhone, iPad | Hosszú riport többoldalas tördelése, fotó és oszlopfejlécek, mentés sikeres |
| JSON export | PC, iPhone, iPad | Mentett fájl valóban létezik, jó adatséma és várt rekordok |
| JSON import | Elkülönített tesztprofil | Preview, kötelező mentés, jóváhagyás, próbarekord-visszaállítás |
| Offline | iPhone/iPad | Helyi adatok olvashatók, módosítás után feltöltetlen állapot jelzett |
| Automatikus szinkron | iPad, majd iPhone | Egymás után végzett módosítások oda-vissza átmennek, hibánál nincs téves zöld |
| Ütközés | Csak külön próbaadatok | Konfliktus nem eredményez csendes felülírást, helyreállítási pont megmarad |
| Google-hozzáférés | iPhone/iPad | Lejárt tokennél egyértelmű állapot és kézi újracsatlakozás |
| Tárhely | PC/iOS | Helyi állapotellenőrzés + előkészítő jelentés; pillanatképek számának figyelése |

**Kiadási döntés:** v3.0 STABLE csak akkor készül, ha ezek a készülékes próbák is megfelelőek, és nincs nyitott adatvesztést okozó hiba. Az ismert többeszközös versenyhelyzet továbbra is dokumentált korlátozás marad.

---

# v2.3.0 BÉTA – végső telepítés utáni ellenőrzés

1. GitHub Actions: Safety & Release Check zöld, verziócímke minden felületen v2.3.0 BÉTA.
2. Windows PC: JSON-export valódi fájlletöltése; mentés tartalma ellenőrizhető.
3. iPhone és iPad: JSON-export és külön helyi mentések.
4. iPad → iPhone, majd iPhone → iPad módosításátvétel, automatikus szinkron csak engedélyezett készüléken.
5. Offline szerkesztés: feltöltetlen változás helyben megmarad, státusz figyelmeztet.
6. Lejárt Google-token és konfliktus esetén nincs téves sikerjelzés.
7. GitHub Pages PWA frissítés és offline olvasás; PC-s határidő-dátumválasztó.

Automatikus, pontosan egyszerre indított feltöltéseket éles adatokkal nem ajánlott tesztelni.

---

# v2.1.3 – célzott tesztek

1. Két eszköz JSON-mentése, azonos kiinduló állapot.
2. Az egyik készüléken rövid időn belül több helyi tesztrekord mentése: az utolsó módosítás se maradjon feltöltetlen.
3. Mentés szinkronizáció közben: az aktuális szinkron vége után induljon egy új ellenőrzés, amennyiben a Google-kapcsolat érvényes.
4. Hiba vagy konfliktus esetén automatikus szüneteltetés, nincs ismétlődő feltöltés.
5. iPad/iPhone oda-vissza szinkron és státusz ellenőrzése.

# v2.0 STABLE – kiadásjelölt tesztmátrix

A teljes, eredeti TESTPLAN a dokumentum végén megmaradt. **Éles használat előtt legyen külön ellenőrzött JSON-mentés mindkét iOS-eszközön.**

| Terület | Eszköz | Elvárt eredmény |
|---|---|---|
| Verzió és PWA | PC/iPhone/iPad | v2.0 STABLE cím, fejléc, Névjegy, Súgó, verziótörténet, frissülő service worker |
| Indítás offline | iPhone/iPad | Korábban betöltött PWA indul és a helyi rekordok látszanak |
| Alapadatok | PC | Több jármű váltható, és az adott jármű tankolása, szervize, határidői, gumik és költségei látszanak |
| Dátumválasztók | PC/iPhone/iPad | Határidő, tankolás és szerviz dátummezői működnek; PC-n látszik a naptár ikon |
| Mentés | iPhone/iPad | JSON-export mentésének ellenőrzése; a fájl megvan, visszaolvasható |
| Import (csak tesztadat) | elkülönített böngészőprofil | előnézet, figyelmeztetés és megerősítés; rekordok nem tűnnek el |
| Lokális állapotellenőrzés | iPhone/iPad | hibák száma látható, rekordok nem változnak, offline is fut |
| Felhőelőzmény-ellenőrzés | iPhone/iPad | csak olvasás, új pillanatkép nem jön létre |
| Manuális szinkron | iPad → iPhone | változtatás mindkét eszközön megjelenik, adatok és gyorsítótár megmaradnak |
| Eltérő helyi módosítások | iPad és iPhone | két külön tesztrekord egymás utáni szinkronnal egyesül |
| Ütközési eset | csak elkülönített tesztadatok | eltérő azonos rekordnál nincs csendes felülírás |
| Felhőváltozás banner | iPhone/iPad | csak olvasó figyelés és kézzel indítható szinkron működik |
| Kiadás-ellenőrzés | GitHub Actions | Safety & Release Check zöld |

**Nem tesztelendő éles adatokon:** párhuzamos, pontosan egyidejű feltöltés; hibás JSON felülíró importja; webhelyadatok törlése. Az RC1 csak a készülékes ellenőrzések után válhat STABLE kiadássá.

---

# CarExpense Tracker v1.7.8 – kézi tesztterv

A tesztek az új funkciók helyett a meglévő adatbiztonsági műveleteket ellenőrzik. Nem kell minden tesztet ugyanazon a napon elvégezni.

## Előkészítés

1. Külön, ellenőrzött JSON-mentés iPhone-on és iPaden; a fájlok maradjanak a készüléken kívül is.
2. Minden szinkronizáló eszközön legalább v1.7.7; az új tesztkörhöz v1.7.8.
3. Automatikus szinkron tiltva. **Ne töröld a böngésző/PWA helyi adatait.**
4. Kizárólag könnyen felismerhető teszthatáridőkkel dolgozz.

## A – nem romolhat el a már működő folyamat

- [ ] Frissítés után fejléc, Névjegy és Verziótörténet egyaránt v1.7.8.
- [ ] A Határidők dátummezője iPaden üresen és kitöltve használható.
- [ ] Beállítások → Adatállomány ellenőrzése: nincs blokkoló hiba.
- [ ] iPhone és iPad egymás után kézi szinkronizál: sikeres.
- [ ] Két külön teszthatáridő oda-vissza megjelenik, törölt közös teszthatáridő nem tér vissza.

## B – biztonságos visszaállítás ellenőrzése (csak tudatosan)

- [ ] Friss JSON-mentés és helyi teszthatáridő megléte ellenőrizve.
- [ ] Az Adatkezelés → Szinkron előtti állapot gomb megmutatja az előző helyi állapot előnézetét, ha van ilyen pont.
- [ ] **Mégse** választással a helyi adatok változatlanok.
- [ ] A tényleges helyreállítás csak külön, saját mentésből biztonságosan megismételhető tesztkörnyezetben próbálandó; utána újra kézi szinkron szükséges.

## C – hibás hálózat és szinkron

- [ ] Kézi szinkron előtt a kapcsolat engedélyezése és a Drive elérhetősége ellenőrizve.
- [ ] Ha a hálózat megszakad: hibaüzenet és a helyi adatok megmaradása ellenőrizhető.
- [ ] Hibajelzés után **ne** indíts azonnal másik eszközről feltöltést. Először állítsd helyre a hálózatot, majd új kézi szinkronnal ellenőrizd az előzményeket.
- [ ] Elágazás vagy ütközés esetén a felhasználó döntése nélkül ne történjen felülírás.

## Biztonsági korlát

A Google Drive API szinkronfájlok létrehozása nem atomi művelet. A v1.7.8 nem oldja meg a teljesen egyidejű feltöltések szerveroldali zárolását. Az automatikus szinkron továbbra is letiltott. Az egyidejű, szándékosan provokált feltöltést ne végezd éles adatokon.

## Fejlesztői tesztek (Node.js 20+)

```
node scripts/release-check.cjs
node --test tests/*.test.cjs
```

A repo `.github/workflows/safety-check.yml` fájlja GitHub Actions-ben ugyanezeket futtatja a `main` ágra küldött commit után. Ez **nem** garantálja, hogy GitHub Pages csak sikeres teszt esetén publikál; a repo Pages/branch protection beállításaitól függ.


## v1.8.1 kézi ellenőrzés
1. Készíts friss JSON mentést iPhone-on és iPaden.
2. Token lejárata után a Beállítások → Adatkezelés → Google-csatlakozás és szinkronizálás gombra kattints.
3. Google-kapcsolat esetleges engedélyezése után ellenőrizd a kézi szinkron megerősítését.
4. Siker esetén ismét kattintva érvényes tokennel sima Szinkronizálás most szerepeljen.
5. Offline vagy Google-hiba esetén ne legyen feltöltés és ne módosuljanak a helyi rekordok.
6. Automatikus szinkron maradjon tiltva.


## v1.8.2 célzott készülékes próba
1. Készíts helyi JSON-mentést mindkét eszközön.
2. Kézi szinkron iPhone-on, majd iPaden; változatlan adatoknál nincs új feltöltés.
3. iPhone-on egy új teszthatáridő mentése, kézi szinkron, majd iPaden kézi szinkron: a rekord megmarad.
4. Érvénytelen/lejárt Google-kapcsolat esetén egygombos csatlakozás és szinkron teszt.
5. A feltöltés közbeni hálózatvesztést csak kontrollált tesztadatokkal és külön JSON-mentés után próbáljuk; ha bizonytalan, újabb POST nélkül ellenőrzi a fájlt.


## v1.8.3 ellenőrzés

1. Friss JSON export mindkét eszközön.
2. A v1.8.3 frissítése után normál kézi szinkron iPhone-on, majd iPaden; mindkettőn nincs különbség.
3. Egyik eszközön hozz létre tesztadatot, majd egymás után szinkronizálj; a másikon jelenjen meg.
4. PC-n (ha a Drive nem blokkolt), két külön lapon indított szinkronnál a második, átfedő kérés Web Locks API-t támogató böngészőben „már folyamatban” figyelmeztetést kapjon.
5. GitHub Actions: Safety & Release Check zöld.
**Ne tesztelj szándékosan egyidejű, külön eszközös feltöltést éles adatokkal.**


## v1.8.4 célzott kézi próba
1. Asztali Chrome/Edge: Határidők > Új rekord > Esedékesség mező. Jelenjen meg a natív naptár ikon, kattintással nyíljon a naptár, dátumválasztás után lehessen menteni.
2. Asztali meglévő határidő szerkesztése: a dátum legyen módosítható.
3. iPad/iPhone: üres és kitöltött határidő dátummező továbbra is egységes magasságú és a natív rendszer dátumválasztója nyíljon.
4. Ellenőrzés: minden más űrlap és kézi szinkron változatlan.


## v1.8.5 célzott tesztek
1. Friss JSON-mentés készítése mindkét készüléken.
2. Kiadásfrissítés és GitHub Safety & Release Check ellenőrzése.
3. Windows/asztali böngésző: Határidők → Új rekord → natív naptárválasztó megnyitása és dátum mentése.
4. iPhone és iPad: kézi szinkron egymás után, majd rekordegyezés.
5. Üres változásokkal ismételt kézi szinkron – ne keletkezzen felesleges új pillanatkép.
6. Hálózati bontást és versenyhelyzetet éles adatokon ne kényszeríts ki.


## v1.8.6 próbák
1. PC (Chrome/Edge) > Határidők > Új és Szerkesztés: a dátummezőben legyen natív naptár ikon és kattintásra nyíljon a dátumválasztó.
2. iPhone/iPad > Határidők: a bevált egységes magasságú mező és natív rendszer-dátumválasztó megmarad.
3. iPhone-on kézi szinkron, majd iPaden kézi szinkron: a rekordok maradjanak meg. Az új, rövid várakozás normális.
4. GitHub Safety & Release Check legyen zöld; `.github` változatlan.


## v1.8.7 BÉTA összevont teszt
- Először készíts külön JSON-mentést.
- Egyforma v1.8.7 legyen minden eszközön; kézi sync egymás után.
- Mérj 2 ismételt szinkront adatváltozás nélkül PC-n/iPad-en, majd egy új határidő felvitelekor. Az idők a Drive-panelen is megjelennek.
- A korábbi 70 mp-hez hasonlítsd a mért időket, de hálózati ingadozást is vegyél figyelembe.
- Másik készüléken hozott teszthatáridő szinkron után látszódjon; törlés is maradjon törölve.
- A v1.8.6-os PC-s dátumválasztó és iOS-megjelenítés maradjon jó.
- Futtasd a GitHub Actions Safety & Release Check-et, `.github` módosítás nem szükséges.


## v1.9.0 – Összevont teszt
1. Külön JSON export mindkét készüléken, v1.9.0 frissítés, GitHub Actions zöld.
2. iPad: módosíts egy teszthatáridőt, kézi szinkron; iPhone: utána kézi szinkron. Ellenőrizd az adatokat.
3. Egy újabb szinkron módosítás nélkül: ellenőrizd az időt és a GET/gyorsítótár értékeket.
4. Egyetlen készüléken: az üzenet ne jelenítsen meg rendszámot, rekordadatot vagy tokent.
5. Ne indíts valóban egyidejű feltöltést éles adatokkal; nincs tranzakciószintű zárolás.


## v1.9.0 BÉTA – Ellenőrzött, tartós gyorsítótár
1. Első szinkron (hideg cache): várhatóan a korábbihoz hasonló idő. 2. Második, változatlan szinkron: a GET és a média letöltésszám várhatóan jelentősen csökken. 3. iPad módosítás → iPhone szinkron: friss fájl letöltése és helyes merge. 4. Újraindítás után ellenőrizzük a gyorsítótár megmaradását. 5. Hibás/módosult/MD5 nélküli fájl nem használhatja a korábbi gyorsítótárat. Minden teszt előtt készíts külön JSON mentést.


## v1.9.0 – célzott próbák
- Két eszköz eltérő rekordokat módosít, egymás után szinkronizál: mindkét változás megmarad.
- Két felhőág ütközés nélkül: új közös, több szülős pillanatkép keletkezhet.
- Ugyanazon rekord két eltérő módosítása, illetve törlés–módosítás: felhasználói döntés kell.
- Feltöltés közben újabb harmadik ág: biztonsági leállítás; nincs végtelen feltöltési ciklus.
- Tartós cache sebessége továbbra is ellenőrzendő.
- Valódi egyidejű tesztet csak tesztadatokkal és mindkét eszközön külön JSON-mentéssel végezz.


## v1.9.1 kézi tesztek
1. iPaden és iPhone-on külön JSON-export ellenőrzése.
2. Javított verzió feltelepítése mindkét eszközre.
3. Először csak az egyik eszközön kézi szinkron, felhőágak megjelenésekor a feloldás ellenőrzése.
4. Csak siker után második eszköz szinkronja. Ellenőrizni mindkét tesztrekordot.
5. Egyidejű szinkron továbbra se induljon, és auto-sync letiltva maradjon.


## v1.9.2 – stabilizációs kézi próba
1. Külön JSON biztonsági mentés iPaden és iPhone-on, v1.9.2 telepítése mindkét eszközre.
2. Módosítás nélküli szinkron az első eszközön, teljes befejezés után a másodikon. Ellenőrizd a gyorsítótár miatti sebességet.
3. Egyik eszközön új tesztrekord, másikon eltérő tesztrekord; a két szinkron egymás után. Mindkét rekord legyen mindkét eszközön.
4. Megszakított Drive-kapcsolatot csak tesztadatokkal próbálj, ne a tényleges feltöltés pillanatában. Hiba után a szinkrongomb újra használható legyen; helyi rekord ne tűnjön el.
5. Ugyanazon tesztrekord két változata, illetve törlés–módosítás ütközés: ne történjen csendes felülírás; csak érthető felhasználói választás.
6. A GitHub Actions zöld; automatikus szinkron marad kikapcsolva.


## v1.9.3 – Kibővített kézi teszt
1. JSON-mentés iPaden és iPhone-on, új verzió ellenőrzése.
2. Google-csatlakozás, majd a Felhőelőzmény ellenőrzése (csak olvasás) gomb: a pillanatképszám, az ágak száma és a helyi alap állapota megjelenik.
3. Ellenőrizd, hogy a felhőellenőrzés NEM készít új felhőpillanatképet és nem módosítja a helyi rekordokat.
4. Diagnosztika másolása: az eredmény tartalmazza az időt és az ágak számát, de ne tartalmazzon rendszámot, autónevet, Google azonosítót vagy tokenadatot.
5. Egy normál kézi szinkron mindkét eszközön, majd ismételt gyors szinkron.
6. Két külön jármű eltérő rekordjait egymás utáni szinkronok egyesítsék. A szándékos párhuzamos feltöltést éles adatokkal ne teszteld.


## v1.9.4 célzott teszt
1. A szinkron sikeres kézi ellenőrzése után kapcsold be a külön 'Felhőellenőrzés automatikusan' opciót.
2. Válts másik alkalmazásra, majd térj vissza. Érvényes Google-token és online állapot mellett ellenőrizd a csak olvasó eredményt.
3. A vizsgálat NEM hozhat létre Drive-pillanatképet és NEM változtathatja a helyi járműrekordokat.
4. Ismételd meg öt percen belül: ne fusson újra.
5. Google-token nélkül vagy offline ne jelenjen meg OAuth ablak, és ne induljon felhőművelet.
6. Kikapcsolva ne induljon automatikus vizsgálat, a kézi szinkron változatlan maradjon.

## v1.9.5 – Eszközös teszt
1. JSON-mentés mindkét eszközön, majd frissítés. `.github` mappa változatlan.
2. Kapcsold be a csak olvasó előtéri felhőfigyelést mindkét eszközön, érvényes Google-kapcsolattal.
3. iPaden hozz létre egy tesztrekordot és kézzel szinkronizáld. iPhone-on öt perc elteltével vagy újbóli előtérbe hozáskor ellenőrizd az alkalmazás tetején az új felhőváltozás-jelzést.
4. A jelzés NEM módosíthatja az iPhone rekordjait; kézi szinkron után jelenjen meg a tesztrekord és tűnjön el a jelzés.
5. Lejárt token mellett nem nyílhat automatikusan Google engedélykérő. Offline esetben sem módosulhatnak rekordok.
6. Ellenőrizd, hogy az iPad/iPhone egymás utáni kézi szinkronja továbbra is működik.


## v1.9.6 kézi ellenőrzés
1. Mindkét eszközön készíts JSON-mentést, v1.9.6 telepítés és Actions zöld.
2. Egyik készüléken új tesztrekord + kézi szinkron. Másik készüléken a felhőellenőrzés jelzése után a banner Szinkronizálás most gombjára kattints. Ellenőrizd, hogy az Adatkezelésre visz, majd a szokásos JSON-figyelmeztetés / Google-csatlakozás után szinkronizál.
3. Sikeres szinkron után a banner eltűnik, a rekord átkerült.
4. Ellenőrizd, hogy az Adatkezelés saját Szinkronizálás most gombja tovább működik; lejárt Google-token esetén sem indul automatikus OAuth-folyamat a háttérből.
5. Ha csak figyelmeztetés / első szinkron állapot látszik, a felső gomb kizárólag az Adatkezelést nyithatja meg.


## v1.9.7 BÉTA – kézi teszt
1. JSON-mentés mindkét eszközön. GitHub Actions legyen zöld.
2. Beállítások → Adatkezelés → Felhőelőzmény ellenőrzése (csak olvasás). Látható a helyi és felhőállapot-áttekintés.
3. Helyi tesztrekord létrehozása után újabb csak olvasó ellenőrzés: pozitív módosított adatkategóriaszám, feltöltés nélkül.
4. Kézi szinkron iPad, utána iPhone; adatok megmaradnak.
5. Sikeres kézi szinkron után ismételt csak olvasó ellenőrzés: 0 helyi módosított kategória.
6. Diagnosztika másolása: nincs benne rendszám, járműadat, Drive ID vagy token.


## v1.9.8 célzott ellenőrzés

1. Készíts friss, külön megőrzött JSON-mentést mindkét eszközön.
2. GitHub Actions: Safety & Release Check zöld.
3. Adatkezelés → Helyi állapotellenőrzés (csak olvasás): helyi adatállomány szerkezete, hibák/figyelmeztetések száma és szinkronalap látható.
4. Kapcsolat nélküli módban is lehessen futtatni, és ne induljon Drive-kérés.
5. Új rekord mentése után az ellenőrzés ismét lefut; a rekord nem változik, nem tűnik el.
6. iPad majd iPhone kézi szinkron, ellenőrzés és diagnosztika a korábbi módon.
7. Éles adatokon ne kezdeményezz egyszerre feltöltést több eszközről.


## v1.9.9 kiadási próbák
1. Beállítások → Adatkezelés → v2.0 előkészítő ellenőrzés: megjelenik az összesített jelentés, személyes rekordadatok nélkül.
2. Ellenőrzőjelentés másolása: a vágólapra ugyanaz a szöveg kerül; hiba esetén a felület tájékoztat.
3. JSON biztonsági mentés továbbra is külön, kézi művelet.
4. iPhone/iPad: kézi szinkron egymás után; az automatikus szinkron nem kapcsolható be.
5. Gyári és meglévő állományban az ellenőrzés semmit nem ír át.


## v2.0 STABLE – kiadás utáni füstteszt
1. Telepítés után ellenőrizd a v2.0 STABLE feliratot, a GitHub Actions zöld eredményét és a frissített service worker működését.
2. Offline nyisd meg az alkalmazást; ellenőrizd a meglévő járműadatokat.
3. Nyisd meg és használd a Határidők natív naptárválasztóját PC-n, az iPhone/iPad megjelenést is ellenőrizd.
4. Készíts külön JSON-mentést minden használt eszközön.
5. Kézi Drive-szinkronizáció iPad -> iPhone, majd vissza, egymást követően; ellenőrizd, hogy egy tesztrekord megmarad.
6. Az automatikus feltöltés maradjon kikapcsolva.


## v2.1.1 BÉTA – KÍSÉRLETI automatikus szinkron
A v2.0 STABLE kiadástól külön tesztverzió. Alapértelmezett mód: kézi szinkron. Az Adatkezelésben eszközönként, Google-kapcsolat és előzetes sikeres kézi szinkron után, külön figyelmeztetés jóváhagyásával lehet bekapcsolni. Előtérbe kerüléskor kb. 3 mp, helyi mentés után kb. 20 mp késleltetés; csak online és érvényes token mellett. Automatikus újrabejelentkezést nem próbál. Konfliktus, több felhőág, hiba esetén felfüggesztés és kézi ellenőrzés. A Drive NEM ad atomi többkészülékes zárolást: ne engedélyezd egyszerre két készüléken éles adatokkal! Előbb készíts ellenőrizhető külön JSON-exportokat.


## v2.1.1 – Szinkronizáció eredményének megjelenítése
1. iPaden módosíts egy határidőt; az automatikus szinkron után a felső állapotban legalább 1 feltöltött rekordot kell látnod.
2. iPhone-on előtérbe lépve a szinkron után legalább 1 letöltött rekord jelenjen meg.
3. Módosítás nélküli új szinkron: 0 / 0.
4. Helyi rekord törlésének átvételét és külön rekordok módosítását is ellenőrizd.
5. Navigálj másik menüpontra, majd indítsd újra a PWA-t: a legutóbbi sikeres szinkronjelzés maradjon látható.
6. Google-token lejárta vagy hiba esetén nem szabad hamis új sikert kijelezni.


## v2.1.2 célzott teszt
1. Offline mentés automatikus móddal: jelenjen meg a feltöltésre váró változás; a helyi rekord maradjon meg.
2. Lejárt Google-hozzáférés: látható újracsatlakozási figyelmeztetés, automatikus OAuth-ablak nélkül.
3. Sikertelen automatikus szinkron: a hiba maradjon látható; az előző siker ne tűnjön az aktuális művelet eredményének.
4. Sikeres kézi feloldás után: hiba törlődik; a sikeres rekord-darabszámok megmaradnak.
5. iPad/iPhone közötti szokásos kétirányú teszt.


## v2.1 RC1 – készülékes tesztmátrix
1. Külön JSON-mentés iPhone-ról és iPadről, ellenőrzött exportfájlokkal.
2. Verziócímke v2.1 RC1; GitHub Actions teljesen zöld.
3. Kétirányú automatikus szinkron külön, egymás utáni tesztmódosításokkal.
4. Gyorsan egymás után létrehozott módosítások mind megjelennek a másik eszközön.
5. Offline szerkesztés, hálózat visszakapcsolása, státuszüzenetek.
6. Lejárt Google-token: nincs felugró bejelentkezés, kézi újracsatlakozás után szinkron.
7. Ütközés: automatikus próba megáll, helyi adatok megmaradnak.
8. PWA offline újranyitás, PC dátummező, JSON export/import ellenőrzése.


## v2.1 RC2 – PC-s export visszatesztelés
1. PC Chrome/Edge: Beállítások → Adatkezelés → JSON biztonsági mentés; a Letöltések közt jelenjen meg a `CarExpense_backup_...json`.
2. Nyisd meg és ellenőrizd, hogy JSON, és tartalmazza az elvárt rekordokat.
3. Ne jelenjen meg a „nem történt visszaállítás” hibaüzenet.
4. iPhone/iPad: JSON-export továbbra is működik.
5. A JSON import/visszaállításnál a kötelező biztonsági mentés és megerősítés megmarad. Ne importálj éles adatok fölé tesztelés céljából.


## v2.3.0 BÉTA – Gördülő átlag és megjelenés
Teszt: 3/5/10 váltás, diagram és adatpontszám ellenőrzése; újratöltés után preferencia megőrzése; két külön eszköz eltérő témája; Windows és iOS sötét mód; offline megnyitás; PC-s határidő dátumválasztó; export/import és automatikus szinkron regresszió; régi 2.1 JSON kompatibilitása.


## v2.3.0 célzott teszt
1. Áttekintés: közelgő/lejárt szervizek összesítése és Szervizfigyelő megnyitása.
2. Szervizfigyelő: Lejárt/Hamarosan/Rendben/Nincs alapadat szűrés. Két autó között váltva csak az adott autó szabályai érvényesek.
3. MasterData és járműintervallum szabályt ellenőrizni, változatlanok.
4. Gördülő átlag 10 szakaszhoz kevesebb adatnál figyelmeztet.
5. Sötét mód, iPhone/iPad és kétirányú automatikus szinkron regresszió.


## v2.4.0 célzott tesztek
- PC: Áttekintés grafikonpontok fölé mutatva jelenjen meg dátum, adatsor és pontos érték; sötét módban is.
- iOS: adatpontot megérintve értékbuborék jelenik meg; más területre érintve eltűnik.
- Tankolás/Szerviz/Egyéb költség: dátumszűrés; szerviznél kategóriaszűrés; keresés és szűrők törlése.
- Járművek: archiváláskor a rekordok megmaradnak, archiváltakat külön láthatóvá téve vissza lehessen aktiválni.
- Készülékek: automatikus Drive-szinkron és JSON-mentés regresszió.


## v2.5.0 regressziós tesztterv
1. Több autó esetén összehasonlító táblázat az Áttekintésen; aktív és archivált autó megjelenik.
2. Saját költségnek nem jelölt és gyári alapérték szervizek nem számítanak bele.
3. Az évválasztó a táblázatot és a trendet is szűri.
4. Hiányzó óraállásnál a Ft/km mező kötőjel és figyelmeztetés.
5. Legalább 12 naptári hónapnál jelenik meg a gördülő költséggörbe.
6. Sötét mód, mobil grafikonok, automatikus szinkron és JSON-export változatlan.


## v2.6.0 BÉTA – Gumiprofilmérés és DOT
A meglévő DOT mező értelmezése és egy garnitúra rekordjához opcionálisan csatolt, dátumozott négy pozíciós profilmélység-előzmény. Régi rekordokhoz nem kell alapérték, sémaverzió nem változik. Az azonos garnitúrát különböző eszközökön egyidejűleg módosítva a meglévő rekordütközés-védelem lép életbe. A mérések nem helyettesítik a gumik szakszerű állapotfelmérését.


## v2.8.0 BÉTA – PDF autóelőélet célzott tesztek
1. Nyisd meg a PDF autóelőélet menüpontot, váltogasd az autókat. Ellenőrizd a saját rekordok szerinti listát.
2. Alapbeállításként csak a szerviz- és gumielőzmények jelenjenek meg; rendszám/VIN és költségek legyenek rejtve.
3. Kapcsold be a tankolásokat és a költségeket; az előnézet frissüljön, a rekordok ne módosuljanak.
4. Windows Firefox/Chrome: PDF mentése / nyomtatás → Mentés PDF-ként. Ellenőrizd az ékezeteket, oldaltörést és hosszú táblákat.
5. iPhone/iPad: natív nyomtatás → megosztás / PDF mentés; nem minden mobilos rendszer ugyanazt a menüt mutatja.
6. Offline: az előnézet és nyomtatás továbbra is működjön; export után JSON-mentés és kétirányú szinkron változatlan.


## v2.8.0 – Mobil PDF és járműfotó
A jármű adatlapon és a riportban egy JPEG formátumra alakított, legfeljebb 95 KB méretű kép menthető. A kép a járműrekord része: a JSON exportba, Drive-szinkronba és annak pillanatkép-előzményeibe is bekerül. A nagyobb tartalmi méret miatt szinkron lassulás lehetséges. Másik eszközön csak frissített v2.8 klienssel szerkeszd.
A PDF offline, böngészőoldali Canvas→JPEG→PDF eljárással készül; iOS-en a megosztási felületből válaszd a Mentés a Fájlokba lehetőséget, Windows alatt a letöltés működik. A PDF nyomtatható és többoldalas; a szöveg képként kerül a PDF-be (nem kijelölhető).
Teszt: (1) régi JSON import változatlan, (2) JPEG/PNG kép csere és törlés, (3) képfeltöltés utáni szinkron iPhone/iPad között, (4) többoldalas PDF mentés PC/iPhone/iPad, (5) hosszú gumi-nevek tördelése, (6) azonos rekordú képütközés biztonságos megállítása.


## v2.9.0 BÉTA – PDF és UI finomítások
Teszt: exportáld ugyanazt a többoldalas KIA-riportot. Az 1. oldalon ne maradjon magában a Tankolások cím, a Gumiciklusok szakasz ne folytatódjon néhány sorral egy szinte üres 3. oldalon. Ellenőrizd a teljes rekordmennyiséget, az ismétlődő táblázatfejléceket, a PDF iOS megosztást, PC letöltést, világos/sötét módot és a felületi fókuszt.


## v2.10.0 tesztterv
- iPhone: bal és jobb hamburgergomb/oldalsó menü együtt vált; megnyit, bezár, menüpont kiválasztás.
- Beállítások → Megjelenés: színséma, menü oldal, sűrűség; újranyitás után mentett érték.
- iPhone: járműadatlap minden dátummezője a kártyában marad.
- iPad és PC: korábbi navigáció, date picker működik.
- Automatikus szinkron, PDF-export, JSON-export regresszió.


## v2.10.1 BÉTA – Mobil hotfix
Készíts JSON-mentést. iPhone/iPad: jármű minden dátummezője maradjon a kereten belül, a rendszer dátumválasztója nyíljon és mentéskor maradjon meg a választott dátum. A bal oldali beállításnál bal szélről jobbra húzás nyisson, jobbra-balra zárjon. A jobb oldalinál fordítottan. Függőleges görgetés, táblázatok vízszintes mozgatása ne nyissa a menüt. Menügomb, Esc, overlay továbbra is működik. PC-n a dátumválasztó és menü változatlan. Auto sync és PDF gyors próba.


## v2.10.2 BÉTA – Megjelenítés finomítása
- Normál / Kompakt: látványosan eltérő táblázatsorok, kártyák, margók és térközök.
- Betűméret: Kicsi / Normál / Nagy / Extra nagy (készülékenként tárolt).
- A szinkron, az adatmodell és a PDF-export változatlan.

Ellenőrzés: telefonon legalább 5 tankolási rekord mellett Normál vs Kompakt összehasonlítás; külön-külön 4 betűméret; nagy betűméretnél vízszintes táblázatgörgetés; érintési célpontok; sötét és világos téma; navigáció és iOS dátumválasztó; újraindítás után megmaradó helyi beállítás; szinkron és JSON-export.

## v3.2.2 BÉTA
- iPhone/iPad/PC: külön kamera és galéria, mindkét fotótípus; első OCR internetkapcsolattal.
- Shell blokk: nyers szöveg, dátum, liter, egységár, végösszeg, üzemanyag ellenőrzése.
- ODO közeli kép, TRIP kizárása, több szám esetén kézi ellenőrzés.
- Eldobás és kilépés felismerés közben; késői eredmény nem írhat az űrlapba.
- Offline OCR még nem garantált; kézi bevitel és Live Text maradjon működőképes.
- Normál mentés és Drive-szinkron regresszió.

## v3.2.3 BÉTA – regresszió
1. JSON-mentés, feltöltés, GitHub Actions és v3.2.3 verziószám ellenőrzése.
2. A korábbi Shell-fotó: dátum 2026-11-28, 43 L, 573 Ft/L, 24639 Ft, 95; nyers szöveg és átvett mezők ellenőrzése. A kupon lejárata nem vásárlási dátum.
3. Az eredeti Kia-fotó: 40933 km; 526 km (hatótáv), 219.7 km (TRIP), 6.7 L/100 km nem ODO.
4. Más kompozíciójú ODO-kép: a két sarok kijelölése és újrafelismerés; hibás vagy több számot tartalmazó kép esetén kézi ellenőrzés, ne legyen találgatás.
5. Kép eldobása, másik fotó, űrlap elhagyása; a kijelölés és a képadatok ne maradjanak meg; késői OCR ne írjon át más űrlapot.
6. Külön kamera/galéria és Live Text, normál tankolásmentés, Drive-szinkron, PWA-frissítés regresszió. Első OCR internetkapcsolattal.
