---
title: Wyprawa przez Krainę Zer i Jedynek
banner: /works/cover-quest.svg
tags: [React Three Fiber, Hunyuan3D-2.1, 4K PBR, Cloudflare Pages, KV]
---

Dawno, dawno temu — a dokładnie pewnego wieczoru, gdy narodził się pomysł na urodzinowy dar dla **Sary (Księżniczki Ixy)** — stanęliśmy przed **fioletowym lustrem-portalem** rodem z *Equestria Girls* i ruszyliśmy w głąb **Krainy płynącej zerami i jedynkami**.

Cel głównego szlaku był śmiały i piękny: sprawić, by płaski portret po jednej stronie kryształowego szkła przeszedł na drugą stronę jako żywa, trójwymiarowa Księżniczka w królewskiej aksamitnej sukni — otoczona lawendową poświatą, miękkim lotem kamery i opowieścią, w której każdy detal niesie magię przyjaźni i harmonii.

Jak to jednak w prawdziwych baśniach o dwóch światach bywa, prosta droga szybko zamieniła się w pełnokrwistą epopeję pełną **zadań pobocznych, ślepych zaułków, zawalonych przełęczy, zbuntowanych zaklęć i alchemicznych eksperymentów**, bez których finał nigdy nie zabłysnąłby tak jasno.

> **Jak czytać tę kronikę?** Jeśli nie mówisz językiem maszyn, czytaj ją jak baśń o zamkach, czarodziejach i próbach cierpliwości. Jeśli żyjesz z kodu i chmury — w każdej karczmie, klątwie i kamieniu milowym rozpoznasz prawdziwy stack, realne błędy i inżynierskie zwroty akcji. Oba światy są w stu procentach prawdziwe.

---

## Rozdział I · Narada w Karczmie pod Prywatnym Skarbcem (`GitHub` & `Vite`)

Wyprawę rozpoczęliśmy w **Twierdzy GitHub**, zamykając prywatny skarbiec `sara-3d` na siedem spustów i spisując w księdze praw `AGENTS.md` przysięgę wędrowców: żadna prywatna fotografia źródłowa nie ma prawa opuścić ukrytej skrzyni `assets-src/`, a przed każdą ważną rozstajną drogą rada rozważa zyski, straty i odwracalność wyboru.

U stóp twierdzy zastukaliśmy do wrót **Kuźni `Vite`**, gdzie mistrzowie **`React`**, **`TypeScript`** oraz **`Three.js` (`React Three Fiber`)** pomogli nam rozebrać starą scenę odziedziczoną po poprzednim wędrowcu (`dayinji/sen-3d-resume`). Wynieśliśmy z sali dawne pamiątki, przelaliśmy nad scenę głęboki lawendowy zmierzch, rozpaliliśmy ciepłe światła galerii i sprowadziliśmy baśniowe kroje pisma (`Mansalva` i `Cormorant Upright`) z delikatną, świetlistą aurą.

---

## Rozdział II · Portret u Ilustratora Snów i Zgubne Rękawiczki

Zanim można było tchnąć życie w trójwymiarowy posąg, potrzebowaliśmy **Gwiazdy Północnej** — jednego, czystego portretu Księżniczki w długiej, aksamitnej sukni o głębokim królewskim fiolecie, obszytej srebrną kwiatową koronką, ze złotymi falami włosów.

Tu czekało pierwsze **zadanie poboczne** i pierwszy figiel losu: w jednej z wczesnych prób psotny chochlik namalował Księżniczce długie rękawiczki balowe, które wyglądały sztucznie i psuły lekkość dłoni. Trzeba było cofnąć zaklęcie, wyczyścić ramiona do naturalnego, ciepłego wdzięku i dopiero wtedy ruszyć dalej z portretem, który przeszedł próbę rady.

---

## Rozdział III · Góry Chmury (`Google Colab`), Czarodziej `Hunyuan3D-2.1` i Zawalona Przełęcz `HTTP 503`

Z portretem w sakwie wspięliśmy się wysoko w **Góry Chmury `Google Colab`**, gdzie za mgłą kart graficznych mieszka rzeźbiarz **`Hunyuan3D-2.1`** — czarodziej potrafiący z jednego obrazu wyczarować bryłę i pomalować ją z wielu stron zaklęciem **`PBR`**.

Góry szybko pokazały pazury:
- **Zawalona Przełęcz `HTTP 503` i Zerwany Most:** raz po raz na górski trakt spadały wielkie głazy i zrywały wiszący most prowadzący do komnaty najpotężniejszych kryształów mocy — **`NVIDIA A100`** i **`L4`**. Próbowaliśmy wracać co kilkanaście minut, ustawialiśmy magiczne klepsydry (`schedule` / `cron`), pilnowaliśmy sakiewki z jednostkami mocy (`Compute Units`) i zawsze gasiliśmy ognisko natychmiast po pracy, żeby ani jedna iskra mocy nie poszła na marne.
- **Gołąb do Zamku `Modal`:** w ramach równoległego zadania pobocznego wysłaliśmy gołębia pocztowego aż do odległego **Zamku `Modal`**, gdzie za siedmioma murami **`CUDA 12.4`** drzemie legendarny czteromiliardowy tytan **`TRELLIS.2-4B`**. Próbowaliśmy też wybudzić go na miejscu w Górach Chmury — lecz tamtejsze kowadło **`CUDA 13.0`** odmówiło wykucia ostrza `CuMesh`, a z Zamku `Modal` odpowiedź strażników wciąż leci przez chmury.

---

## Rozdział IV · Ślepe Zaułki Alchemika `Trimesh` i Tajna Skrzynia Kamieni Milowych

Nie zamierzaliśmy jednak siedzieć bezczynnie pod zawalonym mostem. Zeszliśmy do pracowni **Alchemika `Trimesh` i `Python`**, gdzie zaczęła się najbardziej szalona część przygody — **próby zszycia idealnego posągu z trzech różnych krain**:
- majestatycznej sukni i ramion z komnaty **`A100`**,
- bujnych, długich fal włosów z kuźni **`T4`**,
- oraz ultraostrej, uśmiechniętej twarzy z osobnego portretowego popiersia.

Tu wpadliśmy w serię pouczających **ślepych zaułków**:
1. Gdy próbowaliśmy usuwać fioletowe prześwity we włosach przez wycinanie pojedynczych trójkątów RGB — zniknęły przednie kosmyki przy twarzy.
2. Gdy cięliśmy włosy z tyłu płaszczyzną `z`, robiły się schodki przy łokciach i prześwity na karku.
3. Gdy wklejaliśmy samo popiersie w ciało, z przodu wyglądało bajecznie — ale wystarczyło przekręcić kamerę pod kątem 3/4, by światło zdradziło mikroskopijny szew na policzku albo szyi.

Najlepszą z tych wczesnych prób zamknęliśmy na pamiątkę w nienaruszalnej, zapieczętowanej skarbnicą sum kontrolnych **`SHA256`** skrzyni **Kamień Milowy v6** — i podjęliśmy kluczową decyzję: **koniec ze zszywaniem! Księżniczka musi powstać jako jeden, niepodzielny, bezszwowy monolit.**

---

## Rozdział V · Przełom na Ścieżce `NVIDIA L4` i Magia Projekcji `4K`

I wreszcie, gdy w dalekich krainach za oceanem zapadł sen, na moment otworzyła się boczna ścieżka przez halę **`NVIDIA L4`**. W jednym, czystym przejściu rzeźbiarz `Hunyuan3D-2.1` wykuł jednolity, **180-tysięczny monolit** pomalowany z **ośmiu widoków `768×768` PBR** i wypieczony na gigantycznym płótnie **`4096×4096`**!

Ciało, aksamitna suknia, srebrna koronka, dłonie, szyja i włosy przeskoczyły od razu na ponad **90% ideału** — zero szwów, zero dziur. Został ostatni boss: twarz, bo przy malowaniu całej wysokiej sylwetki w jednym kadrze oczy wyszły zbyt szeroko i straciły ciepło naszego wzorca.

Wtedy użyliśmy techniki prosto z prawdziwych studiów animacji 3D (**Studio Face Upgrade 4K**):
- na nieprzerwanej siatce 180 tysięcy ścian delikatnie, gładką krzywą Gaussa zbliżyliśmy oczodoły i wysmukliliśmy nasadę nosa (**zero cięć, zero szwów**),
- zmierzyliśmy co do ułamka milimetra położenie tęczówek, nosa i ust, a następnie rzutowaliśmy naszą wzorcową twarz wprost na mapę **`4096×4096`** z automatycznym dopasowaniem odcienia skóry.

Pierwsza próba zostawiła leciutki „cień” starych brwi i zewnętrznego kącika oka — dopiero poszerzenie elipsy maski zatarło ostatni ślad i twarz rozbłysła dokładnie tak, jak w Gwiazdzie Północnej. Ten triumf zamknęliśmy jako **Kamień Milowy v7**.

Ale na tym apetyt wędrowców się nie skończył! W kolejnym podejściu:
- pokonaliśmy złośliwe kowadło `CUDA 13.0` w Górach Chmury, stawiając obok niego izolowaną kuźnię **`CUDA 12.4.1` (`micromamba`)**, gdzie wszystkie ostrza **`TRELLIS.2-4B`** (`CuMesh`, `o-voxel`, `nvdiffrast`, `flash-attn`) wykuły się bez jednej rysy — zanim odkryliśmy, że w **Bibliotece `Hugging Face`** dwie księgi pomocnicze (`Meta DINOv3` i `BRIA RMBG-2.0`) strzeżone są pieczęcią zgody licencyjnej;
- nie czekając bezczynnie na pieczęć Meta, wycisnęliśmy z otwartego **`Hunyuan3D-2.1`** absolutne maksimum w trybie **Ultra**: `75` kroków kształtu, **9 widoków `768×768` PBR** (30 kroków malowania) i gęstą siatkę **`220 000` ścian** z projekcją twarzy `4K`, zmniejszając artefakty z tyłu włosów aż 3,5-krotnie — to nasz obecny mistrz, **Kamień Milowy v8**!
- gdy w końcu z Biblioteki `Hugging Face` przyszła wiadomość, że strażnicy Meta odrzucili prośbę o pieczęć `DINOv3`, rzuciliśmy jeszcze na arenę całkowicie otwartego rywala Microsoftu — **`TRELLIS-image-large`** (na otwartym `DINOv2`). W pierwszym momencie pojawił się na scenie jako... **smoliście czarny cień** (bo wyszedł z kuźni z lustrzanym `metallicFactor=1.0` bez mapy chropowatości!). Po szybkim odczarowaniu materiału stanął do uczciwego pojedynku 1:1 — i nasz **Kamień Milowy v8 (`Hunyuan3D-2.1 Ultra 220k`)** wygrał ten pojedynek przez nokaut w pierwszej rundzie!

---

## Rozdział VI · Klątwa Wiedźmy z Doliny Cieni (`EffectComposer`) i Lot Świetlika (`CatmullRomCurve3`)

Gdy posąg stanął już w sali balowej, na ekran rzuciła się podstępna klątwa: przy przewijaniu cały świat zaczynał nerwowo migotać!

Śledztwo doprowadziło nas do **Wiedźmy z Doliny Postprocessingu (`@react-three/postprocessing`)**, której wywar głębi ostrości (`DepthOfField`) kłócił się z prawami **`WebGL2`** i zasypywał księgę zdarzeń setkami ostrzeżeń **`glBlitFramebuffer`** na sekundę. Zamiast łatać kocioł, wylaliśmy cały postprocessing i wezwaliśmy czyste, natywne wygładzanie **`WebGL2 MSAA`**. Migotanie zniknęło w ułamku sekundy, konsola ucichła do zera, a aplikacja zrzuciła ponad **`160 KB`** zbędnego ciężaru.

Zaraz potem odwiedziliśmy **Architekta Jednego Łuku**, który zastąpił starą, zygzakowatą kamerę jedną jedwabistą krzywą **`THREE.CatmullRomCurve3`** — dzięki czemu spojrzenie płynie wokół Księżniczki jak spokojny świetlik, bez szarpnięć i nerwowych zwrotów.

---

## Rozdział VII · Most Ślepego Sędziego, Licznik `Wędrowców` i Przystań `Cloudflare Pages`

Zanim kryształowe wrota mogły otworzyć się na świat, przeszliśmy ostatnie trzy próby:
- **Strażnik Pieczęci (`security-engineering`)** i **Ślepy Sędzia** przetrzepali każdy plik i całą historię skarbca — usunęliśmy stare pamiątki po szablonie, dopilnowaliśmy czystego rozdzielenia licencji **`MIT`** (kod) od praw autorskich do treści osobistych (**`NOTICE`**) oraz spłaszczyliśmy historię Gita do krystalicznie czystego startu.
- **Mistrz Nazw (`Michelangelo`)** pomógł ochrzcić samą kronikę oraz nasz baśniowy licznik odwiedzin — **`✦ Wędrowcy` (`Travelers`)** — osadzony na osobnym magazynie **`Cloudflare KV`** (`functions/api/visits.ts`). Licznik nie zapisuje żadnych adresów IP (używa wyłącznie jednorazowego, 24-godzinnego skrótu `SHA-256`), nie daje się nabijać przez F5 i odróżnia urządzenia nawet za wspólnym NAT-em.
- Test **`tsc` + `eslint` + `vite build`** zamknął się wynikiem `0` błędów i `0` ostrzeżeń, a **`Cloudflare Pages`** otworzyło czysty port pod adresem **`sara-3d.pages.dev`**.

Tak właśnie, przez lustro-portal, zawalone przełęcze, ślepe zaułki i nocne błyski inspiracji, powstał świat **Księżniczki Ixy** — gotowy na kolejne rozdziały, które dopisze już sama Sara. ✨

---

*Idea · Design · Struggling · Decisions · Implementation — inspired & powered by **„Tator” a.k.a. in4mat**.*
