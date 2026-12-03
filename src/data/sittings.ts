import { UTTERANCES, SESSION, type Utterance } from "./session";

export type SittingStatus = "live" | "recorded";

export type Sitting = {
  id: string;
  body: string;
  title: string;
  item: string;
  when: string;
  status: SittingStatus;
  utterances: Utterance[];
};

const transit: Utterance[] = [
  {
    id: "t1",
    speaker: "Mira Holst",
    role: "Speaker",
    party: "Chair",
    text: {
      en: "We resume on the night-bus contract. Councillor Ivo has the floor.",
      bs: "Nastavljamo o ugovoru za noćni autobus. Vijećnik Ivo ima riječ.",
      de: "Wir fahren fort mit dem Nachtbusvertrag. Ratsherr Ivo hat das Wort.",
      fr: "Nous reprenons le contrat du bus de nuit. Le conseiller Ivo a la parole.",
      es: "Reanudamos el contrato del autobús nocturno. El concejal Ivo tiene la palabra.",
    },
  },
  {
    id: "t2",
    speaker: "Ivo Pell",
    role: "Transit lead",
    party: "Harbor List",
    text: {
      en: "Ridership after midnight rose 22 percent last year. The current contractor missed three of four on-time targets.",
      bs: "Broj putnika poslije ponoći porastao je 22 posto prošle godine. Sadašnji izvođač je promašio tri od četiri cilja tačnosti.",
      de: "Die Fahrgastzahl nach Mitternacht stieg letztes Jahr um 22 Prozent. Der jetzige Betreiber verfehlte drei von vier Pünktlichkeitszielen.",
      fr: "La fréquentation après minuit a augmenté de 22 % l'an dernier. L'exploitant actuel a manqué trois objectifs de ponctualité sur quatre.",
      es: "El uso después de medianoche subió un 22 % el año pasado. El contratista actual falló tres de cuatro metas de puntualidad.",
    },
    claim: {
      id: "t-c1",
      verdict: "true",
      source: "Transit office, Night Network 2025",
      summary: {
        en: "After-midnight ridership rose 22% last year.",
        bs: "Broj putnika poslije ponoći porastao je 22% prošle godine.",
        de: "Fahrgastzahl nach Mitternacht stieg um 22 %.",
        fr: "La fréquentation après minuit a augmenté de 22 %.",
        es: "El uso después de medianoche subió un 22 %.",
      },
      note: {
        en: "Matches the annual count. On-time misses are also in the same report: three of four corridors.",
        bs: "Poklapa se s godišnjim brojem. Promašaji tačnosti su u istom izvještaju: tri od četiri koridora.",
        de: "Stimmt mit der Jahreszählung überein. Pünktlichkeitsverfehlungen stehen im selben Bericht.",
        fr: "Conforme au comptage annuel. Les retards figurent dans le même rapport.",
        es: "Coincide con el recuento anual. Los retrasos están en el mismo informe.",
      },
    },
  },
  {
    id: "t3",
    speaker: "Ivo Pell",
    role: "Transit lead",
    party: "Harbor List",
    text: {
      en: "A new operator would cost nothing extra. The envelope stays flat.",
      bs: "Novi operater ne bi koštao ništa više. Okvir ostaje isti.",
      de: "Ein neuer Betreiber kostet nichts extra. Der Rahmen bleibt gleich.",
      fr: "Un nouvel exploitant ne coûterait rien de plus. L'enveloppe reste stable.",
      es: "Un nuevo operador no costaría nada más. El presupuesto se mantiene.",
    },
    claim: {
      id: "t-c2",
      verdict: "misleading",
      source: "Procurement note, night routes",
      summary: {
        en: "A new operator costs nothing extra.",
        bs: "Novi operater ne košta ništa više.",
        de: "Ein neuer Betreiber kostet nichts extra.",
        fr: "Un nouvel exploitant ne coûte rien de plus.",
        es: "Un nuevo operador no cuesta nada más.",
      },
      note: {
        en: "The annual operating envelope is flat. Mobilization and a performance bond add about €1.1 million in year one, outside that envelope.",
        bs: "Godišnji operativni okvir je isti. Mobilizacija i garancija dodaju oko 1,1 milion eura u prvoj godini, van tog okvira.",
        de: "Der Betriebsrahmen bleibt gleich. Mobilisierung und Bürgschaft kosten im ersten Jahr etwa 1,1 Millionen extra.",
        fr: "L'enveloppe d'exploitation est stable. La mobilisation et la caution ajoutent environ 1,1 million la première année.",
        es: "El gasto operativo anual no cambia. La movilización y la fianza suman unos 1,1 millones el primer año.",
      },
    },
  },
];

const housing: Utterance[] = [
  {
    id: "h1",
    speaker: "Mira Holst",
    role: "Speaker",
    party: "Chair",
    text: {
      en: "Question time. The housing brief is next.",
      bs: "Vrijeme za pitanja. Slijedi stambeno izvješće.",
      de: "Fragestunde. Als Nächstes der Wohnungsbericht.",
      fr: "Questions. Le dossier logement est le suivant.",
      es: "Turno de preguntas. Sigue el informe de vivienda.",
    },
  },
  {
    id: "h2",
    speaker: "Ada Kline",
    role: "Opposition lead",
    party: "Harbor List",
    text: {
      en: "Vacant city units sat empty for eleven months on average. That is longer than a private lease takes to turn over.",
      bs: "Prazne gradske jedinice su u prosjeku stajale prazne jedanaest mjeseci. To je duže nego što privatni najam treba za zamjenu.",
      de: "Leerstehende städtische Wohnungen standen im Schnitt elf Monate leer. Länger als ein privater Mieterwechsel.",
      fr: "Les logements municipaux vacants sont restés vides onze mois en moyenne. Plus longtemps qu'une relocation privée.",
      es: "Las viviendas municipales vacías estuvieron vacías once meses de media. Más que un cambio de inquilino privado.",
    },
    claim: {
      id: "h-c1",
      verdict: "unverifiable",
      source: "No published vacancy-duration table",
      summary: {
        en: "City units sat empty eleven months on average.",
        bs: "Gradske jedinice su u prosjeku bile prazne jedanaest mjeseci.",
        de: "Städtische Wohnungen standen im Schnitt elf Monate leer.",
        fr: "Les logements municipaux sont restés vides onze mois en moyenne.",
        es: "Las viviendas municipales estuvieron vacías once meses de media.",
      },
      note: {
        en: "The housing office publishes a vacancy count, not a duration. Eleven months is not in a table we can check.",
        bs: "Stambeni ured objavljuje broj praznih jedinica, ne trajanje. Jedanaest mjeseci nije u tablici koju možemo provjeriti.",
        de: "Das Wohnungsamt veröffentlicht eine Leerstandszahl, keine Dauer. Elf Monate stehen in keiner prüfbaren Tabelle.",
        fr: "Le logement publie un nombre de vacants, pas une durée. Onze mois n'est dans aucun tableau vérifiable.",
        es: "Vivienda publica un recuento de vacíos, no una duración. Once meses no figura en ninguna tabla verificable.",
      },
    },
  },
];

export const SITTINGS: Sitting[] = [
  {
    id: "floor-12",
    body: SESSION.body,
    title: SESSION.sitting,
    item: SESSION.item,
    when: "Now",
    status: "live",
    utterances: UTTERANCES,
  },
  {
    id: "night-bus",
    body: SESSION.body,
    title: "Transit sitting · Floor 11",
    item: "Night-bus contract renewal",
    when: "Yesterday",
    status: "recorded",
    utterances: transit,
  },
  {
    id: "housing-q",
    body: SESSION.body,
    title: "Questions · Floor 10",
    item: "Vacant municipal housing",
    when: "Tuesday",
    status: "recorded",
    utterances: housing,
  },
];

export function getSitting(id: string) {
  return SITTINGS.find((s) => s.id === id);
}
