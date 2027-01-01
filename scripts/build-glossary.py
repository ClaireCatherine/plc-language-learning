#!/usr/bin/env python3
"""Builds glossary/{pl,hu,lt}.json: dictionary forms, meanings, genders and inflection tables
for the nouns and verbs used in the course.

Needs: pip install morfeusz2, and UniMorph Hungarian (https://github.com/unimorph/hun) as a file.
Usage: node scripts/dump-texts.mjs > texts.json && python3 scripts/build-glossary.py texts.json hun.tsv
"""
import collections
import json
import re
import sys
from pathlib import Path

import morfeusz2

from glossary_data import *  # noqa: F403 - hand-written word facts

ROOT = Path(__file__).resolve().parent.parent
WORD = re.compile(r"[^\W\d_]+(?:-[^\W\d_]+)*")
PARENS = re.compile(r"\s*\([^)]*\)")


def single_words(data, lang):
    """Single-word vocabulary entries mapped to their English meaning."""
    nouns, verbs, other = {}, {}, {}
    for english, word, gender in data[lang]["vocab"]:
        word = PARENS.sub("", word).strip().rstrip(".!?")
        meaning = english
        if english.startswith("to "):
            if lang == "hu":
                word = word.split()[-1]
            if " " not in word:
                verbs.setdefault(word.lower(), meaning)
        elif " " not in word:
            (nouns if gender else other).setdefault(word.lower(), meaning)
    for word in data[lang]["extraNouns"]:
        if " " not in word:
            nouns.setdefault(word.lower(), data[lang]["extraNouns"][word] or word)
    return nouns, verbs, other


def tokens(data, lang):
    return {w.lower() for text in data[lang]["texts"] for w in WORD.findall(PARENS.sub("", text))}


# ---------- Polish ----------
PL_CASES = [("Nominative", "nom"), ("Genitive", "gen"), ("Dative", "dat"), ("Accusative", "acc"),
            ("Instrumental", "inst"), ("Locative", "loc"), ("Vocative", "voc")]


def pl_paradigm(morf, lemma, pos):
    """All (form, tag parts, qualifiers) for a lemma of one part of speech."""
    out = []
    for form, lem, tag, _, qualifiers in morf.generate(lemma):
        parts = [p.split(".") for p in tag.split(":")]
        kind = parts[0][0]
        if pos == "N" and kind != "subst" or pos == "V" and kind not in {"fin", "praet", "impt", "inf", "bedzie"}:
            continue
        if any(q.startswith(("daw.", "przest.", "gw.", "arch")) for q in qualifiers):
            continue
        out.append((form, parts, qualifiers))
    # Rare and colloquial variants last, so the standard form wins.
    out.sort(key=lambda p: any(q.startswith(("pot.", "pogard", "rzad")) for q in p[2]))
    return out


def pl_noun(morf, lemma):
    cells = {}
    paradigm = [p for p in pl_paradigm(morf, lemma, "N") if not (len(p[1]) > 4 and "depr" in p[1][-1])]
    # Prefer everyday readings: skip colloquial/rare variants, then pick one grammatical gender.
    standard = [p for p in paradigm if not any(q.startswith(("pot.", "pogard", "rzad")) for q in p[2])] or paradigm
    genders_found = {g for p in standard for g in p[1][3]}
    gender = PL_GENDER.get(lemma) or next((g for g in ("f", "n", "m3", "m2", "m1") if g in genders_found), "")
    for form, parts, _ in [p for p in standard if gender in p[1][3]] or standard:
        _, numbers, cases, genders = parts[:4]
        gender = gender or genders[0]
        for number in numbers:
            for case in cases:
                cells.setdefault((number, case), form)
    if not cells:
        return None
    for (number, code), form in PL_FIXES.get(lemma, {}).items():
        cells[number, code] = form
    rows = [[name, cells.get(("sg", code), "–"), cells.get(("pl", code), "–")] for name, code in PL_CASES]
    name = "masculine" if gender.startswith("m") else {"f": "feminine", "n": "neuter"}.get(gender, "plural only")
    return {"g": name, "cases": rows}


def pl_verb(morf, lemma):
    paradigm = pl_paradigm(morf, lemma, "V")
    if not paradigm:
        return None
    fin, past, agl, impt, future = {}, {}, {}, {}, {}
    aspect = ""
    for form, parts, _ in paradigm:
        kind = parts[0][0]
        if kind in ("fin", "bedzie"):
            target = fin if kind == "fin" else future
            target.setdefault((parts[1][0], parts[2][0]), form)
            aspect = aspect or parts[3][0]
        elif kind == "praet":
            numbers, genders = parts[1], parts[2]
            store = agl if "agl" in [p for part in parts[3:] for p in part] else past
            for number in numbers:
                for gender in genders:
                    store.setdefault((number, gender), form)
        elif kind == "impt":
            impt.setdefault((parts[1][0], parts[2][0]), form)
    persons = [("sg", "pri"), ("sg", "sec"), ("sg", "ter"), ("pl", "pri"), ("pl", "sec"), ("pl", "ter")]
    present = [fin.get(p, "–") for p in persons]
    m, f = past.get(("sg", "m1"), ""), past.get(("sg", "f"), "")
    n, mp, op = past.get(("sg", "n"), ""), past.get(("pl", "m1"), ""), past.get(("pl", "f"), "")
    ma, fa = agl.get(("sg", "m1"), m), agl.get(("sg", "f"), f)
    tables = []
    if lemma == "być":
        tables.append(["Present", present])
        tables.append(["Future", [future.get(p, "–") for p in persons]])
    elif aspect == "perf":
        tables.append(["Future (completed action)", present])
    else:
        tables.append(["Present", present])
    if m:
        tables.append(["Past (male / female speaker)", [f"{ma}em / {fa}m", f"{ma}eś / {fa}ś", f"{m} / {f} / {n}".rstrip(" /"),
                                                      f"{mp}śmy / {op}śmy", f"{mp}ście / {op}ście", f"{mp} / {op}"]])
        if lemma != "być" and aspect != "perf":
            base = [f"będę {m} / {f}", f"będziesz {m} / {f}", f"będzie {m} / {f}",
                    f"będziemy {mp} / {op}", f"będziecie {mp} / {op}", f"będą {mp} / {op}"]
            tables.append(["Future", base])
        tables.append(["Conditional (would)", [f"{m}bym / {f}bym", f"{m}byś / {f}byś", f"{m}by / {f}by",
                                              f"{mp}byśmy / {op}byśmy", f"{mp}byście / {op}byście", f"{mp}by / {op}by"]])
    if impt:
        tables.append(["Imperative (commands)", ["–", impt.get(("sg", "sec"), "–"), "–",
                                                 impt.get(("pl", "pri"), "–"), impt.get(("pl", "sec"), "–"), "–"]])
    return {"aspect": {"perf": "perfective", "imperf": "imperfective"}.get(aspect, ""), "tables": tables}


def build_pl(data):
    morf = morfeusz2.Morfeusz(generate=True)
    analyser = morfeusz2.Morfeusz()
    nouns, verbs, other = single_words(data, "pl")
    words, forms, missing = {}, {}, set()

    def candidates(token):
        found = []
        for _, _, (_, lemma, tag, _, qualifiers) in analyser.analyse(token):
            kind = tag.split(":")[0]
            lemma = lemma.split(":")[0]
            if kind == "subst":
                found.append((lemma, "N"))
            elif kind in ("fin", "praet", "impt", "inf", "bedzie", "winien"):
                found.append((lemma, "V"))
        return found

    for token in sorted(tokens(data, "pl") | set(nouns) | set(verbs)):
        if token in PL_SKIP or token in other:
            continue
        found = candidates(token)
        if token in nouns:
            found = [c for c in found if c == (token, "N")] or [c for c in found if c[1] == "N"]
        elif token in verbs:
            found = [c for c in found if c == (token, "V")] or [c for c in found if c[1] == "V"]
        if not found:
            continue
        preferred = PL_LEMMA.get(token)
        ranked = ([c for c in found if c[0].lower() == preferred] if preferred else []) \
            or [c for c in found if c[0] in (nouns if c[1] == "N" else verbs)] \
            or [c for c in found if c[0] in PL_MEANINGS] or found
        lemma, pos = ranked[0]
        if lemma.lower() in PL_SKIP:
            continue
        key = f"{lemma}|{pos}"
        if key not in words:
            meaning = (nouns if pos == "N" else verbs).get(lemma.lower()) or PL_MEANINGS.get(lemma) or PL_MEANINGS.get(lemma.lower())
            if not meaning:
                missing.add(key)
                continue
            entry = pl_noun(morf, lemma) if pos == "N" else pl_verb(morf, lemma)
            if not entry:
                missing.add(key)
                continue
            words[key] = {"m": meaning, **entry}
        forms[token] = key
    for key, entry in words.items():
        for row in entry.get("cases", []):
            for form in row[1:]:
                forms.setdefault(form.lower(), key)
        for _, cells in entry.get("tables", []):
            for form in cells:
                if " " not in form and form != "–":
                    forms.setdefault(form.lower(), key)
    return words, forms, missing


# ---------- Hungarian ----------
HU_CASES = [("Nominative (subject)", "NOM"), ("Accusative (-t, object)", "ACC"), ("Dative (to/for)", "DAT"),
            ("Instrumental (with)", "INS"), ("Inessive (in)", "IN+ESS"), ("Superessive (on)", "ON+ESS"),
            ("Adessive (at)", "AT+ESS"), ("Illative (into)", "IN+ALL"), ("Sublative (onto)", "ON+ALL"),
            ("Allative (to)", "AT+ALL"), ("Elative (out of)", "IN+ABL"), ("Delative (off, about)", "ON+ABL"),
            ("Ablative (from)", "AT+ABL")]
HU_VERB = [("Present", "IND;PRS;INDF"), ("Present (definite object)", "IND;PRS;DEF"), ("Past", "IND;PST;INDF"),
           ("Past (definite object)", "IND;PST;DEF"), ("Conditional (would)", "COND;PRS;INDF"),
           ("Imperative (commands)", "SBJV;PRS;INDF")]
PERSONS = ["1;SG", "2;SG", "3;SG", "1;PL", "2;PL", "3;PL"]


def hu_harmony(word):
    vowels = [c for c in word if c in "aáeéiíoóöőuúüű"]
    if any(c in "aáoóuú" for c in vowels) and vowels[-1] not in "öőüű":
        return "back"
    return "round" if vowels and vowels[-1] in "öőüű" else "front"


def hu_suffix(stem, back, front, rounded=None, kind="front"):
    return stem + (back if kind == "back" else (rounded or front) if kind == "round" else front)


def hu_instrumental(stem, kind):
    vowel = "al" if kind == "back" else "el"
    if len(stem) > 2 and (stem[-1] == stem[-2] or stem.endswith(("ggy", "nny", "tty", "lly", "ssz"))):
        return stem + vowel
    if stem[-1] in "aáeéiíoóöőuúüű":
        return stem + "v" + vowel
    for digraph in ("dzs", "cs", "dz", "gy", "ly", "ny", "sz", "ty", "zs"):
        if stem.endswith(digraph):
            return stem[:-len(digraph)] + digraph[0] + digraph + vowel
    return stem + stem[-1] + vowel


def hu_rule_noun(lemma, accusative, plural):
    kind = hu_harmony(lemma)
    lengthened = lemma[:-1] + {"a": "á", "e": "é"}.get(lemma[-1], lemma[-1])
    rows = []
    for name, code in HU_CASES:
        cells = []
        for base, is_plural in ((lengthened, False), (plural, True)):
            stem = base
            if code == "NOM":
                form = plural if is_plural else lemma
            elif code == "ACC":
                form = (plural[:-1] + ("akat" if kind == "back" and plural.endswith("ak") else "")) if False else None
                form = (plural + ("at" if kind == "back" else "et")) if is_plural else accusative
            elif code == "INS":
                form = hu_instrumental(stem, kind)
            elif code == "ON+ESS":
                if not is_plural and lemma[-1] in "aáeéiíoóöőuúüű":
                    form = stem + "n"
                elif not is_plural and not accusative.startswith(lemma):
                    form = accusative[:-1] + "n"  # dolog -> dolgot -> dolgon
                elif not is_plural:
                    link = accusative[-2]
                    form = lemma + (link + "n" if link in "oeöa" else hu_suffix("", "on", "en", "ön", kind))
                    if link == "a":
                        form = lemma + "on"
                else:
                    form = hu_suffix(stem, "on", "en", "ön", kind)
            else:
                ends = {"DAT": ("nak", "nek"), "IN+ESS": ("ban", "ben"), "AT+ESS": ("nál", "nél"),
                        "IN+ALL": ("ba", "be"), "ON+ALL": ("ra", "re"), "AT+ALL": ("hoz", "hez", "höz"),
                        "IN+ABL": ("ból", "ből"), "ON+ABL": ("ról", "ről"), "AT+ABL": ("tól", "től")}[code]
                form = hu_suffix(stem, *ends, kind=kind)
            cells.append(form)
        rows.append([name, *cells])
    return rows


class Hungarian:
    def __init__(self, path):
        self.table = collections.defaultdict(dict)
        self.index = collections.defaultdict(set)
        self.infinitives = {}
        for line in open(path, encoding="utf-8"):
            parts = line.rstrip("\n").split("\t")
            if len(parts) < 3 or parts[2].split(";")[0] not in ("N", "V"):
                continue
            lemma, form, tag = parts[0].lower(), parts[1].lower(), parts[2]
            pos = tag[0]
            self.table[lemma, pos].setdefault(tag, form)
            self.index[form].add((lemma, pos))
            if tag == "V;NFIN":
                self.infinitives.setdefault(form, lemma)

    def noun(self, lemma):
        if lemma in HU_NOUNS:
            return {"cases": hu_rule_noun(lemma, *HU_NOUNS[lemma])}
        if lemma in HU_PLURALS:
            return self.noun(HU_PLURALS[lemma])
        table, prefix = self.table.get((lemma, "N")), ""
        if not table or "N;ACC;SG" not in table:
            # Compounds inflect like their last part.
            for i in range(2, len(lemma) - 1):
                tail = lemma[i:]
                if tail in HU_NOUNS or "N;ACC;SG" in self.table.get((tail, "N"), {}):
                    entry = self.noun(tail)
                    return {"cases": [[r[0], lemma[:i] + r[1], lemma[:i] + r[2]] for r in entry["cases"]]}
            return None
        rows = [[name, table.get(f"N;{code};SG", "–"), table.get(f"N;{code};PL", "–")] for name, code in HU_CASES]
        return {"cases": rows}

    def verb(self, infinitive):
        if infinitive in HU_IRREGULAR_VERBS:
            return {"tables": [[title, cells.split()] for title, cells in HU_IRREGULAR_VERBS[infinitive].items()]}
        lemma = self.infinitives.get(infinitive)
        prefix = ""
        if not lemma:
            prefix = next((p for p in HU_PREFIXES if infinitive.startswith(p) and infinitive[len(p):] in self.infinitives), "")
            if not prefix:
                return None
            lemma = self.infinitives[infinitive[len(prefix):]]
        table = self.table[lemma, "V"]
        tables = []
        for title, mood in HU_VERB:
            cells = [table.get(f"V;{mood};{person}") for person in PERSONS]
            if all(cells):
                tables.append([title, [prefix + c for c in cells]])
        for title, cells in tables:
            cells[:] = [HU_FIXES.get(c, c) for c in cells]
        return {"tables": tables} if tables else None

    def build(self, data):
        nouns, verbs, other = single_words(data, "hu")
        words, forms, missing = {}, {}, set()
        lemma_of_infinitive = {v: self.infinitives.get(v) for v in verbs}
        verb_by_lemma = {lemma: infinitive for infinitive, lemma in lemma_of_infinitive.items() if lemma}
        verb_by_lemma.update({"van": "lenni", "lesz": "lenni", "eszik": "enni", "iszik": "inni"})
        verbs.pop("van", None)  # "szüksége van" is a form of lenni
        known_nouns = set(nouns) | set(HU_MEANINGS)

        def add(key, meaning):
            if key in words:
                return True
            lemma, pos = key.split("|")
            entry = self.noun(lemma) if pos == "N" else self.verb(lemma)
            if entry:
                words[key] = {"m": meaning, **entry}
            else:
                missing.add(key)
            return bool(entry)

        for noun, meaning in nouns.items():
            if noun not in other and add(f"{noun}|N", meaning):
                forms[noun] = f"{noun}|N"
        for verb, meaning in verbs.items():
            if add(f"{verb}|V", meaning):
                forms[verb] = f"{verb}|V"
        for token in sorted(tokens(data, "hu")):
            if token in forms or token in HU_SKIP or token in other:
                continue
            found = self.index.get(token, set())
            preferred = HU_LEMMA.get(token)
            key = None
            for lemma, pos in sorted(found, key=lambda c: (c[0] != preferred, c[1] != "V")):
                if pos == "V" and lemma in verb_by_lemma:
                    key = f"{verb_by_lemma[lemma]}|V"
                elif pos == "N" and (lemma in nouns or lemma in HU_MEANINGS):
                    key = f"{lemma}|N"
                    add(key, nouns.get(lemma) or HU_MEANINGS[lemma])
                elif pos == "V" and lemma in HU_MEANINGS:
                    infinitive = self.table[lemma, "V"].get("V;NFIN")
                    if infinitive:
                        key = f"{infinitive}|V"
                        add(key, HU_MEANINGS[lemma])
                if key in words:
                    forms[token] = key
                    break
        for key, entry in words.items():
            for row in entry.get("cases", []):
                for form in row[1:]:
                    forms.setdefault(form, key)
            for _, cells in entry.get("tables", []):
                for form in cells:
                    if form not in other:
                        forms.setdefault(form, key)
        return words, forms, missing


# ---------- Lithuanian ----------
LT_CASES = ["Nominative (subject)", "Genitive (of)", "Dative (to/for)", "Accusative (object)",
            "Instrumental (with, by)", "Locative (in)", "Vocative (addressing)"]


def soften(stem):
    """t/d become č/dž before i + back vowel."""
    if stem.endswith("t"):
        return stem[:-1] + "č"
    if stem.endswith("d"):
        return stem[:-1] + "dž"
    return stem


def lt_endings(stem, endings):
    return [stem + e if e is not None else "–" for e in endings]


def lt_noun_forms(word):
    """(singular, plural) lists in LT_CASES order."""
    if word in LT_PLURAL_ONLY:
        singular = ["–"] * 7
        if word == "žmonės":
            return singular, ["žmonės", "žmonių", "žmonėms", "žmones", "žmonėmis", "žmonėse", "žmonės"]
        if word == "pietūs":
            return singular, ["pietūs", "pietų", "pietums", "pietus", "pietumis", "pietuose", "pietūs"]
        if word == "durys":
            return singular, ["durys", "durų", "durims", "duris", "durimis", "duryse", "durys"]
        if word in ("smegenys", "kepenys"):
            s = word[:-2]
            return singular, [word, s + "ų", s + "ims", s + "is", s + "imis", s + "yse", word]
        for nom in ("iai", "ai", "ės", "os", "ys"):
            if word.endswith(nom):
                lemma = word[:-len(nom)] + {"iai": "is", "ai": "as", "ės": "ė", "os": "a", "ys": "is"}[nom]
                if word in ("sultys",):
                    return singular, [word, "sulčių", "sultims", "sultis", "sultimis", "sultyse", word]
                if word in ("grindys",):
                    return singular, [word, "grindų", "grindims", "grindis", "grindimis", "grindyse", word]
                if nom == "iai" and word in ("kviečiai", "lęšiai", "rugiai", "marškiniai", "ryžiai", "kukurūzai"):
                    lemma = word[:-3] + "is"
                plural = lt_noun_forms(lemma)[1]
                plural = [plural[0], *plural[1:]]
                if plural[0] != word:
                    stem = word[:-len(nom)]
                    if nom == "iai":
                        plural = lt_endings(stem, ["iai", "ių", "iams", "ius", "iais", "iuose", "iai"])
                return singular, plural
    genitive = LT_GENITIVE.get(word, "")
    if genitive.endswith("ens") or word in ("šuo", "sesuo"):
        s = genitive[:-1]  # vandens -> vanden
        stem = {"šuo": "šun", "sesuo": "seser"}.get(word, s)
        if word == "sesuo":
            return ([word, "sesers", "seseriai", "seserį", "seserimi", "seseryje", "seserie"],
                    ["seserys", "seserų", "seserims", "seseris", "seserimis", "seseryse", "seserys"])
        if word == "šuo":
            return ([word, "šuns", "šuniui", "šunį", "šuniu", "šunyje", "šunie"],
                    ["šunys", "šunų", "šunims", "šunis", "šunimis", "šunyse", "šunys"])
        return ([word, genitive, stem + "iui", stem + "į", stem + "iu", stem + "yje", stem + "ie"],
                [stem + "ys", stem + "ų", stem + "ims", stem + "is", stem + "imis", stem + "yse", stem + "ys"])
    if word == "mėnuo":
        return ([word, "mėnesio", "mėnesiui", "mėnesį", "mėnesiu", "mėnesyje", "mėnesi"],
                ["mėnesiai", "mėnesių", "mėnesiams", "mėnesius", "mėnesiais", "mėnesiuose", "mėnesiai"])
    if word == "moteris":
        return (["moteris", "moters", "moteriai", "moterį", "moterimi", "moteryje", "moterie"],
                ["moterys", "moterų", "moterims", "moteris", "moterimis", "moteryse", "moterys"])
    if word in LT_IRREGULAR_NOUNS:
        return tuple(cells.split() for cells in LT_IRREGULAR_NOUNS[word])
    if word.endswith("jus"):
        s = word[:-2]
        return (lt_endings(s, ["us", "aus", "ui", "ų", "umi", "uje", "au"]),
                lt_endings(s, ["ai", "ų", "ams", "us", "ais", "uose", "ai"]))
    if word.endswith("jis"):
        s = word[:-2]
        return (lt_endings(s, ["is", "o", "ui", "į", "u", "yje", "i"]),
                lt_endings(s, ["ai", "ų", "ams", "us", "ais", "uose", "ai"]))
    if genitive.endswith("ies"):
        stem = word[:-2]
        masculine = word in ("dantis", "debesis")
        hard = word in ("ausis", "dantis", "debesis", "naktis", "žąsis", "žuvis", "šaknis", "pušis")
        soft = soften(stem)
        gen_pl = stem + "ų" if hard else soft + "ių"
        return ([word, stem + "ies", soft + "iui" if masculine else soft + "iai", stem + "į", stem + "imi", stem + "yje", stem + "ie"],
                [stem + "ys", gen_pl, stem + "ims", stem + "is", stem + "imis", stem + "yse", stem + "ys"])
    if word.endswith("ias"):
        s = word[:-3]
        return (lt_endings(s, ["ias", "io", "iui", "ią", "iu", "yje", "y"]),
                lt_endings(s, ["iai", "ių", "iams", "ius", "iais", "iuose", "iai"]))
    if word.endswith("jas"):
        s = word[:-2]
        return (lt_endings(s, ["as", "o", "ui", "ą", "u", "yje", "au"]),
                lt_endings(s, ["ai", "ų", "ams", "us", "ais", "uose", "ai"]))
    if word.endswith("as"):
        s = word[:-2]
        locative = "e"
        vocative = "ai" if len(s) <= 3 or s.endswith(("ik", "in")) else "e"
        return (lt_endings(s, ["as", "o", "ui", "ą", "u", locative, vocative]),
                lt_endings(s, ["ai", "ų", "ams", "us", "ais", "uose", "ai"]))
    if word.endswith("is") or word.endswith("ys"):
        s, end = word[:-2], word[-2:]
        soft = soften(s)
        return ([word, soft + "io", soft + "iui", s + "į", soft + "iu", s + "yje", s + ("i" if end == "is" else "y")],
                [soft + "iai", soft + "ių", soft + "iams", soft + "ius", soft + "iais", soft + "iuose", soft + "iai"])
    if word.endswith("ius"):
        s = word[:-3]
        return (lt_endings(s, ["ius", "iaus", "iui", "ių", "iumi", "iuje", "iau"]),
                lt_endings(s, ["iai", "ių", "iams", "ius", "iais", "iuose", "iai"]))
    if word == "žmogus":
        return (["žmogus", "žmogaus", "žmogui", "žmogų", "žmogumi", "žmoguje", "žmogau"],
                ["žmonės", "žmonių", "žmonėms", "žmones", "žmonėmis", "žmonėse", "žmonės"])
    if word.endswith("us"):
        s = word[:-2]
        plural = (["ūs", "ų", "ums", "us", "umis", "uose", "ūs"])
        return lt_endings(s, ["us", "aus", "ui", "ų", "umi", "uje", "au"]), lt_endings(s, plural)
    if word.endswith("ia"):
        s = word[:-2]
        return (lt_endings(s, ["ia", "ios", "iai", "ią", "ia", "ioje", "ia"]),
                lt_endings(s, ["ios", "ių", "ioms", "ias", "iomis", "iose", "ios"]))
    if word.endswith("a"):
        s = word[:-1]
        return (lt_endings(s, ["a", "os", "ai", "ą", "a", "oje", "a"]),
                lt_endings(s, ["os", "ų", "oms", "as", "omis", "ose", "os"]))
    if word.endswith("ė"):
        s = word[:-1]
        return (lt_endings(s, ["ė", "ės", "ei", "ę", "e", "ėje", "e"]),
                [s + "ės", soften(s) + "ių", s + "ėms", s + "es", s + "ėmis", s + "ėse", s + "ės"])
    return None


def lt_present(stem_form):
    """Present tense from the 3rd person form."""
    p = stem_form
    if p.endswith("ia"):
        s = p[:-2]
        you = s[:-1] + "ti" if s.endswith("č") else s[:-2] + "di" if s.endswith("dž") else s + "i"
        return [s + "iu", you, p, s + "iame", s + "iate", p]
    if p.endswith("a"):
        s = p[:-1]
        return [s + "u", s + "i", p, s + "ame", s + "ate", p]
    if p.endswith("i"):
        s = p[:-1]
        return [soften(s) + "iu", s + "i", p, s + "ime", s + "ite", p]
    if p.endswith("o"):
        s = p[:-1]
        return [s + "au", s + "ai", p, s + "ome", s + "ote", p]
    return None


def lt_past(past):
    s = past[:-1]
    if past.endswith("o"):
        return [s + "au", s + "ai", past, s + "ome", s + "ote", past]
    return [soften(s) + "iau", s + "ei", past, s + "ėme", s + "ėte", past]


def lt_future(stem):
    if stem.endswith(("s", "z")):
        body = stem[:-1] + "s"
        endings = [body + "iu", body + "i", body, body + "ime", body + "ite", body]
    elif stem.endswith(("š", "ž")):
        body = stem[:-1] + "š"
        endings = [body + "iu", body + "i", body, body + "ime", body + "ite", body]
    else:
        endings = [stem + "siu", stem + "si", stem + "s", stem + "sime", stem + "site", stem + "s"]
    if stem == "bū":
        endings[2] = endings[5] = "bus"
    return endings


def lt_conditional(stem):
    return [stem + e for e in ("čiau", "tum", "tų", "tume", "tumėte", "tų")]


def lt_imperative(stem):
    if stem.endswith(("k", "g")):
        stem = stem[:-1]
    return ["–", stem + "k", "–", stem + "kime", stem + "kite", "–"]


def lt_reflexive(tables):
    """Suffix reflexive endings (used when there is no prefix)."""
    def present(form):
        for end, new in (("iu", "iuosi"), ("au", "ausi"), ("u", "uosi"), ("ai", "aisi"), ("iame", "iamės"),
                         ("iate", "iatės"), ("ame", "amės"), ("ate", "atės"), ("ime", "imės"), ("ite", "itės"),
                         ("ome", "omės"), ("ote", "otės"), ("i", "iesi")):
            if form.endswith(end):
                return form[:-len(end)] + new
        return form + "si"

    def past(form):
        for end, new in (("iau", "iausi"), ("au", "ausi"), ("ai", "aisi"), ("ei", "eisi"), ("ėme", "ėmės"),
                         ("ėte", "ėtės"), ("ome", "omės"), ("ote", "otės")):
            if form.endswith(end):
                return form[:-len(end)] + new
        return form + "si"

    def future(form, person):
        if person == 0:
            return form[:-1] + "uosi"
        if person == 1:
            return form[:-1] + "iesi"
        if person in (3, 4):
            return form[:-1] + "ės"
        return form + "is"

    out = []
    for title, cells in tables:
        if title == "Present":
            out.append([title, [present(c) for c in cells]])
        elif title == "Past":
            out.append([title, [past(c) for c in cells]])
        elif title == "Future":
            out.append([title, [future(c, i) for i, c in enumerate(cells)]])
        elif title.startswith("Conditional"):
            out.append([title, [c + "si" if i == 0 else c + "eisi" if i == 1 else c + "si" if i in (2, 5)
                                else c[:-1] + "ės" for i, c in enumerate(cells)]])
        else:
            out.append([title, [c if c == "–" else c[:-1] + "ės" if c.endswith("e") else c + "is" for c in cells]])
    return out


def lt_verb(infinitive, present, past):
    prefix, _, body = infinitive.rpartition("~")
    reflexive_suffix = body.endswith("tis")
    base = body[:-1] if reflexive_suffix else body  # mokytis -> mokyti
    stem = base[:-2]
    present_forms = LT_IRREGULAR.get(base, {}).get("Present") or lt_present(present)
    if reflexive_suffix:
        present_forms = lt_present(present.removesuffix("si"))
        past = past.removesuffix("si")
    tables = [["Present", present_forms], ["Past", lt_past(past)], ["Future", lt_future(stem)],
              ["Conditional (would)", lt_conditional(stem)], ["Imperative (commands)", lt_imperative(stem)]]
    if reflexive_suffix:
        tables = lt_reflexive(tables)
    if prefix:
        tables = [[title, [c if c == "–" else prefix + c for c in cells]] for title, cells in tables]
    return {"tables": tables}


def build_lt(data):
    nouns, verbs, other = single_words(data, "lt")
    words, forms, missing = {}, {}, set()
    principal = {}
    for item in LT_VERBS.replace("\n", "|").split("|"):
        if item.strip():
            infinitive, present, past = item.split()
            principal[infinitive.replace("~", "")] = (infinitive, present, past)
    genders = data["lt"]["genders"]
    for noun, meaning in nouns.items():
        if noun in LT_INDECLINABLE:
            continue
        pair = lt_noun_forms(noun)
        if not pair:
            missing.add(noun + "|N")
            continue
        gender = LT_PLURAL_ONLY.get(noun) or genders.get(noun, "")
        gender = {"m": "masculine", "f": "feminine", "M": "masculine plural", "F": "feminine plural"}.get(
            LT_PLURAL_ONLY[noun].upper() if noun in LT_PLURAL_ONLY else gender, "")
        words[f"{noun}|N"] = {"m": meaning, "g": gender, "cases": [[name, s, p] for name, s, p in zip(LT_CASES, *pair)]}
        forms[noun] = f"{noun}|N"
    for verb, meaning in verbs.items():
        if verb not in principal:
            missing.add(verb + "|V")
            continue
        words[f"{verb}|V"] = {"m": meaning, **lt_verb(*principal[verb])}
        forms[verb] = f"{verb}|V"
    for key, entry in list(words.items()):
        for row in entry.get("cases", []):
            for form in row[1:]:
                if form != "–" and form not in other:
                    forms.setdefault(form, key)
        for _, cells in entry.get("tables", []):
            for form in cells:
                if form != "–" and form not in other:
                    forms.setdefault(form, key)
    return words, forms, missing


def main():
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    results = {"pl": build_pl(data), "hu": Hungarian(sys.argv[2]).build(data), "lt": build_lt(data)}
    for lang, (words, _, _) in results.items():
        names = {PARENS.sub("", word).strip().lower() for _, word, gender in data[lang]["vocab"]
                 if gender and word[:1].isupper()} | {"anna"}
        for key, entry in words.items():
            if key.split("|")[0].lower() in names and "cases" in entry:
                entry["cases"] = [[row[0], row[1][:1].upper() + row[1][1:], "–"] for row in entry["cases"]]
    (ROOT / "glossary").mkdir(exist_ok=True)
    for lang, (words, forms, missing) in results.items():
        forms = {form: key for form, key in forms.items() if key in words and form != "–"}
        path = ROOT / "glossary" / f"{lang}.json"
        path.write_text(json.dumps({"forms": forms, "words": words}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(lang, len(words), "words", len(forms), "forms", path.stat().st_size, "bytes; missing:", sorted(missing))


if __name__ == "__main__":
    main()
