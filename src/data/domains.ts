// Supplied reference text, pending institutional approval.
// Keep 12 slots: 11 approved reference entries + 1 pending official slot.
export type DomainEntry = {
  name: string;
  field: string;
  description: string;
  pending?: boolean;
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
  {
    name: "Twelfth Domain Pending",
    field: "Official title awaiting confirmation",
    description:
      "A twelfth chapter slot is reserved for the Knowledge Book spread (six chapters per page). Replace this pending entry in src/data/domains.ts once CIKS confirms the authoritative twelfth domain.",
    pending: true,
  },
];
