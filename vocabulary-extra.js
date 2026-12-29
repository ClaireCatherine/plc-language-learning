/*
 * Extra words and noun genders.
 * Row format: english|Polish|Hungarian|Lithuanian|genders (nouns only)
 * Genders are two letters, Polish then Lithuanian:
 * m masculine, f feminine, n neuter, p Polish plural-only,
 * M masculine plural-only, F feminine plural-only.
 */
(() => {
const extra = {
"People & family": `
person|osoba|személy|asmuo|fm
people|ludzie|emberek|žmonės|pM
boy|chłopiec|fiú|berniukas|mm
girl|dziewczyna|lány|mergina|ff
baby|niemowlę|csecsemő|kūdikis|nm
uncle|wujek|nagybácsi|dėdė|mm
aunt|ciocia|nagynéni|teta|ff
cousin|kuzyn|unokatestvér|pusbrolis|mm
grandson|wnuk|fiúunoka|anūkas|mm
granddaughter|wnuczka|lányunoka|anūkė|ff
guest|gość|vendég|svečias|mm
adult|dorosły|felnőtt|suaugusysis|mm
youth (young people)|młodzież|fiatalság|jaunimas|fm
bride|panna młoda|menyasszony|nuotaka|ff
groom|pan młody|vőlegény|jaunikis|mm
wedding|wesele|esküvő|vestuvės|nF
twin|bliźniak|iker|dvynys|mm
colleague (male)|kolega|kolléga|kolega|mm
boss|szef|főnök|viršininkas|mm`,
"Jobs": `
job / profession|zawód|foglalkozás|profesija|mf
cook (chef)|kucharz|szakács|virėjas|mm
driver|kierowca|sofőr|vairuotojas|mm
farmer|rolnik|gazda|ūkininkas|mm
engineer|inżynier|mérnök|inžinierius|mm
lawyer|prawnik|jogász|teisininkas|mm
dentist|dentysta|fogorvos|odontologas|mm
baker|piekarz|pék|kepėjas|mm
waiter|kelner|pincér|padavėjas|mm
waitress|kelnerka|pincérnő|padavėja|ff
shop assistant|sprzedawca|eladó|pardavėjas|mm
artist|artysta|művész|menininkas|mm
painter|malarz|festő|dailininkas|mm
writer|pisarz|író|rašytojas|mm
singer|piosenkarz|énekes|dainininkas|mm
actor|aktor|színész|aktorius|mm
musician|muzyk|zenész|muzikantas|mm
journalist|dziennikarz|újságíró|žurnalistas|mm
soldier|żołnierz|katona|kareivis|mm
firefighter|strażak|tűzoltó|gaisrininkas|mm
police officer|policjant|rendőr|policininkas|mm
pilot|pilot|pilóta|pilotas|mm
scientist|naukowiec|tudós|mokslininkas|mm
hairdresser|fryzjer|fodrász|kirpėjas|mm
mechanic|mechanik|szerelő|mechanikas|mm
priest|ksiądz|pap|kunigas|mm
translator|tłumacz|fordító|vertėjas|mm
secretary|sekretarka|titkárnő|sekretorė|ff
photographer|fotograf|fényképész|fotografas|mm
architect|architekt|építész|architektas|mm`,
"Health": `
body|ciało|test|kūnas|nm
face|twarz|arc|veidas|fm
forehead|czoło|homlok|kakta|nf
cheek|policzek|orca|skruostas|mm
chin|podbródek|áll|smakras|mm
lip|warga|ajak|lūpa|ff
tongue|język (w ustach)|nyelv (a szájban)|liežuvis|mm
neck|szyja|nyak|kaklas|fm
throat|gardło|torok|gerklė|nf
shoulder|bark|váll|petys|mm
elbow|łokieć|könyök|alkūnė|mf
wrist|nadgarstek|csukló|riešas|mm
thumb|kciuk|hüvelykujj|nykštys|mm
fingernail|paznokieć|köröm|nagas|mm
chest|klatka piersiowa|mellkas|krūtinė|ff
belly button|pępek|köldök|bamba|mf
leg|noga|láb|koja|ff
knee|kolano|térd|kelis|nm
ankle|kostka|boka|kulkšnis|ff
heel|pięta|sarok|kulnas|fm
skin|skóra|bőr|oda|ff
bone|kość|csont|kaulas|fm
blood|krew|vér|kraujas|fm
brain|mózg|agy|smegenys|mF
lung|płuco|tüdő|plautis|nm
liver|wątroba|máj|kepenys|fF
kidney|nerka|vese|inkstas|fm
muscle|mięsień|izom|raumuo|mm
beard|broda|szakáll|barzda|ff
moustache|wąsy|bajusz|ūsai|pM
health|zdrowie|egészség|sveikata|nf
illness|choroba|betegség|liga|ff
fever|gorączka|láz|karščiavimas|fm
cough|kaszel|köhögés|kosulys|mm
a cold (illness)|przeziębienie|megfázás|peršalimas|nm
flu|grypa|influenza|gripas|fm
wound|rana|seb|žaizda|ff
pill|tabletka|tabletta|tabletė|ff
injection|zastrzyk|injekció|injekcija|mf
patient|pacjent|páciens|pacientas|mm
ambulance|karetka|mentőautó|greitoji pagalba|ff
toothache|ból zęba|fogfájás|danties skausmas|mm
allergy|alergia|allergia|alergija|ff
vitamin|witamina|vitamin|vitaminas|fm
toothbrush|szczoteczka do zębów|fogkefe|dantų šepetėlis|fm
toothpaste|pasta do zębów|fogkrém|dantų pasta|ff
comb|grzebień|fésű|šukos|mF
shampoo|szampon|sampon|šampūnas|mm
glasses (spectacles)|okulary|szemüveg|akiniai|pM`,
"Food": `
food|jedzenie|étel|maistas|nm
meal|posiłek|étkezés|valgis|mm
pasta|makaron|tészta|makaronai|mM
sausage|kiełbasa|kolbász|dešra|ff
ham|szynka|sonka|kumpis|fm
pork|wieprzowina|sertéshús|kiauliena|ff
beef|wołowina|marhahús|jautiena|ff
poultry|drób|baromfi|paukštiena|mf
salad|sałatka|saláta|salotos|fF
sandwich|kanapka|szendvics|sumuštinis|fm
roll (bread)|bułka|zsemle|bandelė|ff
pancake|naleśnik|palacsinta|blynas|mm
dumplings|pierogi|gombóc|koldūnai|pM
sauce|sos|szósz|padažas|mm
mustard|musztarda|mustár|garstyčios|fF
ketchup|keczup|ketchup|kečupas|mm
vinegar|ocet|ecet|actas|mm
cream|śmietana|tejföl|grietinė|ff
yogurt|jogurt|joghurt|jogurtas|mm
cottage cheese|twaróg|túró|varškė|mf
ice cream|lody|fagylalt|ledai|pM
cookie|ciasteczko|sütemény|sausainis|nm
candy|cukierek|cukorka|saldainis|mm
jam|dżem|lekvár|uogienė|mf
nut|orzech|dió|riešutas|mm
almond|migdał|mandula|migdolas|mm
raisin|rodzynka|mazsola|razina|ff
cereal / porridge|kasza|kása|košė|ff
oats|owies|zab|avižos|mF
wheat|pszenica|búza|kviečiai|fM
rye|żyto|rozs|rugiai|nM
corn|kukurydza|kukorica|kukurūzai|fM
beans|fasola|bab|pupelės|fF
peas|groszek|borsó|žirniai|mM
lentils|soczewica|lencse|lęšiai|fM
seed|nasiono|mag|sėkla|nf
spice|przyprawa|fűszer|prieskonis|fm
cinnamon|cynamon|fahéj|cinamonas|mm
dill|koper|kapor|krapas|mm
parsley|pietruszka|petrezselyem|petražolė|ff
mineral water|woda mineralna|ásványvíz|mineralinis vanduo|fm
lemonade|lemoniada|limonádé|limonadas|fm
cocoa|kakao|kakaó|kakava|nf
vodka|wódka|vodka|degtinė|ff
dessert|deser|desszert|desertas|mm
appetite|apetyt|étvágy|apetitas|mm`,
"Fruit & vegetables": `
fruit|owoc|gyümölcs|vaisius|mm
vegetable|warzywo|zöldség|daržovė|nf
berry|jagoda|bogyó|uoga|ff
orange (fruit)|pomarańcza|narancs|apelsinas|fm
plum|śliwka|szilva|slyva|ff
cherry|wiśnia|meggy|vyšnia|ff
sweet cherry|czereśnia|cseresznye|trešnė|ff
peach|brzoskwinia|őszibarack|persikas|fm
apricot|morela|sárgabarack|abrikosas|fm
grapes|winogrona|szőlő|vynuogės|pF
raspberry|malina|málna|avietė|ff
blueberry|borówka|áfonya|mėlynė|ff
watermelon|arbuz|görögdinnye|arbūzas|mm
melon|melon|sárgadinnye|melionas|mm
pineapple|ananas|ananász|ananasas|mm
kiwi|kiwi|kivi|kivis|nm
coconut|kokos|kókuszdió|kokosas|mm
cabbage|kapusta|káposzta|kopūstas|fm
cauliflower|kalafior|karfiol|žiedinis kopūstas|mm
lettuce|sałata|fejes saláta|salota|ff
spinach|szpinak|spenót|špinatai|mM
pumpkin|dynia|tök|moliūgas|fm
beetroot|burak|cékla|burokas|mm
radish|rzodkiewka|retek|ridikėlis|fm
zucchini|cukinia|cukkini|cukinija|ff
eggplant|bakłażan|padlizsán|baklažanas|mm
bell pepper|papryka|paprika|paprika|ff
mushroom|grzyb|gomba|grybas|mm
olive|oliwka|olajbogyó|alyvuogė|ff
horseradish|chrzan|torma|krienas|mm`,
"Kitchen": `
pot|garnek|fazék|puodas|mm
pan|patelnia|serpenyő|keptuvė|ff
kettle|czajnik|vízforraló|virdulys|mm
bowl|miska|tál|dubuo|fm
teaspoon|łyżeczka|teáskanál|šaukštelis|fm
oven|piekarnik|sütő|orkaitė|mf
stove|kuchenka|tűzhely|viryklė|ff
fridge|lodówka|hűtőszekrény|šaldytuvas|fm
freezer|zamrażarka|fagyasztó|šaldiklis|fm
sink|zlew|mosogató|kriauklė|mf
tap|kran|csap|čiaupas|mm
napkin|serwetka|szalvéta|servetėlė|ff
tray|taca|tálca|padėklas|fm
lid|pokrywka|fedő|dangtis|fm
bottle|butelka|üveg|butelis|fm
jar|słoik|befőttesüveg|stiklainis|mm
box|pudełko|doboz|dėžė|nf
basket|koszyk|kosár|pintinė|mf
cutting board|deska do krojenia|vágódeszka|pjaustymo lentelė|ff
recipe|przepis|recept|receptas|mm
menu|jadłospis|étlap|valgiaraštis|mm
bill (restaurant)|rachunek|számla|sąskaita|mf
tip (money)|napiwek|borravaló|arbatpinigiai|mM`,
"Home": `
building|budynek|épület|pastatas|mm
yard|podwórko|udvar|kiemas|nm
balcony|balkon|erkély|balkonas|mm
basement|piwnica|pince|rūsys|fm
attic|strych|padlás|palėpė|mf
hallway|przedpokój|előszoba|koridorius|mm
living room|salon|nappali|svetainė|mf
bedroom|sypialnia|hálószoba|miegamasis|fm
chimney|komin|kémény|kaminas|mm
fence|płot|kerítés|tvora|mf
gate|brama|kapu|vartai|fM
lock|zamek|zár|spyna|mf
handle|klamka|kilincs|rankena|ff
curtain|zasłona|függöny|užuolaida|ff
carpet|dywan|szőnyeg|kilimas|mm
wardrobe|szafa|szekrény|spinta|ff
shelf|półka|polc|lentyna|ff
drawer|szuflada|fiók|stalčius|fm
armchair|fotel|fotel|fotelis|mm
desk|biurko|íróasztal|rašomasis stalas|nm
bathtub|wanna|fürdőkád|vonia|ff
toilet|toaleta|vécé|tualetas|fm
washing machine|pralka|mosógép|skalbyklė|ff
vacuum cleaner|odkurzacz|porszívó|dulkių siurblys|mm
broom|miotła|seprű|šluota|ff
bucket|wiadro|vödör|kibiras|nm
trash|śmieci|szemét|šiukšlės|pF
iron (appliance)|żelazko|vasaló|lygintuvas|nm
clock|zegar|óra (szerkezet)|laikrodis|mm
candle|świeca|gyertya|žvakė|ff
vase|wazon|váza|vaza|mf
furniture|meble|bútor|baldai|pM
heating|ogrzewanie|fűtés|šildymas|nm
electricity|prąd|áram|elektra|mf
rent|czynsz|lakbér|nuoma|mf
toy|zabawka|játékszer|žaislas|fm
doll|lalka|baba|lėlė|ff
ball|piłka|labda|kamuolys|fm`,
"Clothes": `
clothes|ubranie|ruházat|drabužiai|nM
jeans|dżinsy|farmer|džinsai|pM
shorts|szorty|rövidnadrág|šortai|pM
T-shirt|koszulka|póló|marškinėliai|fM
blouse|bluzka|blúz|palaidinė|ff
suit|garnitur|öltöny|kostiumas|mm
tie|krawat|nyakkendő|kaklaraištis|mm
underwear|bielizna|fehérnemű|apatiniai|fM
pajamas|piżama|pizsama|pižama|ff
swimsuit|strój kąpielowy|fürdőruha|maudymosi kostiumėlis|mm
sandals|sandały|szandál|sandalai|pM
slippers|kapcie|papucs|šlepetės|pF
sneakers|adidasy|tornacipő|sportbačiai|pM
button|guzik|gomb|saga|mf
zipper|zamek błyskawiczny|cipzár|užtrauktukas|mm
ring|pierścionek|gyűrű|žiedas|mm
necklace|naszyjnik|nyaklánc|vėrinys|mm
earring|kolczyk|fülbevaló|auskaras|mm
watch (wrist)|zegarek|karóra|rankinis laikrodis|mm
wallet|portfel|pénztárca|piniginė|mf
backpack|plecak|hátizsák|kuprinė|mf`,
"Animals": `
animal|zwierzę|állat|gyvūnas|nm
dog|pies|kutya|šuo|mm
cat|kot|macska|katė|mf
bird|ptak|madár|paukštis|mm
puppy|szczeniak|kiskutya|šuniukas|mm
kitten|kotek|kiscica|kačiukas|mm
donkey|osioł|szamár|asilas|mm
bull|byk|bika|bulius|mm
calf|cielę|borjú|veršiukas|nm
rooster|kogut|kakas|gaidys|mm
hen|kura|tyúk|višta|ff
goose|gęś|liba|žąsis|ff
turkey|indyk|pulyka|kalakutas|mm
swan|łabędź|hattyú|gulbė|mf
stork|bocian|gólya|gandras|mm
crow|wrona|varjú|varna|ff
sparrow|wróbel|veréb|žvirblis|mm
pigeon|gołąb|galamb|balandis|mm
owl|sowa|bagoly|pelėda|ff
eagle|orzeł|sas|erelis|mm
parrot|papuga|papagáj|papūga|ff
penguin|pingwin|pingvin|pingvinas|mm
squirrel|wiewiórka|mókus|voverė|ff
hedgehog|jeż|sün|ežys|mm
mole|kret|vakond|kurmis|mm
rat|szczur|patkány|žiurkė|mf
bat|nietoperz|denevér|šikšnosparnis|mm
beaver|bóbr|hód|bebras|mm
otter|wydra|vidra|ūdra|ff
moose|łoś|jávorszarvas|briedis|mm
wild boar|dzik|vaddisznó|šernas|mm
lynx|ryś|hiúz|lūšis|mf
lion|lew|oroszlán|liūtas|mm
tiger|tygrys|tigris|tigras|mm
elephant|słoń|elefánt|dramblys|mm
giraffe|żyrafa|zsiráf|žirafa|ff
monkey|małpa|majom|beždžionė|ff
zebra|zebra|zebra|zebras|fm
camel|wielbłąd|teve|kupranugaris|mm
kangaroo|kangur|kenguru|kengūra|mf
crocodile|krokodyl|krokodil|krokodilas|mm
turtle|żółw|teknős|vėžlys|mm
lizard|jaszczurka|gyík|driežas|fm
snail|ślimak|csiga|sraigė|mf
worm|robak|kukac|kirmėlė|mf
fly (insect)|mucha|légy|musė|ff
mosquito|komar|szúnyog|uodas|mm
wasp|osa|darázs|vapsva|ff
ladybird|biedronka|katica|boružė|ff
dolphin|delfin|delfin|delfinas|mm
whale|wieloryb|bálna|banginis|mm
shark|rekin|cápa|ryklys|mm
crab|krab|rák|krabas|mm
tail|ogon|farok|uodega|mf
wing|skrzydło|szárny|sparnas|nm
feather|pióro|madártoll|plunksna|nf
nest|gniazdo|fészek|lizdas|nm`,
"Time & nature": `
nature|przyroda|természet|gamta|ff
world|świat|világ|pasaulis|mm
country|kraj|ország|šalis|mf
village|wieś|falu|kaimas|fm
field|pole|mező|laukas|nm
meadow|łąka|rét|pieva|ff
hill|wzgórze|domb|kalva|nf
valley|dolina|völgy|slėnis|fm
rock|skała|szikla|uola|ff
cave|jaskinia|barlang|urvas|fm
swamp|bagno|mocsár|pelkė|nf
pond|staw|tavacska|tvenkinys|mm
stream|strumień|patak|upelis|mm
waterfall|wodospad|vízesés|krioklys|mm
beach|plaża|strand|paplūdimys|fm
shore|brzeg|part|krantas|mm
wave|fala|hullám|banga|ff
desert|pustynia|sivatag|dykuma|ff
air|powietrze|levegő|oras (kvėpuoti)|nm
soil|gleba|talaj|dirva|ff
root|korzeń|gyökér|šaknis|mf
branch|gałąź|ág|šaka|ff
bush|krzak|bokor|krūmas|mm
rose|róża|rózsa|rožė|ff
tulip|tulipan|tulipán|tulpė|mf
daisy|stokrotka|százszorszép|saulutė|ff
oak|dąb|tölgy|ąžuolas|mm
birch|brzoza|nyírfa|beržas|fm
pine|sosna|fenyő|pušis|ff
spruce|świerk|lucfenyő|eglė|mf
linden|lipa|hárs|liepa|ff
planet|planeta|bolygó|planeta|ff
space (cosmos)|kosmos|világűr|kosmosas|mm
light|światło|fény|šviesa|nf
darkness|ciemność|sötétség|tamsa|ff
shadow|cień|árnyék|šešėlis|mm
smoke|dym|füst|dūmai|mM
dust|kurz|por|dulkės|mF
mud|błoto|sár|purvas|nm
gold|złoto|arany|auksas|nm
silver|srebro|ezüst|sidabras|nm
iron (metal)|żelazo|vas|geležis|nf
wood (material)|drewno|faanyag|mediena|nf
glass (material)|szkło|üveg|stiklas|nm`,
"Weather & seasons": `
season|pora roku|évszak|metų laikas|fm
temperature|temperatura|hőmérséklet|temperatūra|ff
degree|stopień|fok|laipsnis|mm
heat|upał|hőség|karštis|mm
frost|mróz|fagy|šaltis|mm
thunder|grzmot|mennydörgés|griaustinis|mm
lightning|błyskawica|villám|žaibas|fm
hail|grad|jégeső|kruša|mf
dew|rosa|harmat|rasa|ff
puddle|kałuża|pocsolya|bala|ff
climate|klimat|éghajlat|klimatas|mm
forecast|prognoza|előrejelzés|prognozė|ff
it is raining|pada deszcz|esik az eső|lyja
it is snowing|pada śnieg|havazik|sninga
it is windy|wieje wiatr|fúj a szél|pučia vėjas`,
"Around town": `
capital city|stolica|főváros|sostinė|ff
town centre|centrum|városközpont|centras|nm
building site|budowa|építkezés|statybos|fF
shop window|witryna|kirakat|vitrina|ff
bakery|piekarnia|pékség|kepykla|ff
butcher's|sklep mięsny|hentesüzlet|mėsinė|mf
supermarket|supermarket|szupermarket|prekybos centras|mm
bookshop|księgarnia|könyvesbolt|knygynas|fm
cafe|kawiarnia|kávézó|kavinė|ff
bar|bar|kocsma|baras|mm
kindergarten|przedszkole|óvoda|darželis|nm
castle|zamek królewski|vár|pilis|mf
palace|pałac|palota|rūmai|mM
tower|wieża|torony|bokštas|fm
monument|pomnik|emlékmű|paminklas|mm
fountain|fontanna|szökőkút|fontanas|fm
cemetery|cmentarz|temető|kapinės|mF
zoo|zoo|állatkert|zoologijos sodas|nm
stadium|stadion|stadion|stadionas|mm
swimming pool|basen|uszoda|baseinas|mm
factory|fabryka|gyár|gamykla|ff
farm|gospodarstwo|tanya|ūkis|nm
prison|więzienie|börtön|kalėjimas|nm
court (law)|sąd|bíróság|teismas|mm
embassy|ambasada|nagykövetség|ambasada|ff
town hall|ratusz|városháza|rotušė|mf
toilet (public)|toaleta publiczna|nyilvános vécé|viešasis tualetas|fm
entrance|wejście|bejárat|įėjimas|nm
exit|wyjście|kijárat|išėjimas|nm
corner|róg|utcasarok|kampas|mm
pavement|chodnik|járda|šaligatvis|mm
crossing|skrzyżowanie|kereszteződés|sankryža|nf
traffic light|sygnalizacja|közlekedési lámpa|šviesoforas|fm
address|adres|cím|adresas|mm`,
"Places & travel": `
travel / trip|wycieczka|kirándulás|ekskursija|ff
tourist|turysta|turista|turistas|mm
border|granica|határ|siena (valstybės)|ff
luggage|bagaż|poggyász|bagažas|mm
platform|peron|peron|peronas|mm
stop (bus)|przystanek|megálló|stotelė|mf
taxi|taksówka|taxi|taksi|fm
tram|tramwaj|villamos|tramvajus|mm
metro|metro|metró|metro|nm
lorry / truck|ciężarówka|teherautó|sunkvežimis|fm
motorcycle|motocykl|motorkerékpár|motociklas|mm
ship|statek|hajó|laivas|mm
port|port|kikötő|uostas|mm
rail|tor|vágány|bėgiai|mM
engine|silnik|motor|variklis|mm
wheel|koło|kerék|ratas|nm
petrol|benzyna|benzin|benzinas|fm
highway|autostrada|autópálya|greitkelis|fm
flight|lot|repülőjárat|skrydis|mm
arrival|przyjazd|érkezés|atvykimas|mm
departure|odjazd|indulás|išvykimas|mm
reservation|rezerwacja|foglalás|rezervacija|ff
reception|recepcja|recepció|registratūra|ff
tent|namiot|sátor|palapinė|mf
camp|obóz|tábor|stovykla|mf
direction|kierunek|irány|kryptis|mf
north|północ|észak|šiaurė|ff
south|południe|dél|pietūs (šalis)|nM
east|wschód|kelet|rytai|mM
west|zachód|nyugat|vakarai|mM
straight ahead|prosto|egyenesen|tiesiai
here|tutaj|itt|čia
there|tam|ott|ten`,
"School & work": `
class (group)|klasa|osztály|klasė|ff
pupil|uczeń|tanuló|mokinys|mm
professor|profesor|professzor|profesorius|mm
exam|egzamin|vizsga|egzaminas|mm
test (quiz)|sprawdzian|dolgozat|testas|mm
grade (mark)|ocena|osztályzat|pažymys|fm
homework|zadanie domowe|házi feladat|namų darbai|nM
task|zadanie|feladat|užduotis|nf
exercise|ćwiczenie|gyakorlat|pratimas|nm
mistake|błąd|hiba|klaida|mf
page|strona|oldal|puslapis|fm
letter (of alphabet)|litera|betű|raidė|ff
alphabet|alfabet|ábécé|abėcėlė|mf
story|opowieść|történet|pasakojimas|fm
poem|wiersz|vers|eilėraštis|mm
newspaper|gazeta|újság|laikraštis|fm
magazine|czasopismo|folyóirat|žurnalas|nm
blackboard|tablica|tábla|lenta|ff
chalk|kreda|kréta|kreida|ff
eraser|gumka|radír|trintukas|fm
ruler|linijka|vonalzó|liniuotė|ff
scissors|nożyczki|olló|žirklės|pF
glue|klej|ragasztó|klijai|mM
science|nauka|tudomány|mokslas|fm
mathematics|matematyka|matematika|matematika|ff
history|historia|történelem|istorija|ff
geography|geografia|földrajz|geografija|ff
biology|biologia|biológia|biologija|ff
physics|fizyka|fizika|fizika|ff
chemistry|chemia|kémia|chemija|ff
art|sztuka|művészet|menas|fm
work (labour)|praca|munka|darbas|fm
company|firma|cég|įmonė|ff
meeting|spotkanie|találkozó|susitikimas|nm
salary|pensja|fizetés|alga|ff
contract|umowa|szerződés|sutartis|ff
holiday (vacation)|urlop|szabadság|atostogos|mF
holiday (festive day)|święto|ünnep|šventė|nf
money|pieniądze|pénz|pinigai|pM
coin|moneta|érme|moneta|ff
price|cena|ár|kaina|ff
business|biznes|üzlet|verslas|mm
customer|klient|vásárló|klientas|mm
project|projekt|projekt|projektas|mm
idea|pomysł|ötlet|idėja|mf
problem|problem|probléma|problema|mf
reason|powód|ok|priežastis|mf
example|przykład|példa|pavyzdys|mm
meaning|znaczenie|jelentés|reikšmė|nf
thing|rzecz|dolog|daiktas|fm
number|liczba|szám|skaičius|fm
half|połowa|fél|pusė|ff
piece|kawałek|darab|gabalas|mm
part|część|rész|dalis|ff
whole|całość|egész|visuma|ff
beginning|początek|kezdet|pradžia|mf
end|koniec|vég|pabaiga|mf`,
"Technology": `
internet|internet|internet|internetas|mm
screen|ekran|képernyő|ekranas|mm
keyboard|klawiatura|billentyűzet|klaviatūra|ff
computer mouse|myszka|számítógépes egér|pelytė|ff
file|plik|fájl|failas|mm
password|hasło|jelszó|slaptažodis|nm
message|wiadomość|üzenet|žinutė|ff
email|e-mail|e-mail|elektroninis laiškas|mm
website|strona internetowa|weboldal|svetainė (internete)|ff
camera|aparat|fényképezőgép|fotoaparatas|mm
photograph|zdjęcie|fénykép|nuotrauka|nf
television|telewizor|televízió|televizorius|mm
radio|radio|rádió|radijas|nm
battery|bateria|elem|baterija|ff
charger|ładowarka|töltő|įkroviklis|fm
headphones|słuchawki|fülhallgató|ausinės|pF
printer|drukarka|nyomtató|spausdintuvas|fm
network|sieć|hálózat|tinklas|fm
program|program|program|programa|mf
news|wiadomości|hírek|naujienos|pF`,
"Hobbies & sport": `
hobby|hobby|hobbi|pomėgis|nm
sport|sport|sport|sportas|mm
football (soccer)|piłka nożna|futball|futbolas|fm
basketball|koszykówka|kosárlabda|krepšinis|fm
volleyball|siatkówka|röplabda|tinklinis|fm
tennis|tenis|tenisz|tenisas|mm
chess|szachy|sakk|šachmatai|pM
swimming|pływanie|úszás|plaukimas|nm
skiing|narciarstwo|síelés|slidinėjimas|nm
skates|łyżwy|korcsolya|pačiūžos|pF
skis|narty|sílécek|slidės|pF
team|drużyna|csapat|komanda|ff
player|gracz|játékos|žaidėjas|mm
match (game)|mecz|mérkőzés|rungtynės|mF
competition|zawody|verseny|varžybos|pF
victory|zwycięstwo|győzelem|pergalė|nf
dance|taniec|tánc|šokis|mm
concert|koncert|koncert|koncertas|mm
film|film|film|filmas|mm
guitar|gitara|gitár|gitara|ff
piano|fortepian|zongora|pianinas|mm
violin|skrzypce|hegedű|smuikas|pm
drum|bęben|dob|būgnas|mm
painting (picture)|obraz|festmény|paveikslas|mm
party|impreza|buli|vakarėlis|fm
gift|prezent|ajándék|dovana|mf
walk (stroll)|spacer|séta|pasivaikščiojimas|mm
fishing|wędkarstwo|horgászat|žvejyba|nf
hunting|polowanie|vadászat|medžioklė|nf`,
"Feelings & ideas": `
feeling|uczucie|érzés|jausmas|nm
love (noun)|miłość|szerelem|meilė|ff
joy|radość|öröm|džiaugsmas|fm
sadness|smutek|szomorúság|liūdesys|mm
fear|strach|félelem|baimė|mf
anger|gniew|harag|pyktis|mm
hope|nadzieja|remény|viltis|ff
dream|sen|álom|sapnas|mm
goal (aim)|cel|cél|tikslas|mm
happiness|szczęście|boldogság|laimė|nf
peace|pokój|béke|taika|mf
war|wojna|háború|karas|fm
freedom|wolność|szabadság (szabad lét)|laisvė|ff
truth|prawda|igazság|tiesa|ff
lie (untruth)|kłamstwo|hazugság|melas|nm
life|życie|élet|gyvenimas|nm
death|śmierć|halál|mirtis|ff
time|czas|idő|laikas|mm
memory|pamięć|emlékezet|atmintis|ff
friendship|przyjaźń|barátság|draugystė|ff
luck|powodzenie|szerencse|sėkmė|nf
voice|głos|hang (emberi)|balsas|mm
sound|dźwięk|hang (zaj)|garsas|mm
silence|cisza|csend|tyla|ff
noise|hałas|zaj|triukšmas|mm
smell|zapach|illat|kvapas|mm
taste|smak|íz|skonis|mm
colour|kolor|szín|spalva|mf
shape|kształt|alak|forma|mf
size|rozmiar|méret|dydis|mm
weight|waga|súly|svoris|fm
speed|prędkość|sebesség|greitis|fm
age|wiek|életkor|amžius|mm
culture|kultura|kultúra|kultūra|ff
religion|religia|vallás|religija|ff
law|prawo|törvény|įstatymas|nm
government|rząd|kormány|vyriausybė|mf
society|społeczeństwo|társadalom|visuomenė|nf
help (noun)|pomoc|segítség|pagalba|ff
advice|rada|tanács|patarimas|fm
secret|sekret|titok|paslaptis|mf
surprise|niespodzianka|meglepetés|staigmena|ff`,
"Calendar": `
January|styczeń|január|sausis|mm
February|luty|február|vasaris|mm
March|marzec|március|kovas|mm
April|kwiecień|április|balandis (mėnuo)|mm
May|maj|május|gegužė|mf
June|czerwiec|június|birželis|mm
July|lipiec|július|liepa (mėnuo)|mf
August|sierpień|augusztus|rugpjūtis|mm
September|wrzesień|szeptember|rugsėjis|mm
October|październik|október|spalis|mm
November|listopad|november|lapkritis|mm
December|grudzień|december|gruodis|mm
weekend|weekend|hétvége|savaitgalis|mm
century|wiek (stulecie)|évszázad|šimtmetis|mm
date|data|dátum|data|ff
noon|południe (godzina)|dél (időpont)|vidurdienis|nm
midnight|północ (godzina)|éjfél|vidurnaktis|fm
night|noc|éjszaka|naktis|ff
afternoon|popołudnie|délután|popietė|nf
birthday|urodziny|születésnap|gimtadienis|pm
Christmas|Boże Narodzenie|karácsony|Kalėdos|nF
Easter|Wielkanoc|húsvét|Velykos|fF
the past|przeszłość|múlt|praeities laikas|fm
the future|przyszłość|jövő|ateitis|ff
the present time|teraźniejszość|jelen|dabartis|ff`,
"Numbers & calendar": `
zero|zero|nulla|nulis
eleven|jedenaście|tizenegy|vienuolika
twelve|dwanaście|tizenkettő|dvylika
thirteen|trzynaście|tizenhárom|trylika
fourteen|czternaście|tizennégy|keturiolika
fifteen|piętnaście|tizenöt|penkiolika
sixteen|szesnaście|tizenhat|šešiolika
seventeen|siedemnaście|tizenhét|septyniolika
eighteen|osiemnaście|tizennyolc|aštuoniolika
nineteen|dziewiętnaście|tizenkilenc|devyniolika
twenty|dwadzieścia|húsz|dvidešimt
thirty|trzydzieści|harminc|trisdešimt
forty|czterdzieści|negyven|keturiasdešimt
fifty|pięćdziesiąt|ötven|penkiasdešimt
sixty|sześćdziesiąt|hatvan|šešiasdešimt
seventy|siedemdziesiąt|hetven|septyniasdešimt
eighty|osiemdziesiąt|nyolcvan|aštuoniasdešimt
ninety|dziewięćdziesiąt|kilencven|devyniasdešimt
one hundred|sto|száz|šimtas
one thousand|tysiąc|ezer|tūkstantis
first|pierwszy|első|pirmas
second (2nd)|drugi|második|antras
third|trzeci|harmadik|trečias
fourth|czwarty|negyedik|ketvirtas
fifth|piąty|ötödik|penktas
last|ostatni|utolsó|paskutinis`,
"More verbs": `
to do / make|robić|csinálni|daryti
to know (a fact)|wiedzieć|tudni|žinoti
to know (someone)|znać|ismerni|pažinti
to want|chcieć|akarni|norėti
to be able (can)|móc|képesnek lenni|galėti
to have to (must)|musieć|kelleni|privalėti
to like|lubić|kedvelni|mėgti
to think|myśleć|gondolkodni|galvoti
to say|powiedzieć|mondani|sakyti
to tell (a story)|opowiadać|mesélni|pasakoti
to take|brać|venni|imti
to bring|przynosić|hozni|atnešti
to carry|nosić|vinni|nešti
to put|kłaść|tenni|dėti
to hold|trzymać|tartani|laikyti
to throw|rzucać|dobni|mesti
to catch|łapać|elkapni|gaudyti
to begin|zaczynać|kezdeni|pradėti
to finish|kończyć|befejezni|baigti
to continue|kontynuować|folytatni|tęsti
to stop|zatrzymać się|megállni|sustoti
to return|wracać|visszatérni|grįžti
to arrive|przyjeżdżać|megérkezni|atvykti
to leave (depart)|wyjeżdżać|elutazni|išvykti
to enter|wchodzić|belépni|įeiti
to go out|wychodzić|kimenni|išeiti
to travel|podróżować|utazni|keliauti
to drive|prowadzić samochód|vezetni|vairuoti
to fly|latać|repülni|skristi
to jump|skakać|ugrani|šokinėti
to climb|wspinać się|mászni|lipti
to fall|padać|esni|kristi
to lie (recline)|leżeć|feküdni|gulėti
to get up|wstawać|felkelni|keltis
to wake up|budzić się|felébredni|pabusti
to wash|myć|mosni|plauti
to clean|sprzątać|takarítani|tvarkyti
to dress|ubierać się|öltözködni|rengtis
to bake|piec|sütni|kepti
to cut|kroić|vágni|pjaustyti
to taste|smakować|megkóstolni|ragauti
to sell|sprzedawać|eladni|parduoti
to cost|kosztować|kerülni (valamennyibe)|kainuoti
to count|liczyć|számolni|skaičiuoti
to draw|rysować|rajzolni|piešti
to paint|malować|festeni|tapyti
to play|grać|játszani|žaisti
to laugh|śmiać się|nevetni|juoktis
to cry|płakać|sírni|verkti
to smile|uśmiechać się|mosolyogni|šypsotis
to shout|krzyczeć|kiabálni|šaukti
to whisper|szeptać|suttogni|šnabždėti
to hear|słyszeć|hallani|girdėti
to watch|oglądać|nézni|žiūrėti
to look for|szukać|keresni|ieškoti
to lose|gubić|elveszíteni|pamesti
to win|wygrywać|nyerni|laimėti
to send|wysyłać|küldeni|siųsti
to receive|otrzymywać|kapni|gauti
to show|pokazywać|mutatni|rodyti
to explain|wyjaśniać|magyarázni|aiškinti
to teach|uczyć|tanítani|mokyti
to study|studiować|egyetemre járni|studijuoti
to repeat|powtarzać|ismételni|kartoti
to translate|tłumaczyć|fordítani|versti
to choose|wybierać|választani|rinktis
to decide|decydować|dönteni|nuspręsti
to try|próbować|megpróbálni|bandyti
to use|używać|használni|naudoti
to need|potrzebować|szüksége van|reikėti
to hope|mieć nadzieję|remélni|tikėtis
to believe|wierzyć|hinni|tikėti
to feel|czuć|érezni|jausti
to hate|nienawidzić|utálni|nekęsti
to miss (someone)|tęsknić|hiányozni|ilgėtis
to meet|spotykać|találkozni|susitikti
to visit|odwiedzać|meglátogatni|aplankyti
to invite|zapraszać|meghívni|kviesti
to thank|dziękować|megköszönni|dėkoti
to promise|obiecywać|megígérni|žadėti
to smoke|palić|dohányozni|rūkyti
to breathe|oddychać|lélegezni|kvėpuoti
to grow|rosnąć|nőni|augti
to die|umierać|meghalni|mirti
to be born|urodzić się|születni|gimti
to build|budować|építeni|statyti
to repair|naprawiać|megjavítani|taisyti
to break|łamać|eltörni|laužyti
to pull|ciągnąć|húzni|traukti
to push|pchać|tolni|stumti
to hug|przytulać|megölelni|apkabinti
to kiss|całować|megcsókolni|bučiuoti
to change|zmieniać|megváltoztatni|keisti
to save (rescue)|ratować|megmenteni|gelbėti
to collect|zbierać|gyűjteni|rinkti
to share|dzielić|megosztani|dalintis
to rest|odpoczywać|pihenni|ilsėtis
to hurry|śpieszyć się|sietni|skubėti
to be late|spóźniać się|késni|vėluoti`,
"Describing things": `
long|długi|hosszú|ilgas
short|krótki|rövid|trumpas
tall|wysoki|magas|aukštas
low|niski|alacsony|žemas
wide|szeroki|széles|platus
narrow|wąski|keskeny|siauras
thick|gruby|vastag|storas
thin|cienki|vékony|plonas
heavy|ciężki|nehéz|sunkus
light (not heavy)|lekki|könnyű|lengvas
young|młody|fiatal|jaunas
clean|czysty|tiszta|švarus
dirty|brudny|piszkos|purvinas
full|pełny|teli|pilnas
empty|pusty|üres|tuščias
open (adjective)|otwarty|nyitott|atviras
closed|zamknięty|zárt|uždaras
dry|suchy|száraz|sausas
wet|mokry|nedves|šlapias
soft|miękki|puha|minkštas
hard (not soft)|twardy|kemény|kietas
sharp|ostry|éles|aštrus
sweet|słodki|édes|saldus
sour|kwaśny|savanyú|rūgštus
bitter|gorzki|keserű|kartus
salty|słony|sós|sūrus
tasty|smaczny|finom|skanus
fresh|świeży|friss|šviežias
raw|surowy|nyers|žalias (nevirtas)
ripe|dojrzały|érett|prinokęs
rich|bogaty|gazdag|turtingas
poor|biedny|szegény|vargšas
expensive|drogi|drága|brangus
cheap|tani|olcsó|pigus
strong|silny|erős|stiprus
weak|słaby|gyenge|silpnas
loud|głośny|hangos|garsus
quiet|cichy|csendes|tylus
bright|jasny|világos|šviesus
dark|ciemny|sötét|tamsus
deep|głęboki|mély|gilus
shallow|płytki|sekély|seklus
round|okrągły|kerek|apvalus
straight|prosty|egyenes|tiesus
right (correct)|poprawny|helyes|teisingas
wrong|błędny|téves|neteisingas
important|ważny|fontos|svarbus
interesting|ciekawy|érdekes|įdomus
boring|nudny|unalmas|nuobodus
funny|śmieszny|vicces|juokingas
serious|poważny|komoly|rimtas
kind (nice)|miły|kedves|malonus
angry|zły na kogoś|mérges|piktas
sad|smutny|szomorú|liūdnas
cheerful|wesoły|vidám|linksmas
calm|spokojny|nyugodt|ramus
brave|odważny|bátor|drąsus
shy|nieśmiały|félénk|drovus
clever|mądry|okos|protingas
stupid|głupi|buta|kvailas
lazy|leniwy|lusta|tingus
hardworking|pracowity|szorgalmas|darbštus
polite|uprzejmy|udvarias|mandagus
rude|niegrzeczny|udvariatlan|nemandagus
famous|sławny|híres|garsus (žinomas)
free (no cost)|darmowy|ingyenes|nemokamas
busy|zajęty|elfoglalt|užsiėmęs
ready|gotowy|kész|pasiruošęs
dangerous|niebezpieczny|veszélyes|pavojingas
safe|bezpieczny|biztonságos|saugus
possible|możliwy|lehetséges|įmanomas
necessary|potrzebny|szükséges|reikalingas
whole (entire)|cały|teljes|visas
same|taki sam|ugyanolyan|toks pat
different|inny|más|kitoks
strange|dziwny|furcsa|keistas
ordinary|zwykły|átlagos|paprastas
favourite|ulubiony|kedvenc|mėgstamas
true|prawdziwy|igaz|tikras
yellow|żółty|sárga|geltonas
golden|złoty|aranyszínű|auksinis
colourful|kolorowy|színes|spalvotas`,
"Little words": `
I|ja|én|aš
you (singular)|ty|te|tu
he|on|ő (férfi)|jis
she|ona|ő (nő)|ji
we|my|mi (mi vagyunk)|mes
you (plural)|wy|ti|jūs
they|oni|ők|jie
my|mój|az én|mano
your|twój|a te|tavo
our|nasz|a mi|mūsų
this|ten|ez|šis
that|tamten|az|tas
and|i|és|ir
or|albo|vagy|arba
but|ale|de|bet
because|ponieważ|mert|nes
if|jeśli|ha|jeigu
with|z|együtt|su
without|bez|nélkül|be
very|bardzo|nagyon|labai
too / also|też|is|irgi
only|tylko|csak|tik
already|już|már|jau
still|nadal|még|dar
always|zawsze|mindig|visada
never|nigdy|soha|niekada
often|często|gyakran|dažnai
sometimes|czasami|néha|kartais
rarely|rzadko|ritkán|retai
soon|wkrótce|hamarosan|netrukus
later|później|később|vėliau
early|wcześnie|korán|anksti
late|późno|későn|vėlai
again|znowu|újra|vėl
together|razem|közösen|kartu
alone|sam|egyedül|vienas pats
a lot|dużo|sok|daug
a little|mało|kevés|mažai
more|więcej|több|daugiau
less|mniej|kevesebb|mažiau
enough|dość|elég|gana
maybe|może|talán|galbūt
of course|oczywiście|természetesen|žinoma
everything|wszystko|minden|viskas
nothing|nic|semmi|nieko
something|coś|valami|kažkas
someone|ktoś|valaki|kažkas (žmogus)
nobody|nikt|senki|niekas
everywhere|wszędzie|mindenhol|visur
inside|wewnątrz|bent|viduje
outside|na zewnątrz|kint|lauke
up|w górę|fel|aukštyn
down|w dół|le|žemyn
before|przed|előtt|prieš
after|po|után|po
between|między|között|tarp
under|pod|alatt|po apačia
above|nad|felett|virš
which?|który?|melyik?|kuris?
whose?|czyj?|kié?|kieno?`,
"Countries & languages": `
Poland|Polska|Lengyelország|Lenkija|ff
Hungary|Węgry|Magyarország|Vengrija|pf
Lithuania|Litwa|Litvánia|Lietuva|ff
England|Anglia|Anglia|Anglija|ff
Germany|Niemcy|Németország|Vokietija|pf
France|Francja|Franciaország|Prancūzija|ff
Italy|Włochy|Olaszország|Italija|pf
Spain|Hiszpania|Spanyolország|Ispanija|ff
Russia|Rosja|Oroszország|Rusija|ff
Ukraine|Ukraina|Ukrajna|Ukraina|ff
Latvia|Łotwa|Lettország|Latvija|ff
Austria|Austria|Ausztria|Austrija|ff
China|Chiny|Kína|Kinija|pf
Japan|Japonia|Japán|Japonija|ff
America|Ameryka|Amerika|Amerika|ff
Europe|Europa|Európa|Europa|ff
English (language)|język angielski|angol nyelv|anglų kalba|mf
Polish (language)|język polski|lengyel nyelv|lenkų kalba|mf
Hungarian (language)|język węgierski|magyar nyelv|vengrų kalba|mf
Lithuanian (language)|język litewski|litván nyelv|lietuvių kalba|mf
German (language)|język niemiecki|német nyelv|vokiečių kalba|mf
French (language)|język francuski|francia nyelv|prancūzų kalba|mf`,
"Useful phrases": `
What is your name?|Jak masz na imię?|Hogy hívnak?|Koks tavo vardas?
My name is Anna.|Mam na imię Anna.|Annának hívnak.|Mano vardas Ona.
How are you?|Jak się masz?|Hogy vagy?|Kaip sekasi?
I am fine, thank you.|Dobrze, dziękuję.|Jól vagyok, köszönöm.|Ačiū, gerai.
Nice to meet you.|Miło mi cię poznać.|Örülök, hogy találkoztunk.|Malonu susipažinti.
Where are you from?|Skąd jesteś?|Honnan jöttél?|Iš kur tu esi?
I am learning.|Uczę się.|Tanulok.|Aš mokausi.
Can you help me?|Czy możesz mi pomóc?|Tudsz segíteni?|Ar gali man padėti?
I would like a coffee.|Chciałbym kawę.|Szeretnék egy kávét.|Norėčiau kavos.
The bill, please.|Poproszę rachunek.|A számlát kérem.|Prašau sąskaitą.
What time is it?|Która jest godzina?|Hány óra van?|Kiek dabar valandų?
See you later.|Do zobaczenia.|Viszlát később.|Iki pasimatymo.
Good night.|Dobranoc.|Jó éjszakát.|Labanakt.
Have a nice day.|Miłego dnia.|Szép napot.|Geros dienos.
Happy birthday!|Wszystkiego najlepszego!|Boldog születésnapot!|Su gimtadieniu!
Enjoy your meal!|Smacznego!|Jó étvágyat!|Skanaus!
Cheers!|Na zdrowie!|Egészségedre!|Į sveikatą!
I love you.|Kocham cię.|Szeretlek.|Aš tave myliu.
I am hungry.|Jestem głodny.|Éhes vagyok.|Aš alkanas.
I am tired.|Jestem zmęczony.|Fáradt vagyok.|Aš pavargęs.
I am lost.|Zgubiłem się.|Eltévedtem.|Aš pasiklydau.
No problem.|Nie ma sprawy.|Semmi gond.|Jokių problemų.
You're welcome.|Nie ma za co.|Szívesen.|Nėra už ką.
Wait a moment.|Chwileczkę.|Várj egy pillanatot.|Palauk minutę.`
};

// Genders for the nouns that ship in vocabulary.js.
const coreGenders = `
family:ff mother:ff father:mm sister:ff brother:mm child:nm woman:ff man:mm friend (male):mm friend (female):ff name:nm
bread:mf cheese:mm egg:nm apple:nm potato:mf soup:ff meat:nf fish:ff rice:mM sugar:mm
water:fm coffee:ff tea:ff milk:nm juice:mF beer:nm wine:nm
house / home:mm apartment:nm room:mm kitchen:ff bathroom:fm table:mm chair:nf bed:nf door:pF window:nm key:mm
city:nm street:ff shop:mf station:mf bus:mm train:mm car:mm ticket:mm hotel:mm restaurant:fm
morning:nm evening:mm day:mf week:mf sun:nf rain:mm doctor:mm head:ff hand:ff eye:nf
shirt:fM trousers:pF shoe:mm coat:mm dress:ff socks:pF hat / cap:ff jacket:ff bag:fm umbrella:mm
book:ff pen:mm notebook:mm paper:mm school:ff teacher:mm student:mm computer:mm phone:mm office:nm
park:mm library:ff hospital:mf pharmacy:ff airport:nm market:mm bank:mm museum:nm bridge:mm square (town):mf
nose:mf foot:ff heart:nf stomach:mm medicine:mm pain:mm headache:mm
grandmother:ff grandfather:mm parents:pM daughter:ff son:mm wife:ff husband:mm neighbor:mm
butter:nm salt:ff pepper (seasoning):mM onion:fm garlic:mm carrot:ff tomato:mm cucumber:mm banana:mm strawberry:ff honey:mm
breakfast:nM lunch:mM dinner:ff
wall:ff floor:fF roof:mm garden:mm lamp:ff mirror:nm shower:mm towel:mm soap:nm plate:mf spoon:fm fork:mf knife:mm cup:fm glass (drinking vessel):ff
horse:mm cow:ff pig:ff sheep:ff goat:ff rabbit:mm mouse:ff bear:mm wolf:mm fox:mf butterfly:mm bee:ff ant:ff
forest:mm tree:nm flower:mf grass:ff leaf:mm river:ff lake:nm sea:nf mountain:fm island:ff sky:nm star:ff moon:mm earth:ff fire:mf
skirt:fm sock:ff glove:ff scarf:mm belt:mm church:mf post office:fm theater:mm cinema:nm university:mm police:ff
bicycle:mm airplane:mm boat:ff road:fm map:fm passport:mm
arm:nf finger:mm tooth:mm mouth:pf ear:nf hair:pM back (body):pf nurse:ff
Monday:mm Tuesday:mm Wednesday:fm Thursday:mm Friday:mm Saturday:fm Sunday:fm month:mm year:mM hour:ff minute:ff second (time):ff
pencil:mm letter (mail):mm question:nm answer:fm language:mf word:nm sentence:nm lesson:ff
snow:mm wind:mm cloud:fm spring:fm summer:nf autumn:fm winter:ff weather:fm
boots:pM sweater:mm pocket:ff stairs:pM ceiling:mF sofa:ff pillow:ff blanket:mf
chocolate:fm cake:nm flour:fM oil:mm lemon:ff pear:ff duck:ff chicken:mm frog:ff spider:mm snake:mf deer:mm
suitcase:fm journey:ff airport terminal:mm stone:mm sand:mm ice:mm storm:ff fog:fm rainbow:ff
calendar:mm dictionary:mm picture:mm music:ff song:ff game:fm`;

const vocabulary = window.PLC_VOCABULARY;
const genders = {};
for (const [, english, code] of coreGenders.matchAll(/\s*([^:\n]+?):([mfnpMF]{2})(?=\s|$)/g)) genders[english] = code;
const known = new Set(vocabulary.map(row => row[1].toLowerCase()));
for (const [category, block] of Object.entries(extra)) {
  for (const line of block.trim().split("\n")) {
    const [english, pl, hu, lt, code] = line.split("|");
    if (known.has(english.toLowerCase())) continue;
    known.add(english.toLowerCase());
    vocabulary.push([category, english, pl, hu, lt]);
    if (code) genders[english] = code;
  }
}
window.PLC_NOUN_GENDERS = genders;

// Inflected noun forms used in lessons and examples, mapped to their dictionary form.
window.PLC_NOUN_FORMS = {
  pl: Object.fromEntries("kawy:kawa kawę:kawa wody:woda wodę:woda książki:książka książkę:książka domu:dom szkole:szkoła kawiarni:kawiarnia mieście:miasto anno:Anna panie:pan przyjacielu:przyjaciel przyjacielowi:przyjaciel przyjacielem:przyjaciel kobiecie:kobieta mamie:mama długopisem:długopis nauczycielką:nauczycielka".split(" ").map(pair => pair.split(":"))),
  lt: Object.fromEntries("knygą:knyga knygos:knyga kavą:kava kavos:kava vandenį:vanduo vandens:vanduo mieste:miestas draugo:draugas draugui:draugas draugą:draugas draugu:draugas drauge:draugas draugei:draugė mamai:mama mokytoja:mokytoja rašikliu:rašiklis namuose:namai mokykloje:mokykla kavinėje:kavinė".split(" ").map(pair => pair.split(":"))),
  hu: Object.fromEntries("kávét:kávé könyvet:könyv könyvem:könyv könyvemet:könyv vizet:víz kenyeret:kenyér házban:ház házba:ház házból:ház kertben:kert kertbe:kert kertből:kert iskolában:iskola kávézóban:kávézó férfinak:férfi nőnek:nő gyereknek:gyerek barátnak:barát baráttal:barát asztalon:asztal asztalra:asztal asztalról:asztal háznál:ház házhoz:ház háztól:ház kézzel:kéz".split(" ").map(pair => pair.split(":")))
};
// Lesson nouns that have no vocabulary row of their own.
window.PLC_EXTRA_NOUNS = {
  pl: {anna:"f", pan:"m", mama:"f", nauczycielka:"f", kawiarnia:"f"},
  lt: {mama:"f", mokytoja:"f", draugė:"f", rašiklis:"m", namai:"M", kavinė:"f"},
  hu: {kert:"-", kávézó:"-", iskola:"-"}
};
})();
