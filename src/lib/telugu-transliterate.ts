const COMMON_TELUGU_WORDS: Record<string, string> = {
  shiva: "శివ",
  siva: "శివ",
  teja: "తేజ",
  shivateja: "శివతేజ",
  sivateja: "శివతేజ",
  mala: "మాల",
  mahanadu: "మహానాడు",
  kumar: "కుమార్",
  raju: "రాజు",
  babu: "బాబు",
  rao: "రావు",
  naidu: "నాయుడు",
  reddy: "రెడ్డి",
  goud: "గౌడ్",
  yadav: "యాదవ్",
  sharma: "శర్మ",
  varma: "వర్మ",
  chennaiah: "చెన్నయ్య",
  venkateswarlu: "వెంకటేశ్వర్లు",
  ranjith: "రంజిత్",
  rambabu: "రాంబాబు",
  nagaraju: "నాగరాజు",
  koteswara: "కోటేశ్వర",
  srinivas: "శ్రీనివాస్",
  srinivasulu: "శ్రీనివాసులు",
  srinu: "శ్రీను",
  ramesh: "రమేష్",
  suresh: "సురేష్",
  mahesh: "మహేష్",
  rajesh: "రాజేష్",
  naresh: "నరేష్",
  venkatesh: "వెంకటేష్",
  ganesh: "గణేష్",
  lokesh: "లోకేష్",
  dinesh: "దినేష్",
  harish: "హరీష్",
  satish: "సతీష్",
  ravi: "రవి",
  kiran: "కిరణ్",
  vijay: "విజయ్",
  ajay: "అజయ్",
  sanjay: "సంజయ్",
  prakash: "ప్రకాష్",
  prasad: "ప్రసాద్",
  praveen: "ప్రవీణ్",
  naveen: "నవీన్",
  pavan: "పవన్",
  arjun: "అర్జున్",
  karthik: "కార్తిక్",
  chandra: "చంద్ర",
  krishna: "కృష్ణ",
  rama: "రామ",
  ramulu: "రాములు",
  mallaiah: "మల్లయ్య",
  yadaiah: "యాదయ్య",
  pullaiah: "పుల్లయ్య",
  swamy: "స్వామి",
  lakshmi: "లక్ష్మి",
  laxmi: "లక్ష్మి",
  anitha: "అనిత",
  anita: "అనిత",
  kavitha: "కవిత",
  kavita: "కవిత",
  sunitha: "సునిత",
  sunita: "సునిత",
  padma: "పద్మ",
  sarita: "సరిత",
  saritha: "సరిత",
  swapna: "స్వప్న",
  divya: "దివ్య",
  priya: "ప్రియా",
  harika: "హారిక",
  hyderabad: "హైదరాబాద్",
  secunderabad: "సికింద్రాబాద్",
  telangana: "తెలంగాణ",
  andhra: "ఆంధ్ర",
  pradesh: "ప్రదేశ్",
  vijayawada: "విజయవాడ",
  visakhapatnam: "విశాఖపట్నం",
  guntur: "గుంటూరు",
  tirupati: "తిరుపతి",
  kurnool: "కర్నూలు",
  nellore: "నెల్లూరు",
  warangal: "వరంగల్",
  karimnagar: "కరీంనగర్",
  khammam: "ఖమ్మం",
  nizamabad: "నిజామాబాద్",
  nalgonda: "నల్గొండ",
  adilabad: "ఆదిలాబాద్",
  medak: "మెదక్",
  siddipet: "సిద్దిపేట",
  rangareddy: "రంగారెడ్డి",
  banjara: "బంజారా",
  hills: "హిల్స్",
  nagar: "నగర్",
  colony: "కాలనీ",
  road: "రోడ్డు",
  street: "వీధి",
  village: "గ్రామం",
  mandal: "మండలం",
  district: "జిల్లా",
  sri: "శ్రీ",
  smt: "శ్రీమతి",
  mr: "శ్రీ",
  mrs: "శ్రీమతి",
  ms: "కుమారి",
  dr: "డా",
  kumari: "కుమారి",
  garu: "గారు",
};

const INITIAL_LETTER_TELUGU: Record<string, string> = {
  a: "ఎ",
  b: "బి",
  c: "సి",
  d: "డి",
  e: "ఇ",
  f: "ఎఫ్",
  g: "జి",
  h: "హెచ్",
  i: "ఐ",
  j: "జె",
  k: "కె",
  l: "ఎల్",
  m: "ఎం",
  n: "ఎన్",
  o: "ఒ",
  p: "పి",
  q: "క్యూ",
  r: "ఆర్",
  s: "ఎస్",
  t: "టి",
  u: "యు",
  v: "వి",
  w: "డబ్ల్యూ",
  x: "ఎక్స్",
  y: "వై",
  z: "జెడ్",
};

const INDEPENDENT_VOWELS: Array<[string, string]> = [
  ["aa", "ఆ"],
  ["ee", "ఈ"],
  ["ii", "ఈ"],
  ["oo", "ఊ"],
  ["uu", "ఊ"],
  ["ai", "ఐ"],
  ["au", "ఔ"],
  ["ou", "ఔ"],
  ["ae", "ఏ"],
  ["ea", "ఈ"],
  ["a", "అ"],
  ["i", "ఇ"],
  ["u", "ఉ"],
  ["e", "ఎ"],
  ["o", "ఒ"],
];

const VOWEL_SIGNS: Array<[string, string]> = [
  ["aa", "ా"],
  ["ee", "ీ"],
  ["ii", "ీ"],
  ["oo", "ూ"],
  ["uu", "ూ"],
  ["ai", "ై"],
  ["au", "ౌ"],
  ["ou", "ౌ"],
  ["ae", "ే"],
  ["ea", "ీ"],
  ["a", ""],
  ["i", "ి"],
  ["u", "ు"],
  ["e", "ే"],
  ["o", "ో"],
];

const CONSONANTS: Array<[string, string]> = [
  ["ksh", "క్ష"],
  ["chh", "ఛ"],
  ["sh", "శ"],
  ["ch", "చ"],
  ["th", "త"],
  ["dh", "ధ"],
  ["bh", "భ"],
  ["ph", "ఫ"],
  ["gh", "ఘ"],
  ["kh", "ఖ"],
  ["jh", "ఝ"],
  ["gn", "జ్ఞ"],
  ["gy", "జ్ఞ"],
  ["k", "క"],
  ["c", "క"],
  ["q", "క"],
  ["g", "గ"],
  ["j", "జ"],
  ["t", "ట"],
  ["d", "ద"],
  ["n", "న"],
  ["p", "ప"],
  ["f", "ఫ"],
  ["b", "బ"],
  ["m", "మ"],
  ["y", "య"],
  ["r", "ర"],
  ["l", "ల"],
  ["v", "వ"],
  ["w", "వ"],
  ["s", "స"],
  ["h", "హ"],
  ["z", "జ"],
  ["x", "క్స"],
];

const VIRAMA = "్";
const ANUSVARA = "ం";

function matchToken(
  input: string,
  pos: number,
  table: ReadonlyArray<[string, string]>,
): [string, string] | null {
  for (const [latin, telugu] of table) {
    if (input.startsWith(latin, pos)) {
      return [latin, telugu];
    }
  }
  return null;
}

function transliterateWord(rawWord: string): string {
  const lower = rawWord.toLowerCase();
  if (COMMON_TELUGU_WORDS[lower]) {
    return COMMON_TELUGU_WORDS[lower];
  }

  let out = "";
  let i = 0;

  while (i < lower.length) {
    const consonant = matchToken(lower, i, CONSONANTS);
    if (consonant) {
      const [cLatin, cTel] = consonant;

      if (
        (cLatin === "n" || cLatin === "m") &&
        i > 0 &&
        i + cLatin.length < lower.length
      ) {
        const nextCons = matchToken(lower, i + cLatin.length, CONSONANTS);
        if (nextCons && !out.endsWith(VIRAMA) && !nextCons[0].startsWith(cLatin)) {
          out += ANUSVARA;
          i += cLatin.length;
          continue;
        }
      }

      i += cLatin.length;
      const vowel = matchToken(lower, i, VOWEL_SIGNS);
      if (vowel) {
        out += cTel + vowel[1];
        i += vowel[0].length;
      } else {
        out += cTel + VIRAMA;
      }
      continue;
    }

    const indVowel = matchToken(lower, i, INDEPENDENT_VOWELS);
    if (indVowel) {
      out += indVowel[1];
      i += indVowel[0].length;
      continue;
    }

    out += rawWord[i];
    i += 1;
  }

  return out;
}

/**
 * Checks whether a string contains ASCII Latin letters that can be
 * phonetically transliterated into Telugu script.
 */
export function hasLatinLetters(text: string): boolean {
  return /[A-Za-z]/.test(text);
}

/**
 * Phonetic English-to-Telugu transliterator that converts ASCII words
 * into Telugu script while preserving numbers, Telugu text, and spacing.
 */
export function transliterateToTelugu(text: string): string {
  if (!text || !hasLatinLetters(text)) return text;
  const withInitials = text.replace(/\b([A-Za-z])\s*\./g, (_, letter: string) => {
    return `${INITIAL_LETTER_TELUGU[letter.toLowerCase()] ?? letter}.`;
  });
  return withInitials.replace(/[A-Za-z]+/g, (word) => transliterateWord(word));
}

/**
 * Converts completed English words followed by whitespace or punctuation
 * into Telugu script while letting the active trailing word finish typing.
 */
export function convertCompletedWordsToTelugu(text: string): string {
  if (!text || !hasLatinLetters(text)) return text;
  const withInitials = text.replace(/\b([A-Za-z])\s*\./g, (_, letter: string) => {
    return `${INITIAL_LETTER_TELUGU[letter.toLowerCase()] ?? letter}.`;
  });
  return withInitials.replace(
    /([A-Za-z]+)([\s,.;:/!?()+'"-]+)/g,
    (_, word: string, sep: string) => {
      return `${transliterateWord(word)}${sep}`;
    },
  );
}
