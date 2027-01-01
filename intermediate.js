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
"Evidence & arguments": `
evidence|dowód|bizonyíték|įrodymas
source|źródło|forrás|šaltinis
research|badania|kutatás|tyrimas
argument|argument|érv|argumentas
conclusion|wniosek|következtetés|išvada
reason|powód|ok|priežastis
result|wynik|eredmény|rezultatas
effect|skutek|hatás|poveikis
challenge|wyzwanie|kihívás|iššūkis
responsibility|odpowiedzialność|felelősség|atsakomybė
to consider|rozważać|mérlegelni|svarstyti
to require|wymagać|megkövetelni|reikalauti
to achieve|osiągnąć|elérni|pasiekti
to support|wspierać|támogatni|remti
to explain|wyjaśniać|magyarázni|paaiškinti
to suggest|proponować|javasolni|siūlyti`,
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

/* Intermediate grammar: lessons, practice drills and conditional verb tables */
(() => {
const G = window.PLC_GRAMMAR;
if (!G) return;
const P = s => s.split(";").map(x => x.split("|"));
const people = ["I","you · singular","he / she","we","you · plural","they"];
function lesson(lang, topic, icon, title, intro, examples, exercises) {
  const list = P(exercises);
  G[lang].lessons.push({title, icon, color:"#efe8ff", subtitle:"Intermediate · " + topic, intro, examples:P(examples), exercises:list});
  list.forEach(([prompt, answer]) => G[lang].drills.push([topic, prompt, answer]));
}
function table(lang, infinitive, meaning, forms) {
  G[lang].verbs.push({infinitive, meaning, rows:forms.split(",").map((form, i) => [people[i], form])});
}

lesson("pl","Conditional","💭","Would and if",
"Add -by and a person ending to the past form: czytałbym (I would read, man), czytałabym (woman). For 'if', use gdyby, which takes the ending itself: gdybym, gdybyś.",
"czytałbym|I would read · man;czytałabym|I would read · woman;Gdybym miał czas, czytałbym.|If I had time, I would read · man",
"I would read (man).|czytałbym;I would read (woman).|czytałabym;She would read.|czytałaby;If I had time (man).|gdybym miał czas");
lesson("pl","Aspect","✅","Doing or done?",
"Most verbs come in pairs. The imperfective (pisać) is ongoing or repeated; the perfective (napisać) is a completed result. A perfective present form points to the future: napiszę means 'I will write'.",
"Pisałem list.|I was writing a letter · man;Napisałem list.|I wrote the whole letter · man;Napiszę list.|I will write the letter",
"I will write it (perfective).|napiszę;I wrote and finished it (man).|napisałem;I will be writing.|będę pisać;I will do it (perfective).|zrobię");
lesson("pl","Numbers and plurals","🔢","Counting things",
"For things and animals, 2 to 4 take the nominative plural (dwa koty), while 5 and above take the genitive plural (pięć kotów). Words for men follow other patterns.",
"jeden kot|one cat;dwa koty|two cats;pięć kotów|five cats",
"two cats|dwa koty;five cats|pięć kotów;three books|trzy książki;five books|pięć książek");
table("pl","czytać","to read · conditional","czytałbym / czytałabym,czytałbyś / czytałabyś,czytałby / czytałaby / czytałoby,czytalibyśmy / czytałybyśmy,czytalibyście / czytałybyście,czytaliby / czytałyby");

lesson("hu","Conditional","💭","Would and if",
"The conditional is marked with n: olvasnék (I would read), olvasnál (you would read). In 'if' sentences, use ha with the conditional in both halves.",
"olvasnék|I would read;Ha lenne időm, olvasnék.|If I had time, I would read;szeretnék|I would like",
"I would read.|olvasnék;You would read (singular).|olvasnál;He or she would read.|olvasna;If I had time, I would read.|ha lenne időm, olvasnék");
lesson("hu","Imperative","📣","Requests and commands",
"The imperative is marked with j, which blends with some consonants: olvas becomes olvass. The same forms follow wishes: Azt akarom, hogy olvass (I want you to read).",
"Olvass!|Read!;Ülj le!|Sit down!;Gyere!|Come!;Segíts!|Help!",
"Read! (to a friend)|olvass;Sit down! (to a friend)|ülj le;Come! (to a friend)|gyere;Help! (to a friend)|segíts");
lesson("hu","Possessive endings","🏠","My, your, our",
"Possession is an ending on the noun. With ház: házam, házad, háza, házunk, házatok, házuk. The linking vowel changes from word to word.",
"házam|my house;házad|your house;háza|his or her house",
"my house|házam;your house (singular)|házad;our house|házunk;their house|házuk");
table("hu","olvasni","to read · conditional, indefinite object","olvasnék,olvasnál,olvasna,olvasnánk,olvasnátok,olvasnának");

lesson("lt","Conditional","💭","Would and if",
"Drop -ti from the infinitive and add -čiau, -tum, -tų, -tume, -tumėte, -tų. Use jei or jeigu for 'if', with the conditional in both halves for imagined situations.",
"kalbėčiau|I would speak;norėčiau|I would like;Jei turėčiau laiko, skaityčiau.|If I had time, I would read",
"I would speak.|kalbėčiau;You would speak (singular).|kalbėtum;He or she would speak.|kalbėtų;If I had time, I would read.|jei turėčiau laiko, skaityčiau");
lesson("lt","Reflexive verbs","🔁","Verbs with si",
"Reflexive verbs carry -si or -s: mokytis (to learn) gives mokausi. With a prefix, si moves in front of the stem: atsikelti (to get up) gives atsikeliu.",
"mokausi|I am learning;mokomės|we are learning;atsikeliu|I get up",
"I am learning.|mokausi;You are learning (singular).|mokaisi;We are learning.|mokomės;They are learning.|mokosi");
lesson("lt","Used to","🕰️","Old habits",
"For something that happened repeatedly in the past, add -dav- after dropping -ti: kalbėdavau (I used to speak).",
"kalbėdavau|I used to speak;skaitydavau|I used to read;eidavome|we used to go",
"I used to speak.|kalbėdavau;You used to speak (singular).|kalbėdavai;We used to go.|eidavome;She used to read.|skaitydavo");
table("lt","kalbėti","to speak · conditional","kalbėčiau,kalbėtum,kalbėtų,kalbėtume,kalbėtumėte,kalbėtų");

lesson("pl","Contrast","🔀","Although and contrast",
"Chociaż introduces a contrast: chociaż pada, idziemy means ‘although it is raining, we are going’. Polish adjectives can change for gender: zmęczony is masculine, zmęczona feminine.",
"Chociaż pada, idziemy.|Although it is raining, we are going.;Chociaż jestem zmęczony, pracuję.|Although I am tired, I am working · man speaking",
"Although it is raining, we are going.|chociaż pada, idziemy;Although I am tired, I am working (man speaking).|chociaż jestem zmęczony, pracuję;Change zmęczony to the feminine form.|zmęczona|form");
lesson("pl","Reported speech","💬","Reporting what someone says",
"Że introduces what someone says or thinks. Use a comma before że. Here zmęczona and zmęczony agree with the person described; mówię and mówimy are forms of mówić.",
"Ona mówi, że jest zmęczona.|She says that she is tired.;On mówi, że jest zmęczony.|He says that he is tired.",
"She says that she is tired.|ona mówi, że jest zmęczona;He says that he is tired.|on mówi, że jest zmęczony;Change mówić to the present we form.|mówimy|form");
lesson("pl","Reasons","🧩","Giving a reason",
"Ponieważ and bo can introduce a reason. The reason can come before or after the main clause, with a comma between them. Zostaję is the I form of zostawać.",
"Ponieważ pada, zostaję w domu.|Because it is raining, I am staying at home.;Zostaję w domu, bo pada.|I am staying at home because it is raining.",
"Because it is raining, I am staying at home.|ponieważ pada, zostaję w domu;I am staying at home because it is raining.|zostaję w domu, bo pada;Change zostawać to the present I form.|zostaję|form");

lesson("hu","Contrast","🔀","Although and contrast",
"Bár introduces a contrast. Hungarian adjectives do not change for grammatical gender. Here dolgozom is an I form of dolgozik, ‘to work’.",
"Bár esik az eső, sétálunk.|Although it is raining, we are walking.;Bár fáradt vagyok, dolgozom.|Although I am tired, I am working.",
"Although it is raining, we are walking.|bár esik az eső, sétálunk;Although I am tired, I am working.|bár fáradt vagyok, dolgozom;Change dolgozik to the present I form.|dolgozom|form");
lesson("hu","Reported speech","💬","Reporting what someone says",
"Hogy introduces what someone says or thinks. Azt mondja uses the definite verb form; azt mondom is its I form. Hungarian does not distinguish ‘he’ and ‘she’ in the verb.",
"Azt mondja, hogy fáradt.|They say that they are tired · one person.;Azt mondom, hogy fáradt vagyok.|I say that I am tired.",
"They say that they are tired (one person).|azt mondja, hogy fáradt;I say that I am tired.|azt mondom, hogy fáradt vagyok;Change mondani to the definite present I form.|mondom|form");
lesson("hu","Reasons","🧩","Giving a reason",
"Mivel and mert introduce reasons. Mivel can start the reason; mert often follows the main clause. Maradok is the I form of maradni, ‘to stay’.",
"Mivel esik az eső, otthon maradok.|Because it is raining, I am staying at home.;Azért maradok otthon, mert esik az eső.|I am staying at home because it is raining.",
"Because it is raining, I am staying at home.|mivel esik az eső, otthon maradok;I am staying at home because it is raining.|azért maradok otthon, mert esik az eső;Change maradni to the present I form.|maradok|form");

lesson("lt","Contrast","🔀","Although and contrast",
"Nors introduces a contrast. Pavargęs describes a masculine subject and pavargusi a feminine one. Dirbu is the I form of dirbti, ‘to work’.",
"Nors lyja, einame.|Although it is raining, we are going.;Nors esu pavargęs, dirbu.|Although I am tired, I am working · man speaking",
"Although it is raining, we are going.|nors lyja, einame;Although I am tired, I am working (man speaking).|nors esu pavargęs, dirbu;Change pavargęs to the feminine form.|pavargusi|form");
lesson("lt","Reported speech","💬","Reporting what someone says",
"Kad introduces what someone says or thinks. Use a comma before kad. Pavargusi and pavargęs agree with the person described; sakau is the I form of sakyti.",
"Ji sako, kad yra pavargusi.|She says that she is tired.;Jis sako, kad yra pavargęs.|He says that he is tired.",
"She says that she is tired.|ji sako, kad yra pavargusi;He says that he is tired.|jis sako, kad yra pavargęs;Change sakyti to the present I form.|sakau|form");
lesson("lt","Reasons","🧩","Giving a reason",
"Kadangi and nes introduce reasons. Kadangi can start the reason; nes often follows the main clause. Lieku is the I form of likti, ‘to stay’.",
"Kadangi lyja, lieku namie.|Because it is raining, I am staying at home.;Lieku namie, nes lyja.|I am staying at home because it is raining.",
"Because it is raining, I am staying at home.|kadangi lyja, lieku namie;I am staying at home because it is raining.|lieku namie, nes lyja;Change likti to the present I form.|lieku|form");
})();
