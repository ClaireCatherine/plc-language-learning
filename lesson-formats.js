/* Carefully chosen images and sentence examples; not every vocabulary item is picturable. */
window.PLC_PICTURES = {
  bread:"🍞", cheese:"🧀", egg:"🥚", apple:"🍎", potato:"🥔", soup:"🍲",
  meat:"🥩", fish:"🐟", rice:"🍚", water:"💧", coffee:"☕", tea:"🫖",
  milk:"🥛", juice:"🧃", beer:"🍺", wine:"🍷", bed:"🛏️",
  door:"🚪", key:"🔑", bus:"🚌", train:"🚆", car:"🚗", sun:"☀️", rain:"🌧️",
  horse:"🐴", cow:"🐮", pig:"🐷", sheep:"🐑", goat:"🐐", rabbit:"🐰",
  mouse:"🐭", bear:"🐻", wolf:"🐺", fox:"🦊", butterfly:"🦋", bee:"🐝",
  ant:"🐜", duck:"🦆", frog:"🐸", spider:"🕷️", snake:"🐍", dog:"🐶",
  cat:"🐱", bird:"🐦", owl:"🦉", penguin:"🐧", lion:"🦁", tiger:"🐯",
  elephant:"🐘", giraffe:"🦒", grapes:"🍇", watermelon:"🍉", pineapple:"🍍",
  coconut:"🥥", pumpkin:"🎃", eggplant:"🍆", mushroom:"🍄", cherry:"🍒",
  peach:"🍑", shirt:"👔", trousers:"👖", shoe:"👟", dress:"👗",
  socks:"🧦", umbrella:"☂️", scarf:"🧣", glove:"🧤", tie:"👔", backpack:"🎒",
  chair:"🪑", window:"🪟", lamp:"💡", shower:"🚿", soap:"🧼", spoon:"🥄",
  fork:"🍴", knife:"🔪", cup:"🥤", snow:"❄️", wind:"💨", cloud:"☁️",
  rainbow:"🌈", lightning:"⚡", bottle:"🍾", baby:"👶"
};
window.PLC_SENTENCE_WORKSHOPS = {
  pl: {
    sentence:"Mam kawę.", english:"I have coffee.", word:"kawa", form:"kawę",
    note:"Mam means ‘I have’. Kawa changes to kawę in the accusative because it is the direct object of mam.",
    formPrompt:"Change kawa (coffee) to the object form: Mam ___.",
    distractors:["wodę", "piję"]
  },
  hu: {
    sentence:"Kérek egy kávét.", english:"I would like a coffee.", word:"kávé", form:"kávét",
    note:"Kérek means ‘I would like’, and egy means ‘a’. The direct object kávé takes the accusative ending -t, becoming kávét.",
    formPrompt:"Change kávé (coffee) to the object form: Kérek egy ___.",
    distractors:["vizet", "iszom"]
  },
  lt: {
    sentence:"Perku kavą.", english:"I am buying coffee.", word:"kava", form:"kavą",
    note:"Perku means ‘I am buying’. Kava changes to kavą in the accusative because it is the direct object of perku.",
    formPrompt:"Change kava (coffee) to the object form: Perku ___.",
    distractors:["vandenį", "geriu"]
  }
};

function sentenceWorkshop(lang) {
  const data = window.PLC_SENTENCE_WORKSHOPS[lang];
  const english = data.english;
  return {
    title:"Build a sentence", subtitle:"Pictures, sentences & word forms", kind:"workshop",
    intro:"Meet a sentence, then build it, type it and discover why a word changes its form.",
    examples:[[data.sentence, english]],
    exercises:[],
    questions:[
      {type:"picture", direction:"Select the correct image", prompt:data.word, answer:"coffee", audioText:data.word,
        options:[["coffee","☕"],["bread","🍞"],["apple","🍎"],["milk","🥛"]]},
      {type:"bank", direction:"Build the English sentence", prompt:data.sentence, answer:english,
        audioText:data.sentence, distractors:["tea","water"], explanation:data.note},
      {type:"bank", direction:"Build the sentence in your new language", prompt:english, answer:data.sentence,
        distractors:data.distractors, explanation:data.note},
      {type:"typing", direction:"Type the sentence in your new language", prompt:english, answer:data.sentence,
        audioText:data.sentence, explanation:data.note},
      {type:"case", direction:"Change the word form", prompt:data.formPrompt, answer:data.form,
        audioText:data.form, explanation:data.note}
    ]
  };
}
