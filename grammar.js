window.PLC_GRAMMAR = {
  pl: {
    gender: {
      title: "Polish has three grammatical genders",
      note: "Singular nouns are masculine, feminine, or neuter. Adjectives and past-tense forms often agree with gender. Endings are clues, not guarantees; learn each noun with its gender.",
      examples: [["ten dobry stół", "this good table · masculine"], ["ta dobra kawa", "this good coffee · feminine"], ["to dobre dziecko", "this good child · neuter"], ["czytałem / czytałam", "I read · masculine / feminine speaker"]]
    },
    cases: [
      ["Nominative", "mianownik", "kto? co?", "subject or naming", "kobieta czyta", "the woman reads"],
      ["Genitive", "dopełniacz", "kogo? czego?", "possession, quantity, and many negative constructions", "nie mam kawy", "I don't have coffee"],
      ["Dative", "celownik", "komu? czemu?", "recipient or beneficiary", "daję kobiecie kawę", "I give the woman coffee"],
      ["Accusative", "biernik", "kogo? co?", "direct object", "czytam książkę", "I read a book"],
      ["Instrumental", "narzędnik", "kim? czym?", "means, accompaniment, and some predicates", "piszę długopisem", "I write with a pen"],
      ["Locative", "miejscownik", "o kim? o czym?", "used after particular prepositions", "jestem w domu", "I am at home"],
      ["Vocative", "wołacz", "direct address", "addressing someone directly", "Anno!", "Anna!"]
    ],
    verbs: [
      {infinitive:"mówić", meaning:"to speak · present", rows:[["I","mówię"],["you · singular","mówisz"],["he / she","mówi"],["we","mówimy"],["you · plural","mówicie"],["they","mówią"]]},
      {infinitive:"czytać", meaning:"to read · past, masculine-personal forms", rows:[["I · masculine speaker","czytałem"],["you · masculine addressee","czytałeś"],["he","czytał"],["we · masculine-personal group","czytaliśmy"],["you · masculine-personal group","czytaliście"],["they · masculine-personal group","czytali"]]},
      {infinitive:"czytać", meaning:"to read · future imperfective", rows:[["I","będę czytać"],["you · singular","będziesz czytać"],["he / she","będzie czytać"],["we","będziemy czytać"],["you · plural","będziecie czytać"],["they","będą czytać"]]},
      {infinitive:"być", meaning:"to be · present", rows:[["I","jestem"],["you · singular","jesteś"],["he / she","jest"],["we","jesteśmy"],["you · plural","jesteście"],["they","są"]]}
    ],
    drills: [
      ["Accusative","I read a book.","czytam książkę"],["Genitive","I don't have water.","nie mam wody"],["Dative","I give the woman coffee.","daję kobiecie kawę"],["Instrumental","I write with a pen.","piszę długopisem"],["Locative","I am at home.","jestem w domu"],["Vocative","Anna!","anno"],
      ["Present · I speak","I speak.","mówię"],["Present · you speak (singular)","You speak.","mówisz"],["Present · we speak","We speak.","mówimy"],["Present · you speak (plural)","You all speak.","mówicie"],["Past · masculine speaker","I read (past, masculine speaker).","czytałem"],["Past · feminine speaker","I read (past, feminine speaker).","czytałam"],["Future","They will read.","będą czytać"],["Gender","this good coffee","ta dobra kawa"],["Gender","this good child","to dobre dziecko"]
    ],
    lessons: [
      {title:"Gender & agreement",icon:"🌷",color:"#f2e7ef",subtitle:"Masculine, feminine & neuter",intro:"Polish singular nouns have grammatical gender. Adjectives agree with the noun: dobry for masculine, dobra for feminine, dobre for neuter in these examples. Past-tense forms can also reflect the speaker's gender.",examples:[["dobry mężczyzna","a good man · masculine"],["dobra kobieta","a good woman · feminine"],["dobre dziecko","a good child · neuter"]],exercises:[["a good man","dobry mężczyzna"],["a good woman","dobra kobieta"],["a good child","dobre dziecko"],["this good coffee","ta dobra kawa"]]},
      {title:"Giving something to someone",icon:"🎁",color:"#e4efdf",subtitle:"The dative case · celownik",intro:"The dative often marks a recipient. Feminine kobieta becomes kobiecie; masculine przyjaciel becomes przyjacielowi. Learn each noun's pattern rather than relying on one ending.",examples:[["daję kobiecie książkę","I give the woman a book"],["pomagam przyjacielowi","I help a friend"],["dziękuję mamie","I thank my mother"]],exercises:[["I give the woman a book.","daję kobiecie książkę"],["I help a friend.","pomagam przyjacielowi"],["I thank my mother.","dziękuję mamie"]]},
      {title:"With a tool or a person",icon:"🖊️",color:"#e4edf7",subtitle:"The instrumental case · narzędnik",intro:"The instrumental can show the tool used or a companion after z. Noun endings vary by gender and pattern.",examples:[["piszę długopisem","I write with a pen"],["idę z przyjacielem","I am going with a friend"],["jestem nauczycielką","I am a teacher · feminine speaker"]],exercises:[["I write with a pen.","piszę długopisem"],["I am going with a friend.","idę z przyjacielem"],["I am a teacher (female speaker).","jestem nauczycielką"]]},
      {title:"Calling someone by name",icon:"📣",color:"#f7e6dc",subtitle:"The vocative case · wołacz",intro:"The vocative is used when speaking directly to someone. Names and nouns change in different ways; some common forms are short and worth learning as whole words.",examples:[["Anno!","Anna!"],["Panie!","Sir!"],["Przyjacielu!","Friend!"]],exercises:[["Anna!","anno"],["Sir!","panie"],["Friend!","przyjacielu"]]},
      {title:"Past forms & future aspect",icon:"⏳",color:"#f6edce",subtitle:"Speaker gender and completed actions",intro:"In the past tense, Polish first- and second-person singular forms vary with gender: czytałem (male speaker) and czytałam (female speaker). The future of an imperfective verb can use będę plus an infinitive; a perfective verb can describe a completed result with a one-word future form.",examples:[["wczoraj czytałem","I read yesterday · male speaker"],["wczoraj czytałam","I read yesterday · female speaker"],["będę czytać","I will read · ongoing / repeated"],["przeczytam całą książkę","I will read the whole book · completed"]],exercises:[["I read yesterday (male speaker).","wczoraj czytałem"],["I read yesterday (female speaker).","wczoraj czytałam"],["I will read (ongoing).","będę czytać"],["I will read the whole book (finish it).","przeczytam całą książkę"]]}
    ]
  },
  hu: {
    gender: {
      title: "Hungarian nouns do not have grammatical gender",
      note: "Nouns are not masculine, feminine, or neuter, and adjectives do not change to agree with noun gender. Focus instead on vowel harmony, suffixes, and the verb's indefinite vs. definite conjugation. Possession is often expressed with a possessive ending: könyvem (my book); to say 'I have a book', use nekem van egy könyvem.",
      examples: [["a nő", "the woman"], ["a férfi", "the man"], ["a gyerek", "the child"], ["nagy ház", "big house · adjective stays the same"], ["nekem van egy könyvem", "I have a book · literally, to-me there-is a book-of-mine"]]
    },
    cases: [
      ["Accusative", "-t", "direct object", "könyvet", "a book · object"],
      ["Inessive", "-ban / -ben", "inside / in", "házban", "in a house"],
      ["Illative", "-ba / -be", "movement into", "házba", "into a house"],
      ["Elative", "-ból / -ből", "movement out of", "házból", "out of a house"],
      ["Superessive", "-on / -en / -ön / -n", "on / at a surface or place", "asztalon", "on a table"],
      ["Sublative", "-ra / -re", "movement onto / to", "asztalra", "onto a table"],
      ["Delative", "-ról / -ről", "off / about", "asztalról", "off a table"],
      ["Adessive", "-nál / -nél", "at / by", "háznál", "at the house"],
      ["Allative", "-hoz / -hez / -höz", "toward / to", "házhoz", "to the house"],
      ["Ablative", "-tól / -től", "away from", "háztól", "from the house"],
      ["Dative", "-nak / -nek", "to / for", "barátnak", "to a friend"],
      ["Instrumental", "-val / -vel", "with / by means of", "baráttal", "with a friend"]
    ],
    verbs: [
      {infinitive:"olvasni", meaning:"to read · present, indefinite object", rows:[["I","olvasok"],["you · singular","olvasol"],["he / she","olvas"],["we","olvasunk"],["you · plural","olvastok"],["they","olvasnak"]]},
      {infinitive:"olvasni", meaning:"to read · present, definite object (e.g. the book)", rows:[["I","olvasom"],["you · singular","olvasod"],["he / she","olvassa"],["we","olvassuk"],["you · plural","olvassátok"],["they","olvassák"]]},
      {infinitive:"olvasni", meaning:"to read · past, indefinite object", rows:[["I","olvastam"],["you · singular","olvastál"],["he / she","olvasott"],["we","olvastunk"],["you · plural","olvastatok"],["they","olvastak"]]},
      {infinitive:"olvasni", meaning:"to read · future with fog", rows:[["I","olvasni fogok"],["you · singular","olvasni fogsz"],["he / she","olvasni fog"],["we","olvasni fogunk"],["you · plural","olvasni fogtok"],["they","olvasni fognak"]]}
    ],
    drills: [
      ["Accusative","a book (object)","könyvet"],["Inessive","in the house","házban"],["Illative","into the house","házba"],["Elative","out of the house","házból"],["Superessive","on the table","asztalon"],["Sublative","onto the table","asztalra"],["Dative","for a friend","barátnak"],["Instrumental","with a friend","baráttal"],
      ["Present · indefinite","I read.","olvasok"],["Present · definite","I read the book.","olvasom a könyvet"],["Past","They read.","olvastak"],["Future","We will read.","olvasni fogunk"],["Vowel harmony","in the garden","kertben"],["No grammatical gender","the big house","a nagy ház"],["Dative","to a woman","nőnek"]
    ],
    lessons: [
      {title:"No grammatical gender",icon:"🪴",color:"#e7eee1",subtitle:"Possession works differently",intro:"Hungarian nouns and adjectives do not have masculine, feminine, or neuter gender. Possession is commonly shown with a suffix: könyvem means 'my book'. Hungarian often expresses 'I have a book' as nekem van egy könyvem.",examples:[["a nő","the woman"],["a férfi","the man"],["nagy ház","big house · adjective does not change"],["nekem van egy könyvem","I have a book"]],exercises:[["the big house","a nagy ház"],["I have a book.","nekem van egy könyvem"],["my book","könyvem"]]},
      {title:"In, into & out of places",icon:"🏡",color:"#e7eee1",subtitle:"Three place suffixes",intro:"Hungarian distinguishes being inside a place, moving into it, and moving out. Vowel harmony chooses suffix variants: házban / házba / házból, but kertben / kertbe / kertből.",examples:[["házban","in a house"],["házba","into a house"],["házból","out of a house"],["kertben","in a garden"]],exercises:[["in a house","házban"],["into a house","házba"],["out of a house","házból"],["in a garden","kertben"],["into the garden","kertbe"]]},
      {title:"Two present-tense patterns",icon:"✏️",color:"#e4efdf",subtitle:"Indefinite & definite conjugation",intro:"Hungarian verbs use indefinite or definite conjugation depending partly on the object. Compare olvasok (I read / am reading) with olvasom a könyvet (I am reading the book). These are model forms; other verb classes differ.",examples:[["olvasok","I read · indefinite"],["olvasom a könyvet","I read the book · definite"],["olvasol","you read · indefinite"],["olvasod a könyvet","you read the book · definite"]],exercises:[["I read (indefinite).","olvasok"],["I read the book.","olvasom a könyvet"],["you read (indefinite).","olvasol"],["you read the book.","olvasod a könyvet"]]},
      {title:"Talking about the past & future",icon:"⏳",color:"#f6edce",subtitle:"Past marker & future with fog",intro:"The Hungarian past uses verb-specific forms marked with -t or -tt. A future meaning can use a present form with a time word, or fog plus an infinitive. Here are forms of olvasni (to read).",examples:[["tegnap olvastam","I read yesterday"],["tegnap olvasott","he / she read yesterday"],["olvasni fogok","I will read"],["olvasni fogunk","we will read"]],exercises:[["I read yesterday.","tegnap olvastam"],["he / she read yesterday.","tegnap olvasott"],["I will read.","olvasni fogok"],["we will read.","olvasni fogunk"]]},
      {title:"To someone & with someone",icon:"🤝",color:"#f2e7ef",subtitle:"Dative & instrumental suffixes",intro:"The dative -nak / -nek often means 'to' or 'for'. The instrumental -val / -vel means 'with'; its v assimilates to a final consonant, as in barát + val → baráttal.",examples:[["nőnek","to / for a woman"],["barátnak","to / for a friend"],["baráttal","with a friend"],["kézzel","by hand"]],exercises:[["to / for a woman","nőnek"],["to / for a friend","barátnak"],["with a friend","baráttal"],["by hand","kézzel"]]}
    ]
  },
  lt: {
    gender: {
      title: "Lithuanian nouns have grammatical gender",
      note: "Nouns are usually masculine or feminine. Adjectives agree with their noun in gender, number, and case. These are example forms; endings vary by declension.",
      examples: [["geras vyras", "a good man · masculine"], ["gera moteris", "a good woman · feminine"], ["geras vaikas", "a good child · masculine"], ["graži knyga", "a beautiful book · feminine"]]
    },
    cases: [
      ["Nominative", "vardininkas", "kas?", "subject or naming", "draugas skaito", "the friend reads"],
      ["Genitive", "kilmininkas", "ko?", "possession, quantity, and negation", "nėra draugo", "there is no friend"],
      ["Dative", "naudininkas", "kam?", "recipient or beneficiary", "duodu draugui knygą", "I give a book to a friend"],
      ["Accusative", "galininkas", "ką?", "direct object", "matau draugą", "I see a friend"],
      ["Instrumental", "įnagininkas", "kuo?", "means or accompaniment", "esu su draugu", "I am with a friend"],
      ["Locative", "vietininkas", "kur?", "location", "gyvenu mieste", "I live in the city"],
      ["Vocative", "šauksmininkas", "direct address", "addressing someone directly", "drauge!", "friend!"]
    ],
    verbs: [
      {infinitive:"kalbėti", meaning:"to speak · present", rows:[["I","kalbu"],["you · singular","kalbi"],["he / she","kalba"],["we","kalbame"],["you · plural","kalbate"],["they","kalba"]]},
      {infinitive:"kalbėti", meaning:"to speak · past", rows:[["I","kalbėjau"],["you · singular","kalbėjai"],["he / she","kalbėjo"],["we","kalbėjome"],["you · plural","kalbėjote"],["they","kalbėjo"]]},
      {infinitive:"kalbėti", meaning:"to speak · future", rows:[["I","kalbėsiu"],["you · singular","kalbėsi"],["he / she","kalbės"],["we","kalbėsime"],["you · plural","kalbėsite"],["they","kalbės"]]},
      {infinitive:"būti", meaning:"to be · present", rows:[["I","esu"],["you · singular","esi"],["he / she","yra"],["we","esame"],["you · plural","esate"],["they","yra"]]}
    ],
    drills: [
      ["Nominative","the friend reads","draugas skaito"],["Genitive","there is no friend","nėra draugo"],["Dative","to a friend","draugui"],["Accusative","I see a friend","matau draugą"],["Instrumental","with a friend","su draugu"],["Locative","in the city","mieste"],["Vocative","friend!","drauge"],
      ["Present · I speak","I speak.","kalbu"],["Present · you speak","You speak.","kalbi"],["Past · we speak","We spoke.","kalbėjome"],["Future · they speak","They will speak.","kalbės"],["Gender","a good woman","gera moteris"],["Gender","a good man","geras vyras"],["Future · I speak","I will speak.","kalbėsiu"]
    ],
    lessons: [
      {title:"Gender & adjective agreement",icon:"🌷",color:"#f2e7ef",subtitle:"Masculine and feminine forms",intro:"Lithuanian nouns are usually masculine or feminine. Adjectives agree with their noun in gender, number, and case. These nominative examples show two common singular patterns.",examples:[["geras vyras","a good man · masculine"],["gera moteris","a good woman · feminine"],["gražus miestas","a beautiful city · masculine"],["graži knyga","a beautiful book · feminine"]],exercises:[["a good man","geras vyras"],["a good woman","gera moteris"],["a beautiful city","gražus miestas"],["a beautiful book","graži knyga"]]},
      {title:"Giving something to someone",icon:"🎁",color:"#e4efdf",subtitle:"The dative case · naudininkas",intro:"The dative often marks the recipient or beneficiary. Notice the noun ending in draugas → draugui and the feminine form draugė → draugei.",examples:[["duodu draugui knygą","I give a book to a friend"],["padedu draugei","I help a female friend"],["rašau mamai","I write to my mother"]],exercises:[["to a friend (male)","draugui"],["to a female friend","draugei"],["I help a female friend.","padedu draugei"],["I write to my mother.","rašau mamai"]]},
      {title:"With tools & companions",icon:"🖊️",color:"#e4edf7",subtitle:"The instrumental case · įnagininkas",intro:"The instrumental can express a tool or a companion. The preposition su (with) takes the instrumental: su draugu. Noun endings depend on the declension.",examples:[["rašau rašikliu","I write with a pen"],["esu su draugu","I am with a friend"],["esu mokytoja","I am a teacher · feminine speaker"]],exercises:[["with a friend","su draugu"],["I write with a pen.","rašau rašikliu"],["I am a teacher (female speaker).","esu mokytoja"]]},
      {title:"The seven cases in practice",icon:"🧭",color:"#f6edce",subtitle:"One noun, many sentence roles",intro:"Lithuanian has seven cases. Follow draugas through common singular forms, and notice the practical locative mieste (in the city). These endings are useful models, not templates for every noun.",examples:[["draugas","friend · nominative"],["draugo","of a friend · genitive"],["draugui","to a friend · dative"],["draugą","friend · accusative"],["draugu","friend · instrumental form"],["mieste","in the city · locative"],["drauge!","friend! · vocative"]],exercises:[["friend (genitive)","draugo"],["to a friend (dative)","draugui"],["friend (accusative)","draugą"],["friend (instrumental form)","draugu"],["in the city (locative)","mieste"],["friend! (vocative)","drauge"]]},
      {title:"Past & future timelines",icon:"⏳",color:"#f7e8d8",subtitle:"Past and future forms",intro:"Lithuanian has present, past, and future verb forms. Here are six-person models for kalbėti (to speak); the third-person singular and plural forms happen to match for this verb.",examples:[["kalbėjau","I spoke"],["kalbėjome","we spoke"],["kalbėsiu","I will speak"],["kalbėsime","we will speak"]],exercises:[["I spoke.","kalbėjau"],["we spoke.","kalbėjome"],["I will speak.","kalbėsiu"],["we will speak.","kalbėsime"]]}
    ]
  }
};
