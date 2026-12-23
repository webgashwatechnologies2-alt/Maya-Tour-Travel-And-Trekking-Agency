export type TrekItem = {
  name: string;
};

export type RegionTrek = {
  region: string;
  treks: TrekItem[];
};

export const regionTrekData: RegionTrek[] = [
  {
    region: "Shimla",
    treks: [
      { name: "Churdhar trek" },
      { name: "Buran pass trek" },
      { name: "Rupin pass trek" },
    ],
  },
  {
    region: "Kinnaur",
    treks: [
      { name: "Yulla kanda trek" },
      { name: "Kinnaur Kailash trek" },
      { name: "Bhabha pin pass trek" },
    ],
  },
  {
    region: "Spiti",
    treks: [
      { name: "Parang - la trek" },
    ],
  },
  {
    region: "Kullu Manali",
    treks: [
      { name: "Beas Kund trek" },
      { name: "Bhrigu lake trek" },
      { name: "lambhri pass trek" },
      { name: "Bijli Mahadev to Malana (Chanderkhani pass trek)" },
      { name: "Shreekhand Mahadev Kailash" },
    ],
  },
  {
    region: "Chamba",
    treks: [
      { name: "Manimahesh trek" },
    ],
  },
  {
    region: "Dharamshala / Dhauladhar",
    treks: [
      { name: "Triund trek" },
      { name: "Kareri lake trek" },
      { name: "Indra Har pass trek" },
      { name: "Seven lakes with Indrahar pass" },
      { name: "Jalsu pass trek" },
    ],
  },
  {
    region: "Lahul",
    treks: [
      { name: "Kang - la pass trek" },
    ],
  },
  {
    region: "Pin Parvati",
    treks: [
      { name: "Pin Parvati pass trek" },
    ],
  },
];
