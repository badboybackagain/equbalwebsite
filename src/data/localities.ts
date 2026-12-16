export interface LocalityNode {
  id: string;
  name: string;
  zone: "Immediate Kharadi" | "North & Nagar Road Corridor" | "South & Across Mula Mutha" | "West & Airport Corridor";
  relationship: string;
  accessNote: string;
}

export const KHARADI_LOCALITIES: LocalityNode[] = [
  {
    id: "kharadi-centre",
    name: "Opposite Forest County, Gate No. 1 (Classroom)",
    zone: "Immediate Kharadi",
    relationship: "Central Equbal Classes Classroom in Kharadi",
    accessNote:
      "This Kharadi classroom hosts all mathematics lessons for Classes 7 to 12, weekly tests, and Free Sunday extra classes.",
  },
  {
    id: "forest-county",
    name: "Forest County",
    zone: "Immediate Kharadi",
    relationship: "Directly opposite Gate No. 1",
    accessNote:
      "Located immediately across Gate No. 1. Parents and students can reach the classroom directly from the residential gate.",
  },
  {
    id: "eon-it-park",
    name: "EON IT Park Area",
    zone: "Immediate Kharadi",
    relationship: "Adjacent commercial & residential hub in Kharadi",
    accessNote:
      "Situated right inside the EON Free Zone / Kharadi IT corridor, convenient for working parents dropping off their children after school.",
  },
  {
    id: "rakshak-nagar",
    name: "Rakshak Nagar",
    zone: "Immediate Kharadi",
    relationship: "Neighbouring residential pocket in Kharadi",
    accessNote:
      "Connected via internal Kharadi lanes toward the Forest County / EON Gate No. 1 stretch.",
  },
  {
    id: "thite-nagar",
    name: "Thite Nagar",
    zone: "Immediate Kharadi",
    relationship: "Central Kharadi residential neighbourhood",
    accessNote:
      "Accessible along the main Kharadi internal road network feeding toward EON Free Zone.",
  },
  {
    id: "kharadi-south",
    name: "Kharadi South",
    zone: "Immediate Kharadi",
    relationship: "Southern riverside residential belt of Kharadi",
    accessNote:
      "Direct local road connection northwards toward Forest County and Gate No. 1.",
  },
  {
    id: "chandan-nagar",
    name: "Chandan Nagar",
    zone: "West & Airport Corridor",
    relationship: "Western neighbour along Nagar Road",
    accessNote:
      "Connected straight across Kharadi Bypass toward Forest County for after school CBSE, ICSE, and HSC batches.",
  },
  {
    id: "wadgaon-sheri",
    name: "Wadgaon Sheri",
    zone: "West & Airport Corridor",
    relationship: "West of Kharadi Bypass",
    accessNote:
      "Accessible via Kharadi Bypass / Nagar Road corridor for families seeking dedicated Mathematics coaching.",
  },
  {
    id: "viman-nagar",
    name: "Viman Nagar",
    zone: "West & Airport Corridor",
    relationship: "Northwest along Nagar Road",
    accessNote:
      "Students can reach the classroom via Nagar Road and the link road between Kharadi and Viman Nagar.",
  },
  {
    id: "ramwadi",
    name: "Ramwadi",
    zone: "West & Airport Corridor",
    relationship: "Nagar Road transit corridor",
    accessNote:
      "Direct Nagar Road approach connecting eastwards into Kharadi.",
  },
  {
    id: "lohegaon",
    name: "Lohegaon",
    zone: "North & Nagar Road Corridor",
    relationship: "Northern residential belt",
    accessNote:
      "Connects southwards toward Kharadi Bypass and Nagar Road for afternoon and evening batches.",
  },
  {
    id: "wagholi",
    name: "Wagholi",
    zone: "North & Nagar Road Corridor",
    relationship: "Northeast along Pune to Ahmednagar Highway",
    accessNote:
      "Direct highway approach via Kharadi Bypass into the EON / Forest County classroom pocket.",
  },
  {
    id: "keshav-nagar",
    name: "Keshav Nagar",
    zone: "South & Across Mula Mutha",
    relationship: "Across the Mula Mutha River south of Kharadi",
    accessNote:
      "Connected via the Mundhwa to Kharadi bridge straight into Kharadi South and Forest County.",
  },
  {
    id: "mundhwa",
    name: "Mundhwa",
    zone: "South & Across Mula Mutha",
    relationship: "Southwest across Mundhwa to Kharadi bridge",
    accessNote:
      "Direct bridge connectivity across the river into Kharadi for regular weekday and Free Sunday classes.",
  },
  {
    id: "magarpatta",
    name: "Magarpatta",
    zone: "South & Across Mula Mutha",
    relationship: "South via Mundhwa to Magarpatta corridor",
    accessNote:
      "Accessible across the Mundhwa river crossing for students seeking focused Maths batches.",
  },
  {
    id: "hadapsar",
    name: "Hadapsar",
    zone: "South & Across Mula Mutha",
    relationship: "Southeast via Magarpatta to Mundhwa road",
    accessNote:
      "Connected northwards across the Mula Mutha crossing into Kharadi.",
  },
];
