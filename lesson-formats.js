/* Carefully chosen images and sentence examples; not every vocabulary item is picturable. */
window.PLC_PICTURES = {
  bread:"🍞", cheese:"🧀", egg:"🥚", apple:"🍎", potato:"🥔", soup:"🍲",
  meat:"🥩", fish:"🐟", rice:"🍚", water:"💧", coffee:"☕", tea:"🫖",
  milk:"🥛", juice:"🧃", beer:"🍺", wine:"🍷", bed:"🛏️",
  door:"🚪", key:"🔑", bus:"🚌", train:"🚆", car:"🚗", sun:"☀️", rain:"🌧️"
};
window.PLC_SENTENCE_WORKSHOPS = {
  pl: {
    sentence:"Kobieta czyta książkę.", book:"książka", form:"książkę",
    note:"Kobieta is the subject. Czyta means ‘reads’. Książka changes to książkę in the accusative because it is the direct object of czyta.",
    formPrompt:"Change książka (book) to the form used as the object: Kobieta czyta ___.",
    distractors:["mężczyzna", "pije"]
  },
  hu: {
    sentence:"A nő olvas egy könyvet.", book:"könyv", form:"könyvet",
    note:"A nő means ‘the woman’ and olvas means ‘reads’. The object könyv takes the accusative ending, becoming könyvet. Egy means ‘a’ here.",
    formPrompt:"Change könyv (book) to the object form: A nő olvas egy ___.",
    distractors:["férfi", "iszik"]
  },
  lt: {
    sentence:"Moteris skaito knygą.", book:"knyga", form:"knygą",
    note:"Moteris is the subject and skaito means ‘reads’. Knyga changes to knygą in the accusative because it is the direct object of skaito.",
    formPrompt:"Change knyga (book) to the object form: Moteris skaito ___.",
    distractors:["vyras", "geria"]
  }
};

function sentenceWorkshop(lang) {
  const data = window.PLC_SENTENCE_WORKSHOPS[lang];
  const english = "The woman reads a book.";
  return {
    title:"Build a sentence", subtitle:"Pictures, sentences & word forms", kind:"workshop",
    intro:"Meet a sentence, then build it, type it and discover why a word changes its form.",
    examples:[[data.sentence, english]],
    exercises:[],
    questions:[
      {type:"picture", direction:"Select the correct image", prompt:data.book, answer:"book", audioText:data.book,
        options:[["book","📖"],["bread","🍞"],["apple","🍎"],["milk","🥛"]]},
      {type:"bank", direction:"Build the English sentence", prompt:data.sentence, answer:english,
        audioText:data.sentence, distractors:["man","drinks"], explanation:data.note},
      {type:"bank", direction:"Build the sentence in your new language", prompt:english, answer:data.sentence,
        distractors:data.distractors, explanation:data.note},
      {type:"typing", direction:"Type the sentence in your new language", prompt:english, answer:data.sentence,
        audioText:data.sentence, explanation:data.note},
      {type:"case", direction:"Change the word form", prompt:data.formPrompt, answer:data.form,
        audioText:data.form, explanation:data.note}
    ]
  };
}
