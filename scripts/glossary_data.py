"""Hand-written facts that the open dictionaries used by build-glossary.py don't cover."""

# Lithuanian principal parts: infinitive, 3rd person present, 3rd person past.
# "atsi~prašyti" marks a prefixed reflexive verb (the reflexive particle sits after the prefix).
LT_VERBS = """
būti yra buvo|turėti turi turėjo|eiti eina ėjo|ateiti ateina atėjo|valgyti valgo valgė|gerti geria gėrė
kalbėti kalba kalbėjo|suprasti supranta suprato|mokytis mokosi mokėsi|dirbti dirba dirbo|skaityti skaito skaitė
matyti mato matė|pirkti perka pirko|mokėti moka mokėjo|mylėti myli mylėjo|gyventi gyvena gyveno|miegoti miega miegojo
vaikščioti vaikščioja vaikščiojo|rašyti rašo rašė|klausytis klauso klausėsi|klausti klausia klausė|atsakyti atsako atsakė
gaminti gamina gamino|laukti laukia laukė|atidaryti atidaro atidarė|uždaryti uždaro uždarė|padėti padeda padėjo
duoti duoda davė|rasti randa rado|skambinti skambina skambino|dainuoti dainuoja dainavo|šokti šoka šoko|plaukti plaukia plaukė
bėgioti bėgioja bėgiojo|sėdėti sėdi sėdėjo|stovėti stovi stovėjo|prisi~minti mena minė|pamiršti pamiršta pamiršo
daryti daro darė|žinoti žino žinojo|pažinti pažįsta pažino|norėti nori norėjo|galėti gali galėjo|privalėti privalo privalėjo
mėgti mėgsta mėgo|galvoti galvoja galvojo|sakyti sako sakė|pasakoti pasakoja pasakojo|imti ima ėmė|atnešti atneša atnešė
nešti neša nešė|dėti deda dėjo|laikyti laiko laikė|mesti meta metė|gaudyti gaudo gaudė|pradėti pradeda pradėjo
baigti baigia baigė|tęsti tęsia tęsė|sustoti sustoja sustojo|grįžti grįžta grįžo|atvykti atvyksta atvyko|išvykti išvyksta išvyko
įeiti įeina įėjo|išeiti išeina išėjo|keliauti keliauja keliavo|vairuoti vairuoja vairavo|skristi skrenda skrido
šokinėti šokinėja šokinėjo|lipti lipa lipo|kristi krinta krito|gulėti guli gulėjo|keltis kelia kėlėsi|pabusti pabunda pabudo
plauti plauna plovė|tvarkyti tvarko tvarkė|rengtis rengia rengėsi|kepti kepa kepė|pjaustyti pjausto pjaustė|ragauti ragauja ragavo
parduoti parduoda pardavė|kainuoti kainuoja kainavo|skaičiuoti skaičiuoja skaičiavo|piešti piešia piešė|tapyti tapo tapė
žaisti žaidžia žaidė|juoktis juokia juokėsi|verkti verkia verkė|šypsotis šypso šypsojosi|šaukti šaukia šaukė
šnabždėti šnabžda šnabždėjo|girdėti girdi girdėjo|žiūrėti žiūri žiūrėjo|ieškoti ieško ieškojo|pamesti pameta pametė
laimėti laimi laimėjo|siųsti siunčia siuntė|gauti gauna gavo|rodyti rodo rodė|aiškinti aiškina aiškino|mokyti moko mokė
studijuoti studijuoja studijavo|kartoti kartoja kartojo|versti verčia vertė|rinktis renka rinkosi|nu~spręsti sprendžia sprendė
bandyti bando bandė|naudoti naudoja naudojo|reikėti reikia reikėjo|tikėtis tiki tikėjosi|tikėti tiki tikėjo
jausti jaučia jautė|nekęsti nekenčia nekentė|ilgėtis ilgisi ilgėjosi|susi~tikti tinka tiko|aplankyti aplanko aplankė
kviesti kviečia kvietė|dėkoti dėkoja dėkojo|žadėti žada žadėjo|rūkyti rūko rūkė|kvėpuoti kvėpuoja kvėpavo
augti auga augo|mirti miršta mirė|gimti gimsta gimė|statyti stato statė|taisyti taiso taisė|laužyti laužo laužė
traukti traukia traukė|stumti stumia stūmė|apkabinti apkabina apkabino|bučiuoti bučiuoja bučiavo|keisti keičia keitė
gelbėti gelbsti gelbėjo|rinkti renka rinko|dalintis dalina dalinosi|ilsėtis ilsisi ilsėjosi|skubėti skuba skubėjo
vėluoti vėluoja vėlavo|su~tikti tinka tiko|atsi~sakyti sako sakė|siūlyti siūlo siūlė|skųstis skundžia skundėsi
gerinti gerina gerino|pastebėti pastebi pastebėjo|priminti primena priminė|lyginti lygina lygino|skolintis skolina skolinosi
mažinti mažina mažino|didinti didina didino|saugoti saugo saugojo|rekomenduoti rekomenduoja rekomendavo
atsi~prašyti prašo prašė|nerimauti nerimauja nerimavo|švęsti švenčia šventė|svarstyti svarsto svarstė
reikalauti reikalauja reikalavo|pasiekti pasiekia pasiekė|remti remia rėmė|leisti leidžia leido|tapti tampa tapo
"""

# Lithuanian verbs with irregular 3rd person present of "būti".
LT_IRREGULAR = {"būti": {"Present": ["esu", "esi", "yra", "esame", "esate", "yra"]}}

# Lithuanian nouns the ending rules can't classify: genitive singular decides the class.
LT_GENITIVE = {
    "vanduo": "vandens", "dubuo": "dubens", "akmuo": "akmens", "ruduo": "rudens", "raumuo": "raumens", "mėnuo": "mėnesio",
    "šuo": "šuns", "sesuo": "sesers", "asmuo": "asmens",
    # i-stem (3rd declension) nouns ending in -is
    "akis": "akies", "ausis": "ausies", "nosis": "nosies", "širdis": "širdies", "avis": "avies", "žuvis": "žuvies",
    "antis": "anties", "žąsis": "žąsies", "lūšis": "lūšies", "šaknis": "šaknies", "dalis": "dalies",
    "naktis": "nakties", "ateitis": "ateities", "mirtis": "mirties", "dantis": "danties", "debesis": "debesies",
    "ugnis": "ugnies", "pilis": "pilies", "pušis": "pušies", "geležis": "geležies", "šalis": "šalies",
    "stotis": "stoties", "valtis": "valties", "užduotis": "užduoties", "sutartis": "sutarties",
    "priežastis": "priežasties", "paslaptis": "paslapties", "dabartis": "dabarties", "kulkšnis": "kulkšnies",
    "atmintis": "atminties", "viltis": "vilties", "kryptis": "krypties",
}
LT_IRREGULAR_NOUNS = {
    "miegamasis": ("miegamasis miegamojo miegamajam miegamąjį miegamuoju miegamajame miegamasis",
                   "miegamieji miegamųjų miegamiesiems miegamuosius miegamaisiais miegamuosiuose miegamieji"),
    "suaugusysis": ("suaugusysis suaugusiojo suaugusiajam suaugusįjį suaugusiuoju suaugusiajame suaugusysis",
                    "suaugusieji suaugusiųjų suaugusiesiems suaugusiuosius suaugusiaisiais suaugusiuosiuose suaugusieji"),
}
LT_PLURAL_ONLY = {
    "durys": "f", "sultys": "f", "grindys": "f", "kelnės": "f", "kojinės": "f", "marškiniai": "m", "ryžiai": "m",
    "akiniai": "m", "makaronai": "m", "pusryčiai": "m", "pietūs": "m", "vestuvės": "f", "atostogos": "f",
    "žirklės": "f", "klijai": "m", "vartai": "m", "baldai": "m", "džinsai": "m", "šortai": "m",
    "marškinėliai": "m", "apatiniai": "m", "šlepetės": "f", "sportbačiai": "m", "plaukai": "m", "lubos": "f",
    "ūsai": "m", "smegenys": "f", "kepenys": "f", "koldūnai": "m", "garstyčios": "f", "ledai": "m",
    "avižos": "f", "kviečiai": "m", "rugiai": "m", "kukurūzai": "m", "pupelės": "f", "žirniai": "m",
    "lęšiai": "m", "vynuogės": "f", "špinatai": "m", "arbatpinigiai": "m", "miltai": "m", "laiptai": "m",
    "bėgiai": "m", "pipirai": "m", "šiukšlės": "f", "kapinės": "f", "statybos": "f", "rūmai": "m", "rytai": "m", "vakarai": "m", "pinigai": "m",
    "šachmatai": "m", "pačiūžos": "f", "slidės": "f", "rungtynės": "f", "varžybos": "f", "naujienos": "f",
    "ausinės": "f", "drabužiai": "m", "sandalai": "m", "šukos": "f", "salotos": "f", "tėvai": "m",
    "dūmai": "m", "dulkės": "f", "kalėdos": "f", "velykos": "f", "namai": "m", "žmonės": "m", "metai": "m",
}
LT_INDECLINABLE = {"taksi", "metro"}
LT_CAPITALIZED = {"lenkija", "vengrija", "lietuva", "anglija", "vokietija", "prancūzija", "italija", "ispanija",
                  "rusija", "ukraina", "latvija", "austrija", "kinija", "japonija", "amerika", "europa"}

# Polish words in the example sentences that aren't listed in the vocabulary.
PL_MEANINGS = {
    "adidas": "sneaker", "alba": "alb", "angielski": "English (language)", "Ameryka": "America", "Anglia": "England",
    "Anna": "Anna", "Austria": "Austria", "Europa": "Europe", "Francja": "France", "Hiszpania": "Spain",
    "Japonia": "Japan", "Rosja": "Russia", "Włochy": "Italy", "Łotwa": "Latvia", "Wielkanoc": "Easter",
    "budzić": "to wake (someone)", "chwileczka": "moment", "deska": "board", "dół": "bottom / pit", "dług": "debt",
    "francuski": "French (language)", "litewski": "Lithuanian (language)", "niemiecki": "German (language)",
    "polski": "Polish (language)", "węgierski": "Hungarian (language)", "klatka": "cage / chest", "mail": "email",
    "mama": "mum", "martwić": "to worry", "mebel": "piece of furniture", "napisać": "to write", "narta": "ski",
    "nauczycielka": "teacher (female)", "pan": "Mr / sir", "panna": "miss", "pasta": "paste", "pieniądz": "money",
    "polecić": "to recommend", "pomóc": "to help", "poprosić": "to ask for", "powinien": "should",
    "poznać": "to meet / get to know", "prosić": "to ask / request", "prowadzić": "to lead / drive",
    "przeczytać": "to read (finish)", "przeprowadzić": "to carry out / move", "przyjść": "to come / arrive",
    "raz": "time (occasion)", "rozmowa": "conversation", "sandał": "sandal", "skończyć": "to finish",
    "sprawa": "matter", "spóźniać": "to be late", "stulecie": "century", "szczoteczka": "small brush",
    "terminal": "terminal", "ubierać": "to dress", "umówić": "to arrange", "urodzić": "to give birth",
    "uśmiechać": "to smile", "winogrono": "grape", "wizyta": "visit", "wspinać": "to climb", "wąs": "moustache",
    "włos": "hair", "zależeć": "to depend", "zapytać": "to ask", "zatrzymać": "to stop (something)",
    "zgadzać": "to agree", "zgubić": "to lose", "zostawać": "to stay", "zostać": "to become / stay",
    "zrobić": "to make / do", "ćwiczyć": "to practise", "łyżwa": "skate", "śmiać": "to laugh",
    "śpieszyć": "to hurry", "dojrzeć": "to ripen / notice",
    "człowiek": "person", "kapeć": "slipper", "narodzenie": "birth", "pani": "Mrs / madam", "pieróg": "dumpling",
    "pora": "time / season", "pójść": "to go", "strój": "outfit / costume", "kozak": "boot / Cossack",
}
# Words that shouldn't get an underline (pronouns, particles and look-alikes).
PL_SKIP = {"to", "jak", "do", "co", "mi", "bez", "nic", "coś", "ktoś", "kogoś", "moim", "dobre", "dobra", "taka",
           "szybka", "młoda", "pusta", "niemiec", "angielsku", "trochę", "drogi", "gruby", "stary", "wieczorem",
           "wszystko", "zobaczenie", "widzenie", "powinien", "miły", "wieja", "miąć", "śmiecie", "china", "ił", "bóg", "węgier", "kąpielowy", "płytka", "lewy", "dorosły", "zwykle", "świeży",
           "miał", "ale", "oda", "tama", "alba", "ósma"}
PL_LEMMA = {"dzień": "dzień", "widzenia": "widzenie", "mieszkanie": "mieszkanie", "być": "być", "mieć": "mieć",
            "iść": "iść", "pić": "pić", "brać": "brać", "myć": "myć", "piec": "piec", "czuć": "czuć",
            "ludzie": "człowiek", "mam": "mieć", "lat": "rok", "zdaniem": "zdanie", "panie": "pani",
            "pójść": "pójść", "mieście": "miasto", "nadzieję": "nadzieja", "musimy": "musieć", "koty": "kot",
            "mamę": "mama", "mamy": "mieć", "pokoje": "pokój", "pole": "pole", "morze": "morze", "liście": "liść"}

# Hungarian nouns missing from UniMorph: dictionary form -> (accusative, plural).
HU_NOUNS = {
    "anya": ("anyát", "anyák"), "borjú": ("borjút", "borjúk"), "borravaló": ("borravalót", "borravalók"),
    "cipő": ("cipőt", "cipők"), "család": ("családot", "családok"), "dió": ("diót", "diók"),
    "dolog": ("dolgot", "dolgok"), "ember": ("embert", "emberek"), "tejföl": ("tejfölt", "tejfölök"), "dzseki": ("dzsekit", "dzsekik"), "gyerek": ("gyereket", "gyerekek"),
    "hír": ("hírt", "hírek"), "hőség": ("hőséget", "hőségek"), "jelszó": ("jelszót", "jelszavak"),
    "ketchup": ("ketchupot", "ketchupok"), "kikötő": ("kikötőt", "kikötők"), "kilincs": ("kilincset", "kilincsek"),
    "kémény": ("kéményt", "kémények"), "köd": ("ködöt", "ködök"), "mazsola": ("mazsolát", "mazsolák"),
    "meggy": ("meggyet", "meggyek"), "metró": ("metrót", "metrók"), "mérkőzés": ("mérkőzést", "mérkőzések"),
    "szó": ("szót", "szavak"), "törölköző": ("törölközőt", "törölközők"), "érme": ("érmét", "érmék"),
    "futball": ("futballt", "futballok"), "hobbi": ("hobbit", "hobbik"), "fiú": ("fiút", "fiúk"), "fiatalság": ("fiatalságot", "fiatalságok"), "gyermek": ("gyermeket", "gyermekek"),
    "kereszteződés": ("kereszteződést", "kereszteződések"), "kirándulás": ("kirándulást", "kirándulások"),
    "megfázás": ("megfázást", "megfázások"), "fa": ("fát", "fák"), "járat": ("járatot", "járatok"),
    "forraló": ("forralót", "forralók"), "építkezés": ("építkezést", "építkezések"),
}
HU_IRREGULAR_VERBS = {
    "mesélni": {"Present": "mesélek mesélsz mesél mesélünk meséltek mesélnek", "Past": "meséltem meséltél mesélt meséltünk meséltetek meséltek", "Conditional": "mesélnék mesélnél mesélne mesélnénk mesélnétek mesélnének", "Imperative": "meséljek mesélj meséljen meséljünk meséljetek meséljenek"},
    "öltözködni": {"Present": "öltözködöm öltözködsz öltözködik öltözködünk öltözködtök öltözködnek", "Past": "öltözködtem öltözködtél öltözködött öltözködtünk öltözködtetek öltözködtek", "Conditional": "öltözködnék öltözködnél öltözködne öltözködnénk öltözködnétek öltözködnének", "Imperative": "öltözködjek öltözködj öltözködjön öltözködjünk öltözködjetek öltözködjenek"},
    "megvédeni": {"Present": "megvédek megvédesz megvéd megvédünk megvédtek megvédenek", "Past": "megvédtem megvédtél megvédett megvédtünk megvédtetek megvédtek", "Conditional": "megvédenék megvédenél megvédene megvédenénk megvédenétek megvédenének", "Imperative": "megvédjek megvédj megvédjen megvédjünk megvédjetek megvédjenek"},
    "lenni": {"Present": "vagyok vagy van vagyunk vagytok vannak", "Past": "voltam voltál volt voltunk voltatok voltak",
              "Conditional": "lennék lennél lenne lennénk lennétek lennének", "Imperative": "legyek légy legyen legyünk legyetek legyenek"},
    "enni": {"Present": "eszem eszel eszik eszünk esztek esznek", "Present (definite)": "eszem eszed eszi esszük eszitek eszik",
             "Past": "ettem ettél evett ettünk ettetek ettek", "Past (definite)": "ettem etted ette ettük ettétek ették",
             "Conditional": "ennék ennél enne ennénk ennétek ennének", "Imperative": "egyek egyél egyen együnk egyetek egyenek"},
    "inni": {"Present": "iszom iszol iszik iszunk isztok isznak", "Present (definite)": "iszom iszod issza isszuk isszátok isszák",
             "Past": "ittam ittál ivott ittunk ittatok ittak", "Past (definite)": "ittam ittad itta ittuk ittátok itták",
             "Conditional": "innék innál inna innánk innátok innának", "Imperative": "igyak igyál igyon igyunk igyatok igyanak"},
}
# Vocabulary entries that are plural words: dictionary form of the singular.
HU_PLURALS = {"hírek": "hír", "szülők": "szülő", "sílécek": "síléc", "csizmák": "csizma", "emberek": "ember"}
HU_FIXES = {"nőttök": "nőttetek"}
HU_PREFIXES = ["vissza", "össze", "észre", "meg", "el", "ki", "be", "fel", "le", "át"]
HU_SKIP = {"biztos", "szabad", "jobban", "lét", "többet", "házi", "fogunk", "hány"}
HU_LEMMA = {"mosdó": "mosdó", "értem": "ért", "háza": "ház", "fúj": "fúj", "menned": "megy", "napot": "nap"}
HU_MEANINGS = {
    "angol": "English (language / person)", "lengyel": "Polish (language / person)", "magyar": "Hungarian",
    "litván": "Lithuanian", "német": "German", "francia": "French", "anna": "Anna", "befejez": "to finish",
    "beszél": "to speak", "bocsánat": "pardon", "egyetem": "university", "eltéved": "to get lost",
    "este": "evening", "falu": "village", "fejes": "header", "fog": "will (future helper) / tooth",
    "függ": "to depend", "gond": "problem", "idő": "time / weather", "időjárás": "weather", "időpont": "appointment",
    "jegy": "ticket", "kell": "must / need", "kerül": "to cost / get to", "kér": "to ask for", "költözik": "to move house",
    "környezet": "environment", "marad": "to stay", "megkérdez": "to ask", "mond": "to say",
    "orvos": "doctor", "otthon": "home", "pillanat": "moment", "reggel": "morning", "segít": "to help",
    "szerencse": "luck", "szeret": "to love / like", "szerkezet": "structure", "száj": "mouth",
    "számla": "bill", "szükség": "need", "születésnap": "birthday", "sétál": "to walk", "találkozik": "to meet",
    "tanul": "to learn", "tud": "to know / can", "utazik": "to travel", "vár": "to wait", "éjszaka": "night",
    "ért": "to understand", "étterem": "restaurant", "étvágy": "appetite", "év": "year", "örül": "to be glad",
    "ül": "to sit", "olvas": "to read",
}

# Polish nouns where Morfeusz lists another gender or variant first.
PL_GENDER = {}
PL_FIXES = {"dom": {("sg", "loc"): "domu", ("sg", "voc"): "domu"}, "fotograf": {("sg", "gen"): "fotografa", ("sg", "acc"): "fotografa"},
            "program": {("sg", "gen"): "programu"}, "samolot": {("sg", "gen"): "samolotu"},
            "policzek": {("sg", "nom"): "policzek", ("sg", "gen"): "policzka", ("sg", "dat"): "policzkowi",
                         ("sg", "acc"): "policzek", ("sg", "inst"): "policzkiem", ("sg", "loc"): "policzku",
                         ("sg", "voc"): "policzku", ("pl", "nom"): "policzki", ("pl", "gen"): "policzków",
                         ("pl", "dat"): "policzkom", ("pl", "acc"): "policzki", ("pl", "inst"): "policzkami",
                         ("pl", "loc"): "policzkach", ("pl", "voc"): "policzki"}, "koc": {("pl", "gen"): "koców"},
            "kakao": {(n, c): "kakao" for n in ("sg",) for c in ("nom", "gen", "dat", "acc", "inst", "loc", "voc")}}
