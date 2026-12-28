// Supplied reference text, pending institutional approval.
// Official V9 count: EXACTLY ELEVEN Indian Knowledge Domains (6 left / 5 right).
export type DomainEntry = {
  name: string;
  field: string;
  description: string;
};

export const domains: DomainEntry[] = [
  {
    name: "Pramāṇa Vijñāna",
    field: "Vedic Philosophical and Cognitive Sciences",
    description:
      "How valid knowledge is gained: Nyāya logic, perception, inference and theories of mind.",
  },
  {
    name: "Khagola Vijñāna",
    field: "Astronomy",
    description:
      "Āryabhaṭa, Varāhamihira and the Siddhāntas: planetary models, eclipses and calendars.",
  },
  {
    name: "Gaṇita",
    field: "Mathematics",
    description:
      "Zero and place value, algebra, combinatorics and the Kerala school's infinite series.",
  },
  {
    name: "Rasa Śāstra and Dhātu Vijñāna",
    field: "Chemistry and Metallurgy",
    description:
      "Zinc distillation, wootz steel, the Delhi Iron Pillar and the chemistry of Rasa texts.",
  },
  {
    name: "Vāstukalā and Śilpaśāstra",
    field: "Architecture and Sculpture",
    description:
      "Harappan town planning, temple architecture, proportion and iconometry.",
  },
  {
    name: "Kṛṣi Vijñāna",
    field: "Agriculture",
    description:
      "Soil, seasons, seeds and water management in texts such as the Kṛṣi Parāśara.",
  },
  {
    name: "Yantra Vidyā",
    field: "Mechanical Sciences",
    description:
      "Machines and mechanisms, water-lifting devices, automata and instruments.",
  },
  {
    name: "Āyurveda",
    field: "Medicine",
    description:
      "Caraka and Suśruta, the tridoṣa framework, surgery, pharmacology and preventive health.",
  },
  {
    name: "Paryāvaraṇa Śāstra",
    field: "Environment and Ecology",
    description:
      "Sacred groves, stepwells, water harvesting and an ethic of living with nature.",
  },
  {
    name: "Yuddha Vidyā",
    field: "Military Sciences",
    description:
      "Dhanurveda, fortification, military organisation and strategy in the Arthaśāstra.",
  },
  {
    name: "Rājya, Samāja va Śāsana Tantra",
    field: "State, Society and Polity",
    description:
      "Statecraft, economy and governance: the Arthaśāstra, sabhās and local self-rule.",
  },
];
