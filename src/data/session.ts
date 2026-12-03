export type Lang = "en" | "bs" | "de" | "fr" | "es";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "bs", label: "Bosanski" },
  { id: "de", label: "Deutsch" },
  { id: "fr", label: "Français" },
  { id: "es", label: "Español" },
];

export type Verdict = "true" | "misleading" | "false" | "unverifiable";

export type Claim = {
  id: string;
  summary: Record<Lang, string>;
  verdict: Verdict;
  note: Record<Lang, string>;
  source: string;
};

export type Utterance = {
  id: string;
  speaker: string;
  role: string;
  party: string;
  text: Record<Lang, string>;
  claim?: Claim;
};

export const SESSION = {
  body: "Rivermark Assembly",
  sitting: "Budget sitting · Floor 12",
  item: "Motion: winter heating relief, €42 million",
};

export const UTTERANCES: Utterance[] = [
  {
    id: "u1",
    speaker: "Mira Holst",
    role: "Speaker",
    party: "Chair",
    text: {
      en: "The floor is open on the winter heating relief. Minister Vale has the first word.",
      bs: "Riječ je otvorena o zimskom dodatku za grijanje. Ministar Vale ima prvu riječ.",
      de: "Das Wort ist frei zur Winterheizhilfe. Minister Vale beginnt.",
      fr: "La parole est ouverte sur l'aide au chauffage d'hiver. Le ministre Vale a la parole.",
      es: "Se abre el turno sobre la ayuda invernal de calefacción. El ministro Vale tiene la palabra.",
    },
  },
  {
    id: "u2",
    speaker: "Jonas Vale",
    role: "Finance minister",
    party: "Civic Union",
    text: {
      en: "Households in the lowest income fifth spent 18 percent of income on energy last winter. This package covers that gap for four months.",
      bs: "Domaćinstva u najnižoj petini prihoda potrošila su prošle zime 18 posto prihoda na energiju. Ovaj paket pokriva taj jaz četiri mjeseca.",
      de: "Haushalte im untersten Einkommensfünftel gaben letzten Winter 18 Prozent des Einkommens für Energie aus. Das Paket schließt diese Lücke für vier Monate.",
      fr: "Les ménages du quintile le plus pauvre ont consacré 18 % de leur revenu à l'énergie l'hiver dernier. Ce dispositif couvre cet écart pendant quatre mois.",
      es: "Los hogares del quintil de renta más bajo gastaron el 18 % de sus ingresos en energía el invierno pasado. Este paquete cubre esa brecha durante cuatro meses.",
    },
    claim: {
      id: "c1",
      verdict: "true",
      source: "Rivermark Statistics Office, Energy Burden 2025, table 4",
      summary: {
        en: "Lowest-income fifth spent 18% of income on energy last winter.",
        bs: "Najniža petina prihoda potrošila je 18% prihoda na energiju prošle zime.",
        de: "Unterstes Einkommensfünftel gab 18 % des Einkommens für Energie aus.",
        fr: "Le quintile le plus pauvre a consacré 18 % du revenu à l'énergie.",
        es: "El quintil más pobre gastó el 18 % de sus ingresos en energía.",
      },
      note: {
        en: "Matches the published household survey. The 18% figure is the median share, not the mean.",
        bs: "Poklapa se s objavljenom anketom. Broj 18% je medijan, ne prosjek.",
        de: "Stimmt mit der Haushaltserhebung überein. 18 % ist der Median, nicht der Mittelwert.",
        fr: "Conforme à l'enquête publiée. Les 18 % sont la médiane, pas la moyenne.",
        es: "Coincide con la encuesta publicada. El 18 % es la mediana, no la media.",
      },
    },
  },
  {
    id: "u3",
    speaker: "Jonas Vale",
    role: "Finance minister",
    party: "Civic Union",
    text: {
      en: "No other city of our size has raised heating support this decade. We would be first.",
      bs: "Nijedan drugi grad naše veličine nije povećao podršku za grijanje u ovoj deceniji. Bili bismo prvi.",
      de: "Keine andere Stadt unserer Größe hat die Heizhilfe in diesem Jahrzehnt erhöht. Wir wären die Ersten.",
      fr: "Aucune autre ville de notre taille n'a relevé l'aide au chauffage cette décennie. Nous serions les premiers.",
      es: "Ninguna otra ciudad de nuestro tamaño ha subido la ayuda de calefacción esta década. Seríamos los primeros.",
    },
    claim: {
      id: "c2",
      verdict: "false",
      source: "Municipal energy brief, comparator table (Harbin, Ostel, Kite Bay)",
      summary: {
        en: "No peer city has raised heating support this decade.",
        bs: "Nijedan uporedivi grad nije povećao podršku za grijanje u ovoj deceniji.",
        de: "Keine Vergleichsstadt hat die Heizhilfe in diesem Jahrzehnt erhöht.",
        fr: "Aucune ville comparable n'a relevé l'aide cette décennie.",
        es: "Ninguna ciudad comparable ha subido la ayuda esta década.",
      },
      note: {
        en: "Ostel raised its winter credit in 2023 and Harbin indexed support to fuel prices in 2024.",
        bs: "Ostel je 2023. podigao zimski kredit, a Harbin je 2024. vezao podršku za cijene goriva.",
        de: "Ostel erhöhte 2023 den Winterkredit; Harbin indexierte die Hilfe 2024 an die Brennstoffpreise.",
        fr: "Ostel a relevé son crédit d'hiver en 2023 ; Harbin a indexé l'aide en 2024.",
        es: "Ostel subió su crédito de invierno en 2023; Harbin indexó la ayuda en 2024.",
      },
    },
  },
  {
    id: "u4",
    speaker: "Ada Kline",
    role: "Opposition lead",
    party: "Harbor List",
    text: {
      en: "The minister skips the bill. Forty-two million is larger than the entire parks and libraries budget combined.",
      bs: "Ministar preskače račun. Četrdeset dva miliona su veći od cijelog budžeta parkova i biblioteka zajedno.",
      de: "Der Minister übergeht die Rechnung. Zweiundvierzig Millionen sind größer als Parks und Bibliotheken zusammen.",
      fr: "Le ministre passe la facture. Quarante-deux millions dépassent le budget des parcs et des bibliothèques réunis.",
      es: "El ministro omite la cuenta. Cuarenta y dos millones superan el presupuesto de parques y bibliotecas juntos.",
    },
    claim: {
      id: "c3",
      verdict: "misleading",
      source: "Adopted budget 2026, chapters 14 and 19",
      summary: {
        en: "€42m exceeds parks and libraries combined.",
        bs: "42 miliona eura premašuju parkove i biblioteke zajedno.",
        de: "42 Mio. € übersteigen Parks und Bibliotheken zusammen.",
        fr: "42 M€ dépassent parcs et bibliothèques réunis.",
        es: "42 M€ superan parques y bibliotecas juntos.",
      },
      note: {
        en: "True only if capital works are excluded. With capital, parks plus libraries are €51 million.",
        bs: "Tačno samo ako se isključe kapitalni radovi. S kapitalom, parkovi i biblioteke su 51 milion eura.",
        de: "Stimmt nur ohne Investitionen. Mit Kapital sind Parks plus Bibliotheken 51 Millionen.",
        fr: "Vrai seulement hors investissement. Avec le capital, parcs et bibliothèques font 51 millions.",
        es: "Cierto solo sin inversión. Con capital, parques y bibliotecas suman 51 millones.",
      },
    },
  },
  {
    id: "u5",
    speaker: "Ada Kline",
    role: "Opposition lead",
    party: "Harbor List",
    text: {
      en: "Half of last year's relief never reached tenants. Landlords kept the credit.",
      bs: "Polovina prošlogodišnje pomoći nikad nije stigla do stanara. Stanodavci su zadržali kredit.",
      de: "Die Hälfte der Hilfe vom letzten Jahr erreichte die Mieter nie. Vermieter behielten den Kredit.",
      fr: "La moitié de l'aide de l'an dernier n'a jamais atteint les locataires. Les bailleurs ont gardé le crédit.",
      es: "La mitad de la ayuda del año pasado nunca llegó a los inquilinos. Los caseros se quedaron el crédito.",
    },
    claim: {
      id: "c4",
      verdict: "unverifiable",
      source: "No published audit of pass-through",
      summary: {
        en: "Half of last year's relief never reached tenants.",
        bs: "Polovina prošlogodišnje pomoći nije stigla do stanara.",
        de: "Die Hälfte der vorjährigen Hilfe erreichte die Mieter nie.",
        fr: "La moitié de l'aide de l'an dernier n'a pas atteint les locataires.",
        es: "La mitad de la ayuda del año pasado no llegó a los inquilinos.",
      },
      note: {
        en: "The housing office has not published a pass-through audit. The 50% figure is not in any table we can check.",
        bs: "Stambeni ured nije objavio reviziju prenosa. Broj od 50% nije ni u jednoj tablici koju možemo provjeriti.",
        de: "Das Wohnungsamt hat kein Durchleitungs-Audit veröffentlicht. Die 50 % stehen in keiner prüfbaren Tabelle.",
        fr: "Le logement n'a publié aucun audit de répercussion. Le chiffre de 50 % n'est dans aucun tableau vérifiable.",
        es: "Vivienda no ha publicado una auditoría de traslado. El 50 % no figura en ninguna tabla verificable.",
      },
    },
  },
  {
    id: "u6",
    speaker: "Leif Marrow",
    role: "Energy chair",
    party: "Green Bench",
    text: {
      en: "If we pay the bill without a rent cap, the credit will be priced into leases by spring. I will not vote the money naked.",
      bs: "Ako platimo račun bez ograničenja najma, kredit će do proljeća ući u ugovore. Neću glasati za goli novac.",
      de: "Ohne Mietdeckel wird der Kredit bis zum Frühjahr in die Mieten eingepreist. Ich stimme nicht für nacktes Geld.",
      fr: "Sans plafond de loyer, le crédit sera intégré aux baux d'ici le printemps. Je ne voterai pas l'argent nu.",
      es: "Sin tope de alquiler, el crédito se incorporará a los contratos en primavera. No votaré el dinero a secas.",
    },
  },
  {
    id: "u7",
    speaker: "Jonas Vale",
    role: "Finance minister",
    party: "Civic Union",
    text: {
      en: "A rent clause can sit in the same bill. I will accept a twelve-month freeze on units that take the credit.",
      bs: "Klauzula o najmu može biti u istom prijedlogu. Prihvatam dvanaestomjesečno zamrzavanje za jedinice koje uzmu kredit.",
      de: "Eine Mietklausel kann im selben Gesetz stehen. Ich akzeptiere ein zwölfmonatiges Einfrieren für Einheiten, die den Kredit nehmen.",
      fr: "Une clause de loyer peut figurer dans le même texte. J'accepte un gel de douze mois pour les logements qui prennent le crédit.",
      es: "Una cláusula de alquiler puede ir en el mismo proyecto. Acepto una congelación de doce meses en las viviendas que reciban el crédito.",
    },
  },
  {
    id: "u8",
    speaker: "Mira Holst",
    role: "Speaker",
    party: "Chair",
    text: {
      en: "The amendment is noted. The assembly will vote the amended motion at the close of this hour.",
      bs: "Amandman je zabilježen. Skupština će glasati o izmijenjenom prijedlogu na kraju ovog sata.",
      de: "Der Änderungsantrag ist vermerkt. Die Versammlung stimmt am Ende dieser Stunde über den geänderten Antrag ab.",
      fr: "L'amendement est noté. L'assemblée votera le texte modifié à la fin de cette heure.",
      es: "La enmienda queda registrada. La asamblea votará la moción enmendada al cierre de esta hora.",
    },
  },
];
