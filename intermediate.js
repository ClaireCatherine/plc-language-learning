/* Intermediate pack. Rows: english|Polish|Hungarian|Lithuanian */
(() => {
const V = window.PLC_VOCABULARY;
if (!V) return;
const packs = {
"Work & society": `
environment|środowisko|környezet|aplinka
pollution|zanieczyszczenie|szennyezés|tarša
experience|doświadczenie|tapasztalat|patirtis
opinion|opinia|vélemény|nuomonė
decision|decyzja|döntés|sprendimas
opportunity|okazja|lehetőség|galimybė
relationship|związek|kapcsolat|santykiai
education|edukacja|oktatás|švietimas
knowledge|wiedza|tudás|žinios
skill|umiejętność|készség|įgūdis
habit|nawyk|szokás|įprotis
behaviour|zachowanie|viselkedés|elgesys
development|rozwój|fejlődés|vystymasis
economy|gospodarka|gazdaság|ekonomika
election|wybory|választás|rinkimai
citizen|obywatel|állampolgár|pilietis
community|społeczność|közösség|bendruomenė
insurance|ubezpieczenie|biztosítás|draudimas
tax|podatek|adó|mokestis
loan|pożyczka|kölcsön|paskola
advantage|zaleta|előny|privalumas
disadvantage|wada|hátrány|trūkumas
solution|rozwiązanie|megoldás|išeitis
success|sukces|siker|pasisekimas
failure|porażka|kudarc|nesėkmė
job interview|rozmowa kwalifikacyjna|állásinterjú|darbo pokalbis`,
"Intermediate verbs": `
to agree|zgadzać się|egyetérteni|sutikti
to refuse|odmawiać|visszautasítani|atsisakyti
to suggest|proponować|javasolni|siūlyti
to complain|narzekać|panaszkodni|skųstis
to improve|poprawiać|javítani|gerinti
to notice|zauważać|észrevenni|pastebėti
to remind|przypominać|emlékeztetni|priminti
to compare|porównywać|összehasonlítani|lyginti
to borrow|pożyczać|kölcsönkérni|skolintis
to reduce|zmniejszać|csökkenteni|mažinti
to increase|zwiększać|növelni|didinti
to protect|chronić|megvédeni|saugoti
to recommend|polecać|ajánlani|rekomenduoti
to apologise|przepraszać|bocsánatot kérni|atsiprašyti
to worry|martwić się|aggódni|nerimauti
to celebrate|świętować|ünnepelni|švęsti`,
"Describing & linking": `
reliable|niezawodny|megbízható|patikimas
responsible|odpowiedzialny|felelős|atsakingas
available|dostępny|elérhető|prieinamas
useful|przydatny|hasznos|naudingas
proud|dumny|büszke|išdidus
disappointed|rozczarowany|csalódott|nusivylęs
grateful|wdzięczny|hálás|dėkingas
however|jednak|azonban|tačiau
although|chociaż|bár|nors
therefore|dlatego|ezért|todėl
instead|zamiast tego|helyette|vietoj to
at least|przynajmniej|legalább|bent jau
suddenly|nagle|hirtelen|staiga
recently|ostatnio|nemrég|neseniai
actually|właściwie|valójában|iš tikrųjų
especially|szczególnie|különösen|ypač
probably|prawdopodobnie|valószínűleg|tikriausiai`,
"Intermediate sentences": `
If it rains tomorrow, we will stay at home.|Jeśli jutro będzie padać, zostaniemy w domu.|Ha holnap esni fog, otthon maradunk.|Jei rytoj lis, liksime namie.
I would travel more if I had more time. (man speaking)|Podróżowałbym więcej, gdybym miał więcej czasu.|Többet utaznék, ha több időm lenne.|Daugiau keliaučiau, jei turėčiau daugiau laiko.
She said that she was very tired.|Powiedziała, że jest bardzo zmęczona.|Azt mondta, hogy nagyon fáradt.|Ji sakė, kad yra labai pavargusi.
I have been learning this language for two years.|Uczę się tego języka od dwóch lat.|Két éve tanulom ezt a nyelvet.|Šios kalbos mokausi jau dvejus metus.
Although he is busy, he always helps me.|Chociaż jest zajęty, zawsze mi pomaga.|Bár elfoglalt, mindig segít nekem.|Nors jis užsiėmęs, visada man padeda.
We have to protect the environment.|Musimy chronić środowisko.|Meg kell védenünk a környezetet.|Turime saugoti aplinką.
The more I practise, the better I speak.|Im więcej ćwiczę, tym lepiej mówię.|Minél többet gyakorolok, annál jobban beszélek.|Kuo daugiau praktikuojuosi, tuo geriau kalbu.
When I was a child, I lived in a village. (woman speaking)|Kiedy byłam dzieckiem, mieszkałam na wsi.|Amikor gyerek voltam, faluban laktam.|Kai buvau vaikas, gyvenau kaime.
In my opinion, this is a good solution.|Moim zdaniem to dobre rozwiązanie.|Szerintem ez jó megoldás.|Mano nuomone, tai gera išeitis.
He asked me where the station was.|Zapytał mnie, gdzie jest dworzec.|Megkérdezte tőlem, hol van az állomás.|Jis manęs paklausė, kur yra stotis.
You should see a doctor. (to a man)|Powinieneś pójść do lekarza.|Orvoshoz kellene menned.|Tau reikėtų nueiti pas gydytoją.
I have already finished my homework. (man speaking)|Już skończyłem zadanie domowe.|Már befejeztem a házi feladatomat.|Jau baigiau namų darbus.
The shop closes at eight in the evening.|Sklep zamyka się o ósmej wieczorem.|A bolt este nyolckor zár.|Parduotuvė užsidaro aštuntą valandą vakaro.
I would like to make an appointment. (man speaking)|Chciałbym umówić się na wizytę.|Szeretnék időpontot kérni.|Norėčiau užsiregistruoti vizitui.
It depends on the weather.|To zależy od pogody.|Az időjárástól függ.|Tai priklauso nuo oro.
We moved here a year ago.|Przeprowadziliśmy się tutaj rok temu.|Egy éve költöztünk ide.|Mes čia atsikraustėme prieš metus.
I am not sure whether he will come. (man speaking)|Nie jestem pewien, czy on przyjdzie.|Nem vagyok biztos benne, hogy eljön.|Nesu tikras, ar jis ateis.
Can you recommend a good restaurant?|Czy możesz polecić dobrą restaurację?|Tudsz ajánlani egy jó éttermet?|Ar gali rekomenduoti gerą restoraną?`
};
const known = new Set(V.map(row => row[1].toLowerCase()));
for (const [category, block] of Object.entries(packs))
  for (const line of block.trim().split("\n")) {
    const row = line.split("|");
    if (!known.has(row[0].toLowerCase())) V.push([category, ...row]);
  }
})();
