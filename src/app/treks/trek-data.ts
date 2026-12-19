export interface TrekData {
  kind?: "trek" | "tour";
  name: string;
  region: string;
  duration: string;
  price: string;
  altitude: string;
  distance: string;
  difficulty: string;
  bestTime: string;
  description: string;
  tags: string[];
  itinerary: Array<{
    day: string;
    title: string;
    description: string;
    highlights: string[];
  }>;
  highlights: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  packingList: Array<{
    category: string;
    items: string[];
  }>;
  fitness: string[];
  seasons: Array<{
    title: string;
    text: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  included?: string[];
  excluded?: string[];
  bookingSteps?: Array<{
    title: string;
    description: string;
  }>;
  cancellationPolicy?: Array<{
    timing: string;
    refund: string;
  }>;
  bookingNote?: string;
  galleryTitle?: string;
  otherTreks: Array<{
    name: string;
    href: string;
    duration: string;
  }>;
  images?: {
    main: string;
    leftTop: string;
    leftBottom: string;
    right: string;
  };
}

const commonPacking = [
  {
    category: "Clothing",
    items: ["Warm jacket", "Thermal wear", "Trek pants", "T-shirts", "Rain gear", "Warm cap"],
  },
  {
    category: "Footwear",
    items: ["Trekking shoes", "Wool socks", "Camp sandals"],
  },
  {
    category: "Essentials",
    items: ["Sunscreen SPF 50+", "Sunglasses", "Water bottle", "Energy snacks", "Headlamp", "First aid kit"],
  },
  {
    category: "Medical",
    items: ["Personal medications", "Altitude medicine", "Blister treatment"],
  },
];

const commonFitness = [
  "Build up regular walking stamina before departure",
  "Choose footwear and layers suited to the weather and trail",
  "Discuss health or altitude concerns with a qualified clinician",
];

const commonSeasons = [
  { title: "Summer (June - September)", text: "Clear skies, pleasant weather, and lush green landscapes. Ideal for most treks." },
  { title: "Autumn (October - Early November)", text: "Crisp weather with clear mountain views and golden forests." },
];

const IMG = {
  himachal: "/assets/cloned/images/himachal3.webp",
  snow: "/assets/cloned/images/shimlasnow.webp",
  valley: "/assets/cloned/images/ttvalley.webp",
  trek: "/assets/cloned/images/treaks.webp",
  bgtrek: "/assets/cloned/images/bgtreak.webp",
  himachalHd: "/assets/cloned/images/shimlahd.webp",
  peaks: "/assets/cloned/images/c4712b4033ee.webp",
  lake: "/assets/cloned/images/62cc0ff98e62.webp",
  bir: "/assets/cloned/images/41d00fc27d93.webp",
  spiti: "/assets/cloned/images/sptvalley.webp",
  spitiRoad: "/assets/cloned/images/spiti-valleyroadtrip.webp",
  spiti2: "/assets/cloned/images/sptroadtrip.webp",
  chamba: "/assets/cloned/images/chamba-valley.webp",
  kailash: "/assets/cloned/images/Kailash-Trek.webp",
  pinParvati: "/assets/cloned/images/pinpvt.webp",
  indrahar: "/assets/cloned/images/Indrahar-Trekking.webp",
  triund: "/assets/cloned/images/triundtreak.webp",
  triundPack: "/assets/cloned/images/triund-trek-backpacking.webp",
  himalayan: "/assets/cloned/images/heorbaner3.webp",
  himalayan2: "/assets/cloned/images/heorbaner2.webp",
  trekburan1: "/assets/cloned/images/buran2.webp",
  trekburan2: "/assets/cloned/images/Buran-Ghati-Trek.webp",
  trekburan3: "/assets/cloned/images/buran3.webp",
  trekburan4: "/assets/cloned/images/buran4.webp",
  Rupin1: "/assets/cloned/images/Rupin1.webp",
  Rupin2: "/assets/cloned/images/rupinpass2.webp",
  Rupin3: "/assets/cloned/images/rupinpass3.webp",
  Rupin4: "/assets/cloned/images/rupinpass4.webp",
  yulla1: "/assets/cloned/images/Yulla1.webp",
  yulla2: "/assets/cloned/images/Yulla2.webp",
  yulla3: "/assets/cloned/images/yulla3.webp",
  yulla4: "/assets/cloned/images/yulla4.webp",
  kailash1: "/assets/cloned/images/Kailash-Trek.webp",
  kailash2: "/assets/cloned/images/kailash2.webp",
  kailash3: "/assets/cloned/images/Kailash4.webp",
  kailash4: "/assets/cloned/images/Kailash3.webp",
  Bhabha1: "/assets/cloned/images/bhabha1.webp",
  Bhabha2: "/assets/cloned/images/bhabha2.webp",
  Bhabha3: "/assets/cloned/images/bhabha3.webp",
  Bhabha4: "/assets/cloned/images/bhabha4.webp",
  parang1: "/assets/cloned/images/Parang1.webp",
  parang2: "/assets/cloned/images/Parang2.webp",
  parang3: "/assets/cloned/images/Parang3.webp",
  parang4: "/assets/cloned/images/Parang4.webp",
  beas1: "/assets/cloned/images/beas1.webp",
  beas2: "/assets/cloned/images/beas2.webp",
  beas3: "/assets/cloned/images/beas3.webp",
  beas4: "/assets/cloned/images/beas4.webp",
  bhrigu1: "/assets/cloned/images/Bhrigu1.webp",
  bhrigu2: "/assets/cloned/images/Bhrigu2.webp",
  bhrigu3: "/assets/cloned/images/Bhrigu3.webp",
  bhrigu4: "/assets/cloned/images/Bhrigu4.webp",
  lambri1: "/assets/cloned/images/Lambri1.webp",
  lambri2: "/assets/cloned/images/Lambri2.webp",
  lambri3: "/assets/cloned/images/Lambri3.webp",
  lambri4: "/assets/cloned/images/Lambri4.webp",
  bijli1: "/assets/cloned/images/Bijli1.webp",
  bijli2: "/assets/cloned/images/Bijli2.webp",
  bijli3: "/assets/cloned/images/Bijli3.webp",
  bijli4: "/assets/cloned/images/Bijli4.webp",
  pinParvati1: "/assets/cloned/images/Pin-Parvati2.webp",
  pinParvati2: "/assets/cloned/images/Pin-Parvati1.webp",
  pinParvati3: "/assets/cloned/images/Pin-Parvati4.webp",
  pinParvati4: "/assets/cloned/images/Pin-Parvati3.webp",
  shreekhand1: "/assets/cloned/images/Shreekhand3.webp",
  shreekhand2: "/assets/cloned/images/Shreekhand2.webp",
  shreekhand3: "/assets/cloned/images/Shreekhand1.webp",
  shreekhand4: "/assets/cloned/images/Shreekhand4.webp",
  devropa1: "/assets/cloned/images/Dev-Ropa1.webp",
  devropa2: "/assets/cloned/images/Dev-Ropa2.webp",
  devropa3: "/assets/cloned/images/Dev-Ropa3.webp",
  devropa4: "/assets/cloned/images/Dev-Ropa4.webp",
  manimahesh1: "/assets/cloned/images/manimahesh1.webp",
  manimahesh2: "/assets/cloned/images/manimahesh2.webp",
  manimahesh3: "/assets/cloned/images/manimahesh3.webp",
  manimahesh4: "/assets/cloned/images/manimahesh4.webp",
  triund1: "/assets/cloned/images/Triund1.webp",
  triund2: "/assets/cloned/images/Triund2.webp",
  triund3: "/assets/cloned/images/Triund3.webp",
  triund4: "/assets/cloned/images/triund-trek-backpacking.webp",
  kareri1: "/assets/cloned/images/Kareri1.webp",
  kareri2: "/assets/cloned/images/Kareri2.webp",
  kareri3: "/assets/cloned/images/Kareri3.webp",
  kareri4: "/assets/cloned/images/Kareri4.webp",
  indrahar1: "/assets/cloned/images/Indrahar-Trekking.webp",
  indrahar2: "/assets/cloned/images/Indrahar2.webp",
  indrahar3: "/assets/cloned/images/Indrahar3.webp",
  indrahar4: "/assets/cloned/images/Indrahar4.webp",
  sevenlakes1: "/assets/cloned/images/seven1.webp",
  sevenlakes2: "/assets/cloned/images/seven2.webp",
  sevenlakes3: "/assets/cloned/images/seven3.webp",
  sevenlakes4: "/assets/cloned/images/seven4.webp",
  jalsu1: "/assets/cloned/images/Jalsu1.webp",
  jalsu2: "/assets/cloned/images/Jalsu2.webp",
  jalsu3: "/assets/cloned/images/Jalsu3.webp",
  jalsu4: "/assets/cloned/images/Jalsu4.webp",
  kangla1: "/assets/cloned/images/Kang1.webp",
  kangla2: "/assets/cloned/images/Kang2.webp",
  kangla3: "/assets/cloned/images/Kang3.webp",
  kangla4: "/assets/cloned/images/Kang4.webp",
  ghepan1: "/assets/cloned/images/Ghepan1.webp",
  ghepan2: "/assets/cloned/images/Ghepan2.webp",
  ghepan3: "/assets/cloned/images/Ghepan3.webp",
  ghepan4: "/assets/cloned/images/Ghepan4.webp",
  hmta1: "/assets/cloned/images/hmta1.webp",
  hmta2: "/assets/cloned/images/hmta2.jpg",
  hmta3: "/assets/cloned/images/hampta-pass-trek.webp",
  hmta4: "/assets/cloned/images/hmta4.webp",
  snow1: "/assets/cloned/images/snowlap1.webp",
  snow2: "/assets/cloned/images/snowlap2.webp",
  snow3: "/assets/cloned/images/snowlap3.webp",
  snow4: "/assets/cloned/images/snowlap4.webp",
  great1: "/assets/cloned/images/greathimalaya1.webp",
  great2: "/assets/cloned/images/greathimalaya2.webp",
  great3: "/assets/cloned/images/greathimalaya3.webp",
  great4: "/assets/cloned/images/greathimalaya4.webp",
  spitiRoadexp1: "/assets/cloned/images/Expedition3.webp",
  spitiRoadexp2: "/assets/cloned/images/Expedition2.webp",
  spitiRoadexp3: "/assets/cloned/images/Expedition1.webp",
  spitiRoadexp4: "/assets/cloned/images/Expedition4.webp",
  kinnaurexp1: "/assets/cloned/images/Kinnaurexp1.webp",
  kinnaurexp2: "/assets/cloned/images/Kinnaurexp2.webp",
  kinnaurexp3: "/assets/cloned/images/Kinnaurexp3.webp",
  kinnaurexp4: "/assets/cloned/images/Kinnaurexp4.webp",
  triundnew1: "/assets/cloned/images/triundnew1.webp",
  triundnew2: "/assets/cloned/images/triundnew2.webp",
  triundnew3: "/assets/cloned/images/triundnew3.webp",
  triundnew4: "/assets/cloned/images/triundnew4.webp",
  lambrinew1: "/assets/cloned/images/lambrinew1.webp",
  lambrinew2: "/assets/cloned/images/lambrinew2.webp",
  lambrinew3: "/assets/cloned/images/lambrinew3.webp",
  lambrinew4: "/assets/cloned/images/lambrinew4.webp",

};

export const trekImages: Record<string, TrekData["images"]> = {
  "buran-pass-trek": { main: IMG.trekburan1, leftTop: IMG.trekburan2, leftBottom: IMG.trekburan3, right: IMG.trekburan4 },
  "rupin-pass-trek": { main: IMG.Rupin1, leftTop: IMG.Rupin2, leftBottom: IMG.Rupin3, right: IMG.Rupin4 },
  "yulla-kanda-trek": { main: IMG.yulla1, leftTop: IMG.yulla2, leftBottom: IMG.yulla3, right: IMG.yulla4 },
  "kinnaur-kailash-trek": { main: IMG.kailash1, leftTop: IMG.kailash2, leftBottom: IMG.kailash3, right: IMG.kailash4 },
  "bhabha-pin-pass-trek": { main: IMG.Bhabha1, leftTop: IMG.Bhabha2, leftBottom: IMG.Bhabha3, right: IMG.Bhabha4 },
  "parang-la-trek": { main: IMG.parang1, leftTop: IMG.parang2, leftBottom: IMG.parang3, right: IMG.parang4 },
  "beas-kund-trek": { main: IMG.beas1, leftTop: IMG.beas2, leftBottom: IMG.beas3, right: IMG.beas4 },
  "bhrigu-lake-trek": { main: IMG.bhrigu1, leftTop: IMG.bhrigu2, leftBottom: IMG.bhrigu3, right: IMG.bhrigu4 },
  "hampta-pass-with-chandratal-lake": { main: IMG.hmta1, leftTop: IMG.hmta2, leftBottom: IMG.hmta3, right: IMG.hmta4 },
  "lambri-pass-trek": { main: IMG.lambri1, leftTop: IMG.lambri2, leftBottom: IMG.lambri3, right: IMG.lambri4 },
  "bijli-mahadev-to-malana-chanderkhani-pass-trek": { main: IMG.bijli1, leftTop: IMG.bijli2, leftBottom: IMG.bijli3, right: IMG.bijli4 },
  "pin-parvati-pass-trek": { main: IMG.pinParvati1, leftTop: IMG.pinParvati2, leftBottom: IMG.pinParvati3, right: IMG.pinParvati4 },
  "shreekhand-mahadev-kailash": { main: IMG.shreekhand1, leftTop: IMG.shreekhand2, leftBottom: IMG.shreekhand3, right: IMG.shreekhand4 },
  "dev-ropa-trek": { main: IMG.devropa1, leftTop: IMG.devropa2, leftBottom: IMG.devropa3, right: IMG.devropa4 },
  "manimahesh-trek": { main: IMG.manimahesh1, leftTop: IMG.manimahesh2, leftBottom: IMG.manimahesh3, right: IMG.manimahesh4 },
  "triund-trek": { main: IMG.triund1, leftTop: IMG.triund2, leftBottom: IMG.triund3, right: IMG.triund4 },
  "kareri-lake-trek": { main: IMG.kareri1, leftTop: IMG.kareri2, leftBottom: IMG.kareri3, right: IMG.kareri4 },
  "indrahar-pass-trek": { main: IMG.indrahar1, leftTop: IMG.indrahar2, leftBottom: IMG.indrahar3, right: IMG.indrahar4 },
  "seven-lakes-with-indrahar-pass": { main: IMG.sevenlakes1, leftTop: IMG.sevenlakes2, leftBottom: IMG.sevenlakes3, right: IMG.sevenlakes4 },
  "jalsu-pass-trek": { main: IMG.jalsu1, leftTop: IMG.jalsu2, leftBottom: IMG.jalsu3, right: IMG.jalsu4 },
  "kang-la-pass-trek": { main: IMG.kangla1, leftTop: IMG.kangla2, leftBottom: IMG.kangla3, right: IMG.kangla4 },
  "ghepan-lake-trek": { main: IMG.ghepan1, leftTop: IMG.ghepan2, leftBottom: IMG.ghepan3, right: IMG.ghepan4 },
  "great-himalayan-national-park": { main: IMG.great1, leftTop: IMG.great2, leftBottom: IMG.great3, right: IMG.great4 },
  "snow-leopard-snow-expedition": { main: IMG.snow1, leftTop: IMG.snow2, leftBottom: IMG.snow3, right: IMG.snow4 },
  "4x4-spiti-expedition": { main: IMG.spitiRoadexp1, leftTop: IMG.spitiRoadexp2, leftBottom: IMG.spitiRoadexp3, right: IMG.spitiRoadexp4 },
  "winter-spiti-kinnaur-4x4-expedition": { main: IMG.kinnaurexp1, leftTop: IMG.kinnaurexp2, leftBottom: IMG.kinnaurexp3, right: IMG.kinnaurexp4 },
  "triund-snowline-lacagot-winter-trek-lahesh-cave": { main: IMG.triundnew1, leftTop: IMG.triundnew2, leftBottom: IMG.triundnew3, right: IMG.triundnew4 },
  "lambri-pass-winter-trek": { main: IMG.lambrinew1, leftTop: IMG.lambrinew2, leftBottom: IMG.lambrinew3, right: IMG.lambrinew4 },
};

export const treks: Record<string, TrekData> = {
  "buran-pass-trek": {
    name: "Buran Pass Trek",
    region: "Shimla",
    duration: "4-5 Days",
    price: "₹28,999",
    altitude: "4,500 m (14,764 ft)",
    distance: "~25 km round trip",
    difficulty: "Moderate",
    bestTime: "May to October",
    description: "A stunning trek through the lush green valleys of Shimla, offering panoramic views of the Himalayan ranges and pristine alpine meadows.",
    tags: ["CUSTOMIZABLE", "4-5 Days", "4.7 (95+ Reviews)", "Verified Trek"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Acclimatization", description: "Drive from Shimla to Buran village. Short acclimatization walk through pine forests. Overnight in camps.", highlights: ["Scenic drive", "Forest walk", "Camp setup"] },
      { day: "Day 2", title: "Trek to Buran Pass Base", description: "Trek through meadows and rhododendron forests. Reach base camp with stunning mountain views.", highlights: ["Alpine meadows", "Rhododendron forests", "Mountain views"] },
      { day: "Day 3", title: "Summit Day", description: "Early morning climb to Buran Pass. Enjoy 360° Himalayan views. Descend to base camp.", highlights: ["Summit climb", "Panoramic views", "Photography"] },
      { day: "Day 4", title: "Descent & Return", description: "Leisurely descent to Buran village. Drive back to Shimla.", highlights: ["Forest descent", "Village visit", "Return journey"] },
    ],
    highlights: [
      { icon: "mountain", title: "High Pass", description: "Cross the scenic Buran Pass at 4,500m" },
      { icon: "leaf", title: "Alpine Meadows", description: "Beautiful green meadows with wildflowers" },
      { icon: "camera", title: "Himalayan Views", description: "Stunning views of snow-capped peaks" },
      { icon: "temple", title: "Local Culture", description: "Experience traditional mountain village life" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Buran Pass Trek?", answer: "Moderate difficulty. Suitable for beginners with basic fitness." },
      { question: "What is the best time?", answer: "May to October when the pass is snow-free and weather is pleasant." },
      { question: "What fitness level is needed?", answer: "Ability to walk 6-7 hours per day with good cardiovascular endurance." },
      { question: "Can beginners do this trek?", answer: "Yes, it's suitable for beginners with basic fitness level." },
    ],
    otherTreks: [
      { name: "Churdhar Trek", href: "/treks/churdhar-trek", duration: "2-3 Days" },
      { name: "Rupin Pass Trek", href: "/treks/rupin-pass-trek", duration: "7-8 Days" },
    ],
  },

  "rupin-pass-trek": {
    name: "Rupin Pass Trek",
    region: "Shimla",
    duration: "7-8 Days",
    price: "₹28,999",
    altitude: "4,650 m (15,255 ft)",
    distance: "~52 km",
    difficulty: "Moderate to Difficult",
    bestTime: "May to October",
    description: "One of India's most dramatic treks, crossing the Rupin Pass through lush valleys, waterfalls, and ancient villages of the Himalayas.",
    tags: ["POPULAR", "7-8 Days", "4.9 (210+ Reviews)", "Verified Trek"],
    itinerary: [
      { day: "Day 1", title: "Jhaka to Gair", description: "Trek through dense forests and terraced fields. Overnight in Gair.", highlights: ["Forest trail", "Terraced fields", "Village stay"] },
      { day: "Day 2", title: "Gair to Batas", description: "Continue through oak and rhododendron forests. Reach Batas.", highlights: ["Oak forests", "Rhododendron blooms", "Mountain views"] },
      { day: "Day 3", title: "Batas to Chel", description: "Trek along the river valley with cascading waterfalls.", highlights: ["Waterfalls", "River views", "Scenic trail"] },
      { day: "Day 4", title: "Chel to Nada", description: "Climb towards higher elevations with panoramic views.", highlights: ["Elevation gain", "Panoramic views", "Alpine terrain"] },
      { day: "Day 5", title: "Nada to Darwa Pass", description: "Approach the pass with dramatic landscapes.", highlights: ["Pass approach", "Mountain peaks", "Photography"] },
      { day: "Day 6", title: "Rupin Pass Crossing", description: "Cross the legendary Rupin Pass at 4,650m. Descend into the valley.", highlights: ["Pass crossing", "Glacier views", "Descent"] },
      { day: "Day 7", title: "Rupa to Joshimath", description: "Trek to Rupa then descend to Joshimath.", highlights: ["Final descent", "Village visit", "Accommodation"] },
      { day: "Day 8", title: "Return to Shimla", description: "Drive back to Shimla with memories of the epic trek.", highlights: ["Scenic drive", "Farewell"] },
    ],
    highlights: [
      { icon: "mountain", title: "Rupin Pass", description: "Cross the famous 4,650m pass" },
      { icon: "leaf", title: "Lush Valleys", description: "Traverse through pristine Himalayan valleys" },
      { icon: "camera", title: "Waterfalls", description: "Encounter stunning cascading waterfalls" },
      { icon: "temple", title: "Ancient Villages", description: "Visit traditional mountain villages" },
    ],
    packingList: commonPacking,
    fitness: ["Ability to walk 8-9 hours per day", "High stamina", "Prior trekking experience recommended"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Rupin Pass Trek?", answer: "Moderate to difficult. Requires good fitness and prior experience." },
      { question: "What is the best time?", answer: "May to October when the pass is accessible." },
      { question: "How long is the trek?", answer: "7-8 days including travel from Shimla." },
      { question: "Is it suitable for beginners?", answer: "Recommended for intermediate trekkers with prior experience." },
    ],
    otherTreks: [
      { name: "Churdhar Trek", href: "/treks/churdhar-trek", duration: "2-3 Days" },
      { name: "Buran Pass Trek", href: "/treks/buran-pass-trek", duration: "4-5 Days" },
    ],
  },

  "yulla-kanda-trek": {
    name: "Yulla Kanda Trek",
    region: "Kinnaur",
    duration: "2-3 Days",
    price: "₹4,999",
    altitude: "4,989 m (16,371 ft)",
    distance: "~8 km round trip",
    difficulty: "Moderate",
    bestTime: "June to September",
    description: "A short but rewarding trek to Yulla Kanda, one of the highest peaks in Kinnaur offering breathtaking views of the Karakoram range.",
    tags: ["CUSTOMIZABLE", "2-3 Days", "4.6 (78+ Reviews)", "Verified Trek"],
    itinerary: [
      { day: "Day 1", title: "Drive & Trek", description: "Drive from Kalpa to Chhitkul. Trek through apple orchards to Yulla Kanda base. Overnight camp.", highlights: ["Apple orchards", "Village views", "Camp setup"] },
      { day: "Day 2", title: "Summit Day", description: "Early morning trek to Yulla Kanda summit. Witness sunrise over Karakoram peaks.", highlights: ["Summit climb", "Sunrise views", "Karakoram views"] },
      { day: "Day 3", title: "Return", description: "Descend back to Chhitkul and drive to Kalpa.", highlights: ["Descent", "Village visit", "Return"] },
    ],
    highlights: [
      { icon: "mountain", title: "High Peak", description: "Climb to 4,989m with Karakoram views" },
      { icon: "leaf", title: "Apple Orchards", description: "Trek through picturesque orchards" },
      { icon: "camera", title: "Sunrise Views", description: "Stunning sunrise over snow peaks" },
      { icon: "temple", title: "Kinnaur Culture", description: "Experience unique local traditions" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Yulla Kanda?", answer: "Moderate difficulty with steep sections near summit." },
      { question: "Best time to visit?", answer: "June to September for clear weather." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient for this short trek." },
      { question: "Where does it start?", answer: "From Chhitkul village near Kalpa." },
    ],
    otherTreks: [
      { name: "Kinnaur Kailash Trek", href: "/treks/kinnaur-kailash-trek", duration: "7-8 Days" },
      { name: "Bhabha Pin Pass", href: "/treks/bhabha-pin-pass-trek", duration: "6-7 Days" },
    ],
  },

  "kinnaur-kailash-trek": {
    name: "Kinnaur Kailash Trek",
    region: "Kinnaur",
    duration: "7-8 Days",
    price: "₹14,999",
    altitude: "6,050 m (19,849 ft)",
    distance: "~45 km",
    difficulty: "Difficult",
    bestTime: "June to September",
    description: "A pilgrimage trek to Kinnaur Kailash, a sacred peak revered by locals, offering spiritual and adventure experiences.",
    tags: ["POPULAR", "7-8 Days", "4.8 (156+ Reviews)", "Spiritual Trek"],
    itinerary: [
      { day: "Day 1", title: "Kalpa to Morang", description: "Drive to Morang and start trek through pine forests.", highlights: ["Forest drive", "Village visit", "Base camp"] },
      { day: "Day 2", title: "Morang to Sangla", description: "Trek through valleys with views of Kinnaur peaks.", highlights: ["Valley trek", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Sangla to Rakchham", description: "Continue through apple orchards and villages.", highlights: ["Orchards", "Village culture", "River views"] },
      { day: "Day 4", title: "Rakchham to Base Camp", description: "Reach base camp below Kinnaur Kailash.", highlights: ["Base camp", "Sacred peak views", "Acclimatization"] },
      { day: "Day 5", title: "Sacred Summit", description: "Trek to sacred summit of Kinnaur Kailash.", highlights: ["Sacred summit", "Prayer ceremony", "Spiritual experience"] },
      { day: "Day 6", title: "Return to Base", description: "Descend back to base camp.", highlights: ["Descent", "Rest"] },
      { day: "Day 7", title: "Return to Sangla", description: "Trek back to Sangla valley.", highlights: ["Valley descent", "Village stay"] },
      { day: "Day 8", title: "Return to Kalpa", description: "Drive back to Kalpa.", highlights: ["Scenic drive", "Farewell"] },
    ],
    highlights: [
      { icon: "temple", title: "Sacred Peak", description: "Visit the revered Kinnaur Kailash summit" },
      { icon: "mountain", title: "High Altitude", description: "Trek to 6,050m elevation" },
      { icon: "leaf", title: "Apple Orchards", description: "Pass through famous Kinnaur orchards" },
      { icon: "camera", title: "Mountain Views", description: "Views of Himachal and Tibet ranges" },
    ],
    packingList: commonPacking,
    fitness: ["High stamina required", "Prior high-altitude experience", "Good physical conditioning"],
    seasons: [
      { title: "Summer (June - August)", text: "Best weather with clear views" },
      { title: "Autumn (September)", text: "Clear skies and golden landscapes" },
    ],
    faqs: [
      { question: "How difficult is Kinnaur Kailash?", answer: "Difficult trek requiring good fitness and acclimatization." },
      { question: "Is it a religious trek?", answer: "Yes, it's a sacred pilgrimage to local deity." },
      { question: "Best time to visit?", answer: "June to September for safe conditions." },
      { question: "Fitness required?", answer: "High stamina and prior trekking experience essential." },
    ],
    otherTreks: [
      { name: "Yulla Kanda Trek", href: "/treks/yulla-kanda-trek", duration: "2-3 Days" },
      { name: "Bhabha Pin Pass", href: "/treks/bhabha-pin-pass-trek", duration: "6-7 Days" },
    ],
  },

  "bhabha-pin-pass-trek": {
    name: "Bhabha Pin Pass Trek",
    region: "Kinnaur",
    duration: "6-7 Days",
    price: "₹28,999",
    altitude: "5,885 m (19,308 ft)",
    distance: "~35 km",
    difficulty: "Difficult",
    bestTime: "June to September",
    description: "A challenging high-altitude trek crossing the Bhabha Pin Pass, connecting Kinnaur to Spiti through dramatic landscapes.",
    tags: ["CHALLENGING", "6-7 Days", "4.7 (89+ Reviews)", "High Altitude"],
    itinerary: [
      { day: "Day 1", title: "Nako to Base", description: "Drive to Nako and start trek to base camp.", highlights: ["Nako village", "Base camp", "Acclimatization"] },
      { day: "Day 2", title: "Base to Moraine", description: "Trek through moraine fields towards pass.", highlights: ["Moraine terrain", "Glacier views", "High altitude"] },
      { day: "Day 3", title: "Bhabha Pin Pass", description: "Cross the challenging pass at 5,885m.", highlights: ["Pass crossing", "Glacier descent", "Extreme altitude"] },
      { day: "Day 4", title: "Descend to Pin Valley", description: "Descend into Pin Valley with unique landscapes.", highlights: ["Pin Valley", "Desert terrain", "Unique flora"] },
      { day: "Day 5", title: "Pin Valley to Kibber", description: "Trek through Pin Valley to Kibber village.", highlights: ["Pin Valley", "Kibber village", "Himalayan views"] },
      { day: "Day 6", title: "Kibber to Manali", description: "Drive back to Manali.", highlights: ["Scenic drive", "Return"] },
      { day: "Day 7", title: "Manali to Shimla", description: "Continue journey to Shimla.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "mountain", title: "High Pass", description: "Cross at 5,885m altitude" },
      { icon: "eye", title: "Glacier Views", description: "Witness massive glaciers" },
      { icon: "leaf", title: "Pin Valley", description: "Explore unique high-altitude desert" },
      { icon: "camera", title: "Dramatic Landscapes", description: "Stark mountain beauty" },
    ],
    packingList: commonPacking,
    fitness: ["Very high stamina required", "Prior high-altitude experience essential", "Proper acclimatization needed"],
    seasons: [
      { title: "Summer (June - July)", text: "Best weather for crossing" },
      { title: "Autumn (August - September)", text: "Clear views but colder" },
    ],
    faqs: [
      { question: "How difficult is this trek?", answer: "Very difficult. Requires experience and excellent fitness." },
      { question: "Best time to attempt?", answer: "June to September when pass is open." },
      { question: "Is it suitable for beginners?", answer: "Not recommended for beginners due to extreme altitude." },
      { question: "What should I prepare?", answer: "Proper acclimatization and physical training essential." },
    ],
    otherTreks: [
      { name: "Kinnaur Kailash", href: "/treks/kinnaur-kailash-trek", duration: "7-8 Days" },
      { name: "Parang La Trek", href: "/treks/parang-la-trek", duration: "10-11 Days" },
    ],
  },

  "parang-la-trek": {
    name: "Parang La Trek",
    region: "Spiti",
    duration: "10-11 Days",
    price: "₹24,999",
    altitude: "5,590 m (18,333 ft)",
    distance: "~75 km",
    difficulty: "Difficult",
    bestTime: "July to September",
    description: "An epic high-altitude trek connecting Spiti Valley to Ladakh via the challenging Parang La pass.",
    tags: ["EPIC", "10-11 Days", "4.9 (134+ Reviews)", "High Altitude"],
    itinerary: [
      { day: "Day 1", title: "Kaza to Kibber", description: "Drive to Kibber and start acclimatization.", highlights: ["Kibber village", "Acclimatization", "High altitude prep"] },
      { day: "Day 2", title: "Kibber to Parang", description: "Trek through high-altitude desert towards Parang.", highlights: ["Desert trek", "Mountain views", "River valley"] },
      { day: "Day 3", title: "Parang to Camp", description: "Continue through valley towards base.", highlights: ["Valley trek", "Scenic route", "Overnight camp"] },
      { day: "Day 4", title: "Approach Parang La", description: "Trek to base camp below the pass.", highlights: ["Base camp", "Glacier views", "Pass approach"] },
      { day: "Day 5", title: "Parang La Crossing", description: "Cross the challenging pass at 5,590m.", highlights: ["Pass crossing", "Glacier descent", "Extreme altitude"] },
      { day: "Day 6", title: "Descend to Karzok", description: "Descend into Rupshu Valley to Karzok.", highlights: ["Rupshu Valley", "Karzok village", "Descent"] },
      { day: "Day 7", title: "Karzok to Tso Moriri", description: "Trek to Tso Moriri Lake.", highlights: ["Tso Moriri", "High-altitude lake", "Wildlife"] },
      { day: "Day 8", title: "Tso Moriri to Leh", description: "Trek/drive to Leh.", highlights: ["Return journey", "Leh views"] },
      { day: "Day 9", title: "Leh Acclimatization", description: "Rest and acclimatize in Leh.", highlights: ["Leh city", "Acclimatization", "Rest"] },
      { day: "Day 10", title: "Leh to Manali", description: "Drive through high passes to Manali.", highlights: ["High passes", "Scenic drive", "Manali arrival"] },
      { day: "Day 11", title: "Return to Shimla", description: "Continue journey back.", highlights: ["Return"] },
    ],
    highlights: [
      { icon: "mountain", title: "Parang La", description: "Cross the legendary 5,590m pass" },
      { icon: "eye", title: "Tso Moriri", description: "Visit stunning high-altitude lake" },
      { icon: "leaf", title: "Rupshu Valley", description: "Traverse remote Himalayan valley" },
      { icon: "camera", title: "Extreme Landscapes", description: "Witness barren beauty of Trans-Himalayas" },
    ],
    packingList: commonPacking,
    fitness: ["Very high stamina required", "Prior high-altitude trekking essential", "Excellent physical conditioning"],
    seasons: [
      { title: "Summer (July - August)", text: "Best weather for crossing" },
      { title: "Early Autumn (September)", text: "Clear views but very cold" },
    ],
    faqs: [
      { question: "How difficult is Parang La?", answer: "Very difficult. Requires significant experience and fitness." },
      { question: "Best time to attempt?", answer: "July to September only." },
      { question: "Is it suitable for beginners?", answer: "Not recommended. Only for experienced high-altitude trekkers." },
      { question: "What permits are needed?", answer: "Inner Line Permit required for Spiti/Ladakh region." },
    ],
    otherTreks: [
      { name: "Bhabha Pin Pass", href: "/treks/bhabha-pin-pass-trek", duration: "6-7 Days" },
      { name: "Kinnaur Kailash", href: "/treks/kinnaur-kailash-trek", duration: "7-8 Days" },
    ],
  },

  "beas-kund-trek": {
    name: "Beas Kund Trek",
    region: "Kullu Manali",
    duration: "3-4 Days",
    price: "₹6,999",
    altitude: "3,700 m (12,139 ft)",
    distance: "~16 km round trip",
    difficulty: "Easy to Moderate",
    bestTime: "May to October",
    description: "A scenic trek to the sacred Beas Kund lake, offering stunning views of the Three Sisters peaks and easy accessibility.",
    tags: ["FAMILY FRIENDLY", "3-4 Days", "4.8 (320+ Reviews)", "Verified Trek"],
    itinerary: [
      { day: "Day 1", title: "Manali to Solang", description: "Drive to Solang Valley and start trek.", highlights: ["Solang Valley", "Trek start", "Forest trail"] },
      { day: "Day 2", title: "Trek to Beas Kund", description: "Trek to sacred Beas Kund lake.", highlights: ["Sacred lake", "Mountain views", "Prayers"] },
      { day: "Day 3", title: "Return to Solang", description: "Descend back to Solang Valley.", highlights: ["Descent", "Valley views"] },
      { day: "Day 4", title: "Return to Manali", description: "Drive back to Manali.", highlights: ["Manali return"] },
    ],
    highlights: [
      { icon: "temple", title: "Sacred Lake", description: "Visit the revered Beas Kund" },
      { icon: "mountain", title: "Three Sisters", description: "Views of famous mountain peaks" },
      { icon: "leaf", title: "Easy Trail", description: "Gentle trek suitable for all" },
      { icon: "camera", title: "Perfect Photos", description: "Great photography opportunities" },
    ],
    packingList: commonPacking,
    fitness: ["Basic fitness sufficient", "No prior experience needed"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Beas Kund?", answer: "Easy to moderate. Suitable for beginners and families." },
      { question: "Best time to visit?", answer: "May to October for clear weather." },
      { question: "Is it suitable for children?", answer: "Yes, suitable for children above 10 with supervision." },
      { question: "How long does it take?", answer: "3-4 days including travel." },
    ],
    otherTreks: [
      { name: "Bhrigu Lake Trek", href: "/treks/bhrigu-lake-trek", duration: "2-3 Days" },
      { name: "Lambri Pass", href: "/treks/lambri-pass-trek", duration: "3-4 Days" },
    ],
  },

  "bhrigu-lake-trek": {
    name: "Bhrigu Lake Trek",
    region: "Kullu Manali",
    duration: "3 Days",
    price: "Price on request",
    altitude: "4,300 m (14,100 ft)",
    distance: "Not specified in brochure",
    difficulty: "Moderate",
    bestTime: "Confirm dates when booking",
    description: "Trek to Tranquility — Bhrigu Lake Awaits You. Transport, meals, stay, tour guide, sightseeing, and photography.",
    tags: ["BHRIGU LAKE TREK", "3 Days", "Moderate", "4,300 m"],
    itinerary: [
      {
        day: "Day 1",
        title: "Old Manali to Moridugh (2,900 m), 3-4 hrs trek",
        description: "Drive duration: 1 hour. Trek duration: 4-5 hours. Trek difficulty: Moderate. Altitude gain: 9,500 ft. Begin your adventure in Old Manali. After freshening up, drive to Kulang, the trek's starting point. Follow an ancient British-era route through dense forests as you ascend to Moridugh. The scenic trail offers breathtaking views and leads to a campsite at 9,500 ft, where you can capture stunning sunset photographs against the Dhauladhar range. Overnight stay at the campsite.",
        highlights: ["Moridugh: ancient British route through forests", "Bhrigu: Pool of God", "Himalayan pine, oak, and maple forests"],
      },
      {
        day: "Day 2",
        title: "Trek to Bhrigu Lake (4,300 m), 7-8 hrs trek",
        description: "Trek duration: 6-7 hours. Trek difficulty: Moderate to Challenging. Altitude gain: 14,100 ft. Start your day with an early morning breakfast before embarking on the trek to Bhrigu Lake. This trail offers panoramic views of the Dhauladhar Range, including Hanuman Tibba (5,928 m), Manali Peak, and Friendship Peak. Expect snow-covered paths, adding an adventurous touch to the journey. Upon reaching Bhrigu Lake, soak in its spiritual significance as it is believed to be the meditation site of Rishi Bhrigu. Spend time admiring the serene waters, capturing photographs, and embracing the sacred atmosphere before trekking back to the campsite. End the day with a bonfire and a cosy overnight stay.",
        highlights: ["Bhrigu Lake", "Dhauladhar Range", "Hanuman Tibba, Manali Peak, and Friendship Peak"],
      },
      {
        day: "Day 3",
        title: "Trek back to Kulang & drive to Old Manali (3-4 hrs)",
        description: "Trek duration: 3 hours. Trek difficulty: Easy Descent. Altitude loss: 9,500 ft to Kulang village. After breakfast, begin your descent from Moridugh to Kulang village, retracing the scenic route from the first day. The downhill trek takes approximately 3 hours, offering one last chance to soak in the lush forests and mountain views. Upon reaching Kulang village, a vehicle will be ready to drive you back to Old Manali, marking the end of an unforgettable adventure filled with stunning landscapes and cherished memories. Meals: Bed Tea & Breakfast.",
        highlights: ["Moridugh forest descent", "Kulang village", "Drive back to Old Manali"],
      },
    ],
    highlights: [
      { icon: "leaf", title: "Moridugh", description: "Follow the ancient British route through forests." },
      { icon: "temple", title: "Bhrigu", description: "Known as the Pool of God." },
      { icon: "mountain", title: "Himalayan flora", description: "Walk through pine, oak, and maple forests." },
    ],
    packingList: [
      {
        category: "Trek essentials",
        items: ["Rucksack", "Dry clothes", "Trekking Shoes", "Photo ID proof", "Gloves", "Warm Hat", "Socks", "Water Bottle", "Torch", "Sunglasses", "Raincoat", "Toothbrush"],
      },
      {
        category: "Woollen clothing",
        items: ["Jacket (at least 2 pairs)", "Gloves", "Thermals", "2 Waterproof Tracksuits/Trousers"],
      },
      {
        category: "Personal care",
        items: ["Bath Towel & Napkin", "Sanitary Requisites: Bath Soap, Toothpaste & Shampoo etc."],
      },
    ],
    fitness: [],
    seasons: [],
    faqs: [],
    included: [
      "Sleeping bag & Mattress.",
      "Dining tent",
      "Toilet tent",
      "Filter water.",
      "Only veg meal in entire trip.",
      "First aid box.",
      "Pick up and drop from trekking point.",
      "Vehicle – Tata sumo/Tempo traveller.",
      "2 breakfast, 2 lunch & 2 dinners will be served as mentioned in program.",
      "Trekking guide",
      "Accommodation in tents on 3/4 or 5/6 sharing.",
    ],
    excluded: [
      "Breakfast in Manali on Day 1",
      "Personal expenses",
      "Mineral water",
      "Medical bills in case of an accident",
      "GST 5%",
    ],
    bookingSteps: [
      {
        title: "Online booking",
        description: "Visit our website and navigate to the Bhrigu Lake Trek page. Complete the booking form with your details and preferred trekking dates.",
      },
      {
        title: "Payment",
        description: "Secure your booking with an advance payment of 40% of the total trek cost. The remaining balance must be settled at least 7 days before the trek commencement date.",
      },
    ],
    cancellationPolicy: [
      { timing: "30 days before the trek", refund: "Full refund of the trek cost." },
      { timing: "15 days before the trek", refund: "50% refund of the trek cost." },
      { timing: "7 days before the trek", refund: "15% refund of the trek cost." },
      { timing: "Less than 7 days before the trek", refund: "No refund available." },
    ],
    bookingNote: "All refunds are subject to the terms and conditions outlined in our cancellation policy.",
    galleryTitle: "Moments in the Mountains",
    otherTreks: [
      { name: "Beas Kund Trek", href: "/treks/beas-kund-trek", duration: "3-4 Days" },
      { name: "Lambri Pass", href: "/treks/lambri-pass-trek", duration: "3-4 Days" },
    ],
  },

  "hampta-pass-with-chandratal-lake": {
    name: "Hampta Pass with Chandratal Lake",
    region: "Kullu Manali & Spiti",
    duration: "5 Days",
    price: "Price on request",
    altitude: "4,300 m (14,100 ft)",
    distance: "~35 km",
    difficulty: "Moderate",
    bestTime: "July to September",
    description: "Cross from the green, river-fed valleys of Kullu over Hampta Pass into Spiti's high-altitude cold desert, then visit the turquoise waters of Chandratal Lake. This five-day route brings together alpine meadows, glacial river crossings, snowfields, moraine and high-altitude camps.",
    tags: ["HAMPTA PASS", "5 Days", "Moderate", "Chandratal Lake"],
    itinerary: [
      { day: "Day 1", title: "Manali to Chika", description: "Drive from Manali to Jobra (about 2,800 m), then trek through pine forest to the Chika campsite (about 3,100 m).", highlights: ["Jobra trailhead", "Pine forest", "Chika campsite"] },
      { day: "Day 2", title: "Chika to Balu Ka Ghera", description: "Climb through alpine meadows, cross the Hampta River and reach Balu Ka Ghera (about 3,650 m), the high camp before the pass.", highlights: ["Alpine meadows", "Hampta River crossing", "High-altitude camp"] },
      { day: "Day 3", title: "Cross Hampta Pass to Shea Goru", description: "Make the pass crossing at about 4,300 m, then descend on the Spiti side to camp at Shea Goru (about 3,900 m).", highlights: ["Hampta Pass", "Snowfields and moraine", "Spiti descent"] },
      { day: "Day 4", title: "Shea Goru to Chatru and Chandratal", description: "Descend through the cold desert to Chatru (about 3,350 m), then visit Chandratal Lake (about 4,250 m), subject to road and weather access.", highlights: ["Cold desert", "Chatru", "Chandratal Lake"] },
      { day: "Day 5", title: "Chatru to Manali", description: "Travel by road from Chatru back to Manali and complete the expedition.", highlights: ["Mountain road journey", "Return to Manali"] },
    ],
    highlights: [
      { icon: "mountain", title: "A Himalayan crossover", description: "Move from Kullu's green valleys to the stark, high-altitude landscapes of Spiti." },
      { icon: "leaf", title: "Meadows and river crossings", description: "Walk through alpine pastures and cross glacial streams on the Kullu approach." },
      { icon: "camera", title: "Hampta Pass", description: "Reach the 4,300 m pass through snowfields and moraine." },
      { icon: "eye", title: "Chandratal Lake", description: "Add a visit to the turquoise Moon Lake, with access dependent on local conditions." },
    ],
    packingList: [
      { category: "Layering", items: ["Moisture-wicking base layers", "Insulating mid-layer", "Waterproof outer shell", "Warm cap and gloves"] },
      { category: "Footwear", items: ["Waterproof trekking boots with ankle support", "Wool socks", "Gaiters for snow or wet sections"] },
      { category: "Trail essentials", items: ["UV-protective sunglasses", "Headlamp", "Trekking poles", "Personal medication and sunscreen"] },
      { category: "Confirm before departure", items: ["Ask whether a sleeping bag and mat are supplied", "Confirm safety equipment and current package inclusions", "Carry travel insurance details"] },
    ],
    fitness: [
      "Build regular cardio and hill-walking stamina before the trek.",
      "Be prepared for several hours of walking over varied terrain each day.",
      "Some prior hiking experience is helpful; discuss altitude or health concerns with a qualified clinician.",
    ],
    seasons: [
      { title: "July to September", text: "The usual trekking window for more stable conditions and an accessible pass; weather and trail access can change." },
      { title: "Chandratal access", text: "The lake is generally accessible from mid-July onward, subject to road conditions, weather and local advisories." },
    ],
    faqs: [
      { question: "How difficult is the Hampta Pass trek?", answer: "It is graded moderate. Expect varied terrain, river crossings and a high pass; a solid fitness base and some hiking experience are recommended." },
      { question: "How high is Hampta Pass?", answer: "The pass is about 4,300 m (14,100 ft). Follow the trek leader's acclimatization guidance and do not ignore altitude symptoms." },
      { question: "When is the best time to go?", answer: "July to September is the usual season. Chandratal access is weather- and road-dependent, so confirm conditions before travel." },
      { question: "What is included in the package?", answer: "Inclusions vary by operator and departure. Confirm meals, camping and sleeping equipment, guide and support staff, permits, safety equipment, transfers, Chandratal entry fees and insurance before booking." },
    ],
    otherTreks: [
      { name: "Beas Kund Trek", href: "/treks/beas-kund-trek", duration: "3-4 Days" },
      { name: "Bhrigu Lake Trek", href: "/treks/bhrigu-lake-trek", duration: "2-3 Days" },
    ],
  },

  "lambri-pass-trek": {
    name: "Lambri Pass Trek",
    region: "Kullu Manali",
    duration: "3-4 Days",
    price: "₹17,777",
    altitude: "4,400 m (14,436 ft)",
    distance: "~18 km round trip",
    difficulty: "Moderate",
    bestTime: "May to October",
    description: "A beautiful trek through dense forests to Lambri Pass with stunning views of the Kullu Valley and surrounding peaks.",
    tags: ["CUSTOMIZABLE", "3-4 Days", "4.6 (67+ Reviews)", "Forest Trek"],
    itinerary: [
      { day: "Day 1", title: "Manali to Base", description: "Drive to Lambri village and start trek.", highlights: ["Village visit", "Forest start", "Base camp"] },
      { day: "Day 2", title: "Trek to Pass", description: "Trek through forests to Lambri Pass.", highlights: ["Forest trail", "Pass crossing", "Valley views"] },
      { day: "Day 3", title: "Return", description: "Descend back to village and return to Manali.", highlights: ["Descent", "Return"] },
      { day: "Day 4", title: "Manali", description: "Free day in Manali or optional activities.", highlights: ["Manali explore", "Rest"] },
    ],
    highlights: [
      { icon: "leaf", title: "Dense Forests", description: "Trek through lush deodar forests" },
      { icon: "mountain", title: "High Pass", description: "Cross at 4,400m altitude" },
      { icon: "camera", title: "Valley Views", description: "Stunning Kullu Valley views" },
      { icon: "eye", title: "Wildlife", description: "Spot local wildlife" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Lambri Pass?", answer: "Moderate difficulty suitable for most trekkers." },
      { question: "Best time?", answer: "May to October." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient." },
      { question: "Where does it start?", answer: "From Lambri village near Manali." },
    ],
    otherTreks: [
      { name: "Beas Kund Trek", href: "/treks/beas-kund-trek", duration: "3-4 Days" },
      { name: "Bhrigu Lake", href: "/treks/bhrigu-lake-trek", duration: "2-3 Days" },
    ],
  },


  "lambri-pass-winter-trek": {
    name: "Lambri Pass Winter Trek",
    region: "Kullu Manali",
    duration: "4-5 Days",
    price: "₹17,777",
    altitude: "4,400 m (14,436 ft)",
    distance: "~22 km round trip",
    difficulty: "Moderate to Difficult",
    bestTime: "December to March",

    description:
      "Discover the untouched winter wilderness of Himachal Pradesh on the Lambri Pass Winter Trek. Journey through enchanting deodar forests, snow-covered mountain trails, and remote alpine landscapes as you gradually ascend towards the spectacular Lambri Pass. Experience breathtaking panoramic views of the surrounding Himalayan ranges and the snow-clad Kullu Valley on this offbeat winter adventure, perfect for trekkers seeking solitude, pristine snowfields, and an authentic high-altitude mountain experience.",

    tags: [
      "WINTER SPECIAL",
      "4-5 Days",
      "4.8 (45+ Reviews)",
      "Snow Trek"
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "Manali to Lambri Village – Journey to the Mountains",
        description:
          "Begin your adventure with a scenic drive from Manali towards the Lambri region, passing through picturesque mountain villages and beautiful Himalayan landscapes. Upon reaching the starting point, meet your trekking team and prepare for the journey ahead. Begin trekking through dense deodar and pine forests, following scenic mountain trails towards the designated base camp. Settle into camp, enjoy the peaceful surroundings, and prepare for the high-altitude adventure ahead.",
        highlights: [
          "Scenic mountain drive from Manali",
          "Traditional Himalayan village landscapes",
          "Deodar and pine forest trail",
          "Arrival at winter base camp",
          "Mountain camping experience"
        ]
      },
      {
        day: "Day 2",
        title: "Base Camp to Ridge Camp – Into the Snow Wilderness",
        description:
          "After breakfast, continue your ascent through increasingly rugged mountain terrain. The trail gradually opens into snow-covered ridges and alpine landscapes, offering magnificent views of the surrounding Himalayan peaks. Maintain a steady pace with regular breaks to support acclimatization as you gain altitude. Reach the designated ridge campsite, settle in, and enjoy the spectacular mountain surroundings.",
        highlights: [
          "Gradual high-altitude ascent",
          "Snow-covered mountain ridges",
          "Acclimatization breaks",
          "Panoramic Himalayan landscapes",
          "Overnight alpine camping"
        ]
      },
      {
        day: "Day 3",
        title: "Lambri Pass Expedition – The Himalayan Summit Experience",
        description:
          "Begin the day early for the most adventurous section of the trek. Ascend towards Lambri Pass through snow-covered slopes and exposed mountain terrain, accompanied by experienced local trekking guides. As you approach the pass, enjoy increasingly expansive views of the surrounding Himalayan landscape. Spend time appreciating the magnificent mountain panorama, subject to weather and route conditions, before carefully descending to the designated campsite for the night.",
        highlights: [
          "Early morning mountain ascent",
          "Lambri Pass exploration",
          "Spectacular Himalayan panoramas",
          "Snow-covered alpine terrain",
          "Guided descent to campsite"
        ]
      },
      {
        day: "Day 4",
        title: "Ridge Camp to Lambri Village – Return Through the Forests",
        description:
          "Wake up to the peaceful atmosphere of the high Himalayas and enjoy breakfast at camp. Begin your descent along the mountain trail, passing through beautiful snow-covered ridges and dense forest sections. Take in the last glimpses of the surrounding peaks as you gradually make your way towards Lambri village. Upon arrival, relax and enjoy a well-deserved evening in the mountain surroundings.",
        highlights: [
          "Morning Himalayan views",
          "Scenic mountain descent",
          "Winter forest landscapes",
          "Return to Lambri village",
          "Evening at the mountain village"
        ]
      },
      {
        day: "Day 5",
        title: "Lambri Village to Manali – Departure",
        description:
          "Enjoy breakfast before bidding farewell to the peaceful Himalayan surroundings. Board your vehicle for the return journey to Manali, passing through beautiful mountain valleys and picturesque landscapes. Arrive in Manali with unforgettable memories of your winter expedition through the spectacular Lambri Pass region.",
        highlights: [
          "Breakfast at the village",
          "Scenic Himalayan drive",
          "Mountain valley views",
          "Arrival and drop-off in Manali"
        ]
      }
    ],

    highlights: [
      {
        icon: "mountain",
        title: "Lambri Pass Expedition",
        description:
          "Explore a spectacular high-altitude mountain pass surrounded by dramatic Himalayan peaks and pristine winter landscapes."
      },
      {
        icon: "trees",
        title: "Enchanted Deodar Forests",
        description:
          "Walk through peaceful Himalayan forests featuring towering deodar trees and beautiful snow-covered woodland trails."
      },
      {
        icon: "camera",
        title: "Panoramic Himalayan Views",
        description:
          "Capture breathtaking mountain scenery and sweeping views across the surrounding Kullu Valley and Himalayan ranges."
      },
      {
        icon: "compass",
        title: "Offbeat Winter Adventure",
        description:
          "Discover a quieter mountain route away from crowded trekking destinations and experience the raw beauty of the Himalayas."
      }
    ],

    packingList: commonPacking,
    fitness: commonFitness,

    seasons: [
      {
        title: "Winter Season (December – February)",
        text:
          "Winter brings a dramatic transformation to the Lambri region, with snow-covered forests, mountain slopes, and alpine ridges. Snowfall and trail conditions vary throughout the season, creating a dynamic winter trekking experience."
      },
      {
        title: "Late Winter & Early Spring (March)",
        text:
          "March can offer clearer skies, brighter daytime conditions, and lingering snow across higher elevations. The combination of winter landscapes and improving visibility makes it an attractive period for mountain exploration, depending on local weather and accessibility."
      }
    ],

    faqs: [
      {
        question: "How difficult is the Lambri Pass Winter Trek?",
        answer:
          "The trek is graded moderate to difficult, particularly during winter when snow-covered trails, steep ascents, and high-altitude conditions increase the physical demands. Good stamina, proper preparation, and previous trekking experience are recommended."
      },
      {
        question: "What is the best time to do the Lambri Pass Winter Trek?",
        answer:
          "December to March is the general winter trekking window. Snow conditions, accessibility, and weather vary each year, so the final trekking dates should be planned according to local conditions."
      },
      {
        question: "Are winter trekking guides and safety equipment provided?",
        answer:
          "The trek should be undertaken with experienced local mountain guides and appropriate winter safety equipment. Snow traction gear, suitable clothing, and other technical equipment should be arranged according to the prevailing trail conditions and the confirmed trek package."
      },
      {
        question: "Where does the Lambri Pass Winter Trek start?",
        answer:
          "The itinerary is planned around the Lambri region, with the journey beginning from Manali and continuing by road to the designated trekking starting point. The exact trailhead should be confirmed before departure."
      },
      {
        question: "Is the Lambri Pass Winter Trek suitable for beginners?",
        answer:
          "This trek is better suited to trekkers with good physical fitness and some previous mountain trekking experience. Winter conditions can make the route considerably more demanding, so beginners should undertake it only after proper preparation and a guide's assessment."
      },
      {
        question: "What should I pack for the Lambri Pass Winter Trek?",
        answer:
          "Carry insulated winter jackets, thermal base layers, waterproof trekking trousers, warm gloves, woollen socks, waterproof trekking boots, sunglasses, sunscreen, and a suitable backpack. Additional snow equipment and camping gear should be arranged according to the trek operator's inclusions."
      },
      {
        question: "Can the trek itinerary change due to snowfall?",
        answer:
          "Yes. High-altitude winter trekking is weather-dependent. Heavy snowfall, poor visibility, strong winds, or unsafe trail conditions may require itinerary modifications, route changes, or cancellation of the pass attempt in the interest of participant safety."
      }
    ],

    otherTreks: [
      {
        name: "Lambri Pass Trek",
        href: "/treks/lambri-pass-trek",
        duration: "3-4 Days"
      },
      {
        name: "Triund Snowline LacaGot Winter Trek (Lahesh Cave)",
        href: "/treks/triund-snowline-lacagot-winter-trek-lahesh-cave",
        duration: "3-4 Days"
      }
    ],
  },
  "bijli-mahadev-to-malana-chanderkhani-pass-trek": {
    name: "Bijli Mahadev to Malana (Chanderkhani Pass Trek)",
    region: "Kullu Manali",
    duration: "6-7 Days",
    price: "₹14,999",
    altitude: "4,530 m (14,862 ft)",
    distance: "~45 km",
    difficulty: "Moderate to Difficult",
    bestTime: "May to October",
    description: "A cultural trek connecting Bijli Mahadev temple to the famous Malana village via the scenic Chanderkhani Pass.",
    tags: ["CULTURAL", "6-7 Days", "4.8 (112+ Reviews)", "Temple Trek"],
    itinerary: [
      { day: "Day 1", title: "Manali to Bijli Mahadev", description: "Drive to Bijli Mahadev and start trek.", highlights: ["Temple visit", "Trek start", "Forest trail"] },
      { day: "Day 2", title: "Trek to Base", description: "Trek through forests towards pass.", highlights: ["Forest trek", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Chanderkhani Pass", description: "Cross the pass with stunning views.", highlights: ["Pass crossing", "Panoramic views", "Malana views"] },
      { day: "Day 4", title: "Descend to Malana", description: "Descend to the famous Malana village.", highlights: ["Malana village", "Unique culture", "Temple visit"] },
      { day: "Day 5", title: "Malana Exploration", description: "Explore Malana and local culture.", highlights: ["Village explore", "Cultural experience", "Local food"] },
      { day: "Day 6", title: "Return to Manali", description: "Drive back to Manali.", highlights: ["Return journey"] },
      { day: "Day 7", title: "Buffer Day", description: "Free day in Manali.", highlights: ["Manali explore"] },
    ],
    highlights: [
      { icon: "temple", title: "Sacred Temples", description: "Visit Bijli Mahadev and Malana temple" },
      { icon: "mountain", title: "Chanderkhani Pass", description: "Cross scenic high pass" },
      { icon: "leaf", title: "Cultural Trek", description: "Experience unique mountain culture" },
      { icon: "camera", title: "Stunning Views", description: "Panoramic Himalayan views" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is this trek?", answer: "Moderate to difficult. Requires good fitness." },
      { question: "Best time?", answer: "May to October." },
      { question: "Is it culturally significant?", answer: "Yes, connects two important religious sites." },
      { question: "What about Malana?", answer: "Famous for unique culture and ancient customs." },
    ],
    otherTreks: [
      { name: "Pin Parvati Pass", href: "/treks/pin-parvati-pass-trek", duration: "12-14 Days" },
      { name: "Dev Ropa Trek", href: "/treks/dev-ropa-trek", duration: "5-6 Days" },
    ],
  },

  "pin-parvati-pass-trek": {
    name: "Pin Parvati Pass Trek",
    region: "Kullu Manali",
    duration: "12-14 Days",
    price: "₹35,999",
    altitude: "4,800 m (15,748 ft)",
    distance: "~110 km",
    difficulty: "Difficult",
    bestTime: "June to October",
    description: "A legendary high-altitude trek crossing the Pin Parvati Pass, connecting the Parvati and Pin valleys.",
    tags: ["LEGENDARY", "12-14 Days", "4.9 (245+ Reviews)", "High Altitude"],
    itinerary: [
      { day: "Day 1-3", title: "Manali to Barshaini", description: "Travel to Barshaini and start trek through Parvati Valley.", highlights: ["Parvati Valley", "Village treks", "Forest trails"] },
      { day: "Day 4-5", title: "Trek to Kheerganga", description: "Trek to the famous Kheerganga hot springs.", highlights: ["Kheerganga", "Hot springs", "Sacred site"] },
      { day: "Day 6-7", title: "Kheerganga to Base", description: "Continue towards Pin Parvati Pass base.", highlights: ["Alpine meadows", "Glacier views", "Base camp"] },
      { day: "Day 8-9", title: "Pass Crossing", description: "Cross the challenging Pin Parvati Pass.", highlights: ["Pass crossing", "Extreme altitude", "Glacier descent"] },
      { day: "Day 10-11", title: "Descend to Pin Valley", description: "Descend into the remote Pin Valley.", highlights: ["Pin Valley", "Remote villages", "Desert terrain"] },
      { day: "Day 12-14", title: "Return to Manali", description: "Drive back through Kaza and Manali.", highlights: ["Scenic drive", "Return"] },
    ],
    highlights: [
      { icon: "mountain", title: "Pin Parvati Pass", description: "Cross at 4,800m" },
      { icon: "temple", title: "Kheerganga", description: "Sacred hot springs trek" },
      { icon: "leaf", title: "Two Valleys", description: "Traverse Parvati and Pin valleys" },
      { icon: "camera", title: "Extreme Views", description: "Stunning mountain landscapes" },
    ],
    packingList: commonPacking,
    fitness: ["Very high stamina required", "Prior high-altitude experience essential", "2 weeks physical preparation"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Pin Parvati?", answer: "Very difficult. Requires significant experience." },
      { question: "Best time?", answer: "June to October when pass is open." },
      { question: "How long is the trek?", answer: "12-14 days total." },
      { question: "Is it worth it?", answer: "Yes, considered one of India's best treks." },
    ],
    otherTreks: [
      { name: "Bijli Mahadev to Malana", href: "/treks/bijli-mahadev-to-malana-chanderkhani-pass-trek", duration: "6-7 Days" },
      { name: "Dev Ropa Trek", href: "/treks/dev-ropa-trek", duration: "5-6 Days" },
    ],
  },

  "shreekhand-mahadev-kailash": {
    name: "Shreekhand Mahadev Kailash",
    region: "Kullu Manali",
    duration: "5-6 Days",
    price: "₹12,999",
    altitude: "5,418 m (17,776 ft)",
    distance: "~40 km",
    difficulty: "Difficult",
    bestTime: "May to October",
    description: "A pilgrimage trek to the sacred Shreekhand Mahadev peak, offering spiritual and adventure experiences.",
    tags: ["SPIRITUAL", "5-6 Days", "4.7 (98+ Reviews)", "Sacred Peak"],
    itinerary: [
      { day: "Day 1", title: "Manali to Base", description: "Drive to trek base and acclimatize.", highlights: ["Base village", "Acclimatization", "Sacred site"] },
      { day: "Day 2", title: "Trek to Camp 1", description: "Trek through forests towards summit.", highlights: ["Forest trek", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Trek to Camp 2", description: "Continue towards summit camp.", highlights: ["High altitude", "Glacier views", "Base camp"] },
      { day: "Day 4", title: "Summit Day", description: "Early morning trek to sacred summit.", highlights: ["Sacred summit", "Prayer ceremony", "Sunrise views"] },
      { day: "Day 5", title: "Return", description: "Descend back to base.", highlights: ["Descent", "Return"] },
      { day: "Day 6", title: "Return to Manali", description: "Drive back to Manali.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "temple", title: "Sacred Peak", description: "Visit the holy Shreekhand Mahadev" },
      { icon: "mountain", title: "High Altitude", description: "Climb to 5,418m" },
      { icon: "camera", title: "Mountain Views", description: "Stunning Himalayan views" },
      { icon: "leaf", title: "Spiritual Trek", description: "Sacred pilgrimage experience" },
    ],
    packingList: commonPacking,
    fitness: ["High stamina required", "Prior trekking experience recommended", "Good physical conditioning"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is this trek?", answer: "Difficult. Requires good fitness and experience." },
      { question: "Is it a religious trek?", answer: "Yes, it's a sacred pilgrimage to local deity." },
      { question: "Best time?", answer: "May to October." },
      { question: "Fitness needed?", answer: "High stamina and prior experience recommended." },
    ],
    otherTreks: [
      { name: "Pin Parvati Pass", href: "/treks/pin-parvati-pass-trek", duration: "12-14 Days" },
      { name: "Bijli Mahadev to Malana", href: "/treks/bijli-mahadev-to-malana-chanderkhani-pass-trek", duration: "6-7 Days" },
    ],
  },

  "dev-ropa-trek": {
    name: "Dev Ropa Trek",
    region: "Kullu Manali",
    duration: "5-6 Days",
    price: "₹11,999",
    altitude: "4,200 m (13,780 ft)",
    distance: "~30 km",
    difficulty: "Moderate",
    bestTime: "May to October",
    description: "A beautiful trek to Dev Ropa, a sacred waterfall site with stunning natural beauty.",
    tags: ["NATURAL", "5-6 Days", "4.6 (76+ Reviews)", "Waterfall Trek"],
    itinerary: [
      { day: "Day 1", title: "Manali to Base", description: "Drive to trek base village.", highlights: ["Village visit", "Base camp", "Forest start"] },
      { day: "Day 2", title: "Trek to Camp 1", description: "Trek through forests.", highlights: ["Forest trail", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Trek to Camp 2", description: "Continue towards waterfall.", highlights: ["Higher elevation", "River views", "Camp"] },
      { day: "Day 4", title: "Dev Ropa Visit", description: "Visit the sacred waterfall site.", highlights: ["Waterfall", "Sacred site", "Nature walk"] },
      { day: "Day 5", title: "Return", description: "Descend back to base.", highlights: ["Descent", "Return"] },
      { day: "Day 6", title: "Return to Manali", description: "Drive back to Manali.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "eye", title: "Dev Ropa Waterfall", description: "Visit the sacred waterfall" },
      { icon: "leaf", title: "Forest Trail", description: "Trek through pristine forests" },
      { icon: "mountain", title: "Mountain Views", description: "Stunning Himalayan scenery" },
      { icon: "temple", title: "Sacred Site", description: "Religious significance" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Dev Ropa?", answer: "Moderate difficulty suitable for most trekkers." },
      { question: "Best time?", answer: "May to October." },
      { question: "What is Dev Ropa?", answer: "A sacred waterfall site with religious significance." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient." },
    ],
    otherTreks: [
      { name: "Bijli Mahadev to Malana", href: "/treks/bijli-mahadev-to-malana-chanderkhani-pass-trek", duration: "6-7 Days" },
      { name: "Pin Parvati Pass", href: "/treks/pin-parvati-pass-trek", duration: "12-14 Days" },
    ],
  },

  "manimahesh-trek": {
    name: "Manimahesh Trek",
    region: "Chamba",
    duration: "4-5 Days",
    price: "₹9,999",
    altitude: "5,653 m (18,545 ft)",
    distance: "~28 km",
    difficulty: "Moderate",
    bestTime: "June to September",
    description: "A sacred trek to Manimahesh Lake, one of the holiest sites in Chamba, offering spiritual and scenic beauty.",
    tags: ["SPIRITUAL", "4-5 Days", "4.8 (189+ Reviews)", "Sacred Lake"],
    itinerary: [
      { day: "Day 1", title: "Chamba to Base", description: "Drive to trek base and start trek.", highlights: ["Base village", "Trek start", "Forest trail"] },
      { day: "Day 2", title: "Trek to Camp", description: "Trek through forests towards lake.", highlights: ["Forest trek", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Manimahesh Lake", description: "Reach the sacred Manimahesh Lake.", highlights: ["Sacred lake", "Prayer ceremony", "Snow peaks"] },
      { day: "Day 4", title: "Return", description: "Descend back to base.", highlights: ["Descent", "Return"] },
      { day: "Day 5", title: "Return to Chamba", description: "Drive back to Chamba.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "temple", title: "Sacred Lake", description: "Visit the holy Manimahesh Lake" },
      { icon: "mountain", title: "High Altitude", description: "Trek to 5,653m" },
      { icon: "camera", title: "Snow Peaks", description: "Views of snow-capped mountains" },
      { icon: "leaf", title: "Forest Trail", description: "Trek through beautiful forests" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: [
      { title: "Summer (June - August)", text: "Best weather for trek" },
      { title: "Autumn (September)", text: "Clear views and cooler weather" },
    ],
    faqs: [
      { question: "How difficult is Manimahesh?", answer: "Moderate difficulty suitable for most trekkers." },
      { question: "Best time?", answer: "June to September." },
      { question: "Is it a religious trek?", answer: "Yes, it's a major pilgrimage site." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient." },
    ],
    otherTreks: [
      { name: "Triund Trek", href: "/treks/triund-trek", duration: "1-2 Days" },
      { name: "Kareri Lake", href: "/treks/kareri-lake-trek", duration: "4-5 Days" },
    ],
  },

  "triund-trek": {
    name: "Triund Trek",
    region: "Dharamshala",
    duration: "1-2 Days",
    price: "₹2,999",
    altitude: "2,850 m (9,350 ft)",
    distance: "~9 km round trip",
    difficulty: "Easy",
    bestTime: "May to October",
    description: "A short and scenic trek to Triund, offering stunning views of the Dhauladhar range and easy accessibility.",
    tags: ["EASY", "1-2 Days", "4.9 (450+ Reviews)", "Family Friendly"],
    itinerary: [
      { day: "Day 1", title: "McLeod Ganj to Triund", description: "Trek from McLeod Ganj to Triund top.", highlights: ["Forest trail", "Tibetan views", "Triund top"] },
      { day: "Day 2", title: "Return", description: "Descend back to McLeod Ganj.", highlights: ["Descent", "Return"] },
    ],
    highlights: [
      { icon: "mountain", title: "Dhauladhar Views", description: "Stunning views of Dhauladhar range" },
      { icon: "leaf", title: "Easy Trek", description: "Suitable for all fitness levels" },
      { icon: "camera", title: "Sunset Views", description: "Beautiful sunset from top" },
      { icon: "temple", title: "McLeod Ganj", description: "Explore Tibetan culture" },
    ],
    packingList: commonPacking,
    fitness: [
      "Be comfortable walking for several hours on uneven trails",
      "Wear suitable footwear and carry weather-appropriate layers",
      "Discuss health or altitude concerns with a qualified clinician",
    ],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Triund?", answer: "Very easy. Suitable for everyone." },
      { question: "Best time?", answer: "May to October." },
      { question: "Is it suitable for families?", answer: "Yes, perfect for families." },
      { question: "How long does it take?", answer: "1-2 days, can be done as day trek." },
    ],
    otherTreks: [
      { name: "Kareri Lake", href: "/treks/kareri-lake-trek", duration: "4-5 Days" },
      { name: "Indrahar Pass", href: "/treks/indrahar-pass-trek", duration: "5-6 Days" },
    ],
  },


  "triund-snowline-lacagot-winter-trek-lahesh-cave": {
    name: "Triund Snowline & Laka Got Winter Trek (Lahesh Cave)",
    region: "Dharamshala",
    duration: "3-4 Days",
    price: "₹12,999",
    altitude: "3,550 m (11,647 ft)",
    distance: "~16 km round trip",
    difficulty: "Moderate",

    bestTime: "December to March",

    description:
      "Experience the magic of the Dhauladhar Himalayas on this spectacular winter trek from McLeod Ganj to Triund, Snowline, Laka Got, and Lahesh Cave. Journey through snow-covered mountain trails, alpine landscapes, and dramatic Himalayan ridgelines while enjoying breathtaking views of the surrounding peaks. An ideal adventure for trekkers seeking an immersive winter experience in the heart of Himachal Pradesh.",

    tags: [
      "WINTER SPECIAL",
      "3-4 Days",
      "4.9 (80+ Reviews)",
      "Snow Trek"
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "McLeod Ganj to Triund – The Himalayan Ascent",
        description:
          "Begin your adventure from McLeod Ganj and trek towards the beautiful Triund Ridge via the traditional trail from Gallu Devi Temple. Walk through dense oak and rhododendron forests, gradually ascending towards open mountain landscapes. Arrive at Triund, settle into your campsite, and enjoy spectacular sunset views of the Kangra Valley and Dhauladhar range.",
        highlights: [
          "Scenic forest trail",
          "Gallu Devi Temple starting point",
          "Panoramic Triund Ridge",
          "Overnight mountain camping"
        ]
      },
      {
        day: "Day 2",
        title: "Triund to Snowline & Laka Got – Journey to Lahesh Cave",
        description:
          "After breakfast, continue your ascent beyond Triund towards Snowline and Laka Got. The trail becomes increasingly alpine, offering magnificent views of snow-covered ridges and towering Dhauladhar peaks. Depending on weather and snow conditions, explore the area around Lahesh Cave, a natural rock shelter beneath the dramatic mountain wall. Spend the evening surrounded by the pristine beauty of the high Himalayas.",
        highlights: [
          "Snow-covered Himalayan trails",
          "Snowline viewpoint",
          "Laka Got alpine landscape",
          "Lahesh Cave exploration",
          "Close-up Dhauladhar mountain views"
        ]
      },
      {
        day: "Day 3",
        title: "Laka Got & Snowline Exploration – Return to Triund",
        description:
          "Wake up to breathtaking views of the Dhauladhar peaks and enjoy the peaceful atmosphere of the high-altitude landscape. Spend the morning exploring the surrounding snowfields and capturing photographs of the Himalayan wilderness, subject to weather and safety conditions. After breakfast, begin your descent towards Triund, where you will spend the night at the campsite.",
        highlights: [
          "Morning Himalayan panoramas",
          "Snowfield exploration",
          "Mountain photography",
          "Scenic descent to Triund",
          "Overnight Triund camping"
        ]
      },
      {
        day: "Day 4",
        title: "Triund to McLeod Ganj – Trek Conclusion",
        description:
          "Enjoy breakfast at the campsite before beginning your final descent towards McLeod Ganj via the familiar forest trail. Take in the last views of the magnificent Dhauladhar range as you make your way back to the trailhead. Arrive at McLeod Ganj by afternoon, marking the end of your winter trekking adventure.",
        highlights: [
          "Morning mountain views",
          "Forest trail descent",
          "Scenic Kangra Valley landscapes",
          "Arrival at McLeod Ganj"
        ]
      }
    ],
    highlights: [
      {
        icon: "mountain",
        title: "Lahesh Cave & Laka Got",
        description:
          "Explore the dramatic high-altitude landscapes surrounding Lahesh Cave and the snow-covered meadows of Laka Got."
      },
      {
        icon: "camera",
        title: "Spectacular Winter Landscapes",
        description:
          "Experience pristine snow trails, alpine terrain, and picture-perfect Himalayan scenery throughout the trek."
      },
      {
        icon: "leaf",
        title: "Dhauladhar Mountain Panorama",
        description:
          "Enjoy magnificent views of the rugged Dhauladhar range, including the surrounding Himalayan ridgelines."
      },
      {
        icon: "tent",
        title: "Authentic Himalayan Camping",
        description:
          "Spend memorable nights at mountain campsites surrounded by breathtaking Himalayan wilderness."
      }
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: [
      {
        title: "Winter Season (December – February)",
        text:
          "The region transforms into a spectacular snow-covered landscape during winter. Snow conditions can vary with weather, but the upper sections around Snowline and Laka Got offer an unforgettable Himalayan winter experience."
      },
      {
        title: "Early Spring (March)",
        text:
          "March can bring clearer mountain views, pleasant daytime temperatures, and lingering snow at higher elevations. Trail conditions vary depending on recent snowfall and seasonal weather."
      }
    ],

    faqs: [
      {
        question: "How difficult is the Triund Snowline Laka Got Winter Trek?",
        answer:
          "The trek is graded moderate to challenging during winter, depending on snow conditions. The ascent beyond Triund involves steep sections, uneven terrain, and snow-covered trails. A reasonable level of physical fitness and previous trekking experience is recommended."
      },
      {
        question: "What is the best time to do this winter trek?",
        answer:
          "December to March is generally considered the winter trekking season. Snowfall, trail accessibility, and weather conditions vary each year, so the final trekking schedule depends on local conditions."
      },
      {
        question: "Can we visit Lahesh Cave during winter?",
        answer:
          "Access to Lahesh Cave depends on snowfall, weather, trail conditions, and the assessment of the local trekking team. The route may become inaccessible during severe winter conditions, and reaching the cave is never guaranteed."
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "Fit beginners with good stamina may undertake the trek with proper preparation and experienced local guides. However, winter snow conditions make the upper trail more demanding, so prior trekking experience is beneficial."
      },
      {
        question: "Where does the trek start?",
        answer:
          "The trek generally begins from McLeod Ganj, with the trailhead near Gallu Devi Temple in Dharamshala, Himachal Pradesh."
      },
      {
        question: "What equipment is required for the winter trek?",
        answer:
          "Essential equipment includes insulated winter clothing, waterproof trekking boots, thermal layers, gloves, a warm sleeping bag, and appropriate snow traction equipment such as microspikes when required."
      }
    ],
    otherTreks: [
      {
        name: "Triund Trek",
        href: "/treks/triund-trek",
        duration: "1-2 Days"
      },
      {
        name: "Lambri Pass Winter Trek",
        href: "/treks/lambri-pass-winter-trek",
        duration: "4-5 Days"
      }
    ],
  },
  "kareri-lake-trek": {
    name: "Kareri Lake Trek",
    region: "Dharamshala",
    duration: "4-5 Days",
    price: "₹8,999",
    altitude: "2,934 m (9,626 ft)",
    distance: "~22 km",
    difficulty: "Moderate",
    bestTime: "May to October",
    description: "A beautiful trek to the pristine Kareri Lake, surrounded by dense forests and offering stunning mountain views.",
    tags: ["SCENIC", "4-5 Days", "4.7 (134+ Reviews)", "Lake Trek"],
    itinerary: [
      { day: "Day 1", title: "Dharamshala to Kareri", description: "Drive to Kareri village and start trek.", highlights: ["Village visit", "Forest start", "Base camp"] },
      { day: "Day 2", title: "Trek to Lake", description: "Trek through forests to Kareri Lake.", highlights: ["Forest trek", "Lake views", "Overnight camp"] },
      { day: "Day 3", title: "Lake Exploration", description: "Explore the lake and enjoy views.", highlights: ["Lake visit", "Photography", "Nature walk"] },
      { day: "Day 4", title: "Return", description: "Descend back to Kareri village.", highlights: ["Descent", "Return"] },
      { day: "Day 5", title: "Return to Dharamshala", description: "Drive back to Dharamshala.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "eye", title: "Pristine Lake", description: "Visit the beautiful Kareri Lake" },
      { icon: "leaf", title: "Dense Forests", description: "Trek through lush forests" },
      { icon: "mountain", title: "Mountain Views", description: "Stunning Dhauladhar views" },
      { icon: "camera", title: "Wildlife", description: "Spot local wildlife" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Kareri Lake?", answer: "Moderate difficulty suitable for most trekkers." },
      { question: "Best time?", answer: "May to October." },
      { question: "What is special?", answer: "Pristine lake surrounded by dense forests." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient." },
    ],
    otherTreks: [
      { name: "Triund Trek", href: "/treks/triund-trek", duration: "1-2 Days" },
      { name: "Indrahar Pass", href: "/treks/indrahar-pass-trek", duration: "5-6 Days" },
    ],
  },

  "indrahar-pass-trek": {
    name: "Indrahar Pass Trek",
    region: "Dharamshala",
    duration: "5-6 Days",
    price: "₹11,999",
    altitude: "4,350 m (14,272 ft)",
    distance: "~32 km",
    difficulty: "Difficult",
    bestTime: "June to October",
    description: "A challenging trek to the Indrahar Pass, offering stunning views of the Dhauladhar range and connecting to the Spiti region.",
    tags: ["CHALLENGING", "5-6 Days", "4.8 (145+ Reviews)", "High Pass"],
    itinerary: [
      { day: "Day 1", title: "Dharamshala to McLeod", description: "Drive to McLeod Ganj and start trek.", highlights: ["McLeod Ganj", "Trek start", "Forest trail"] },
      { day: "Day 2", title: "Trek to Camp 1", description: "Trek through forests.", highlights: ["Forest trek", "Mountain views", "Overnight camp"] },
      { day: "Day 3", title: "Trek to Pass Base", description: "Continue towards pass.", highlights: ["Higher elevation", "Glacier views", "Base camp"] },
      { day: "Day 4", title: "Indrahar Pass", description: "Cross the challenging pass at 4,350m.", highlights: ["Pass crossing", "Extreme views", "Descent"] },
      { day: "Day 5", title: "Descend to Chhota", description: "Descend to Chhota Darwaza.", highlights: ["Descent", "Village visit"] },
      { day: "Day 6", title: "Return to Dharamshala", description: "Drive back to Dharamshala.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "mountain", title: "Indrahar Pass", description: "Cross at 4,350m" },
      { icon: "eye", title: "Dhauladhar Views", description: "Stunning views of Dhauladhar range" },
      { icon: "leaf", title: "Forest Trail", description: "Trek through dense forests" },
      { icon: "camera", title: "Glacier Views", description: "Witness glaciers" },
    ],
    packingList: commonPacking,
    fitness: ["High stamina required", "Prior trekking experience recommended", "Good physical conditioning"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Indrahar Pass?", answer: "Difficult. Requires good fitness and experience." },
      { question: "Best time?", answer: "June to October." },
      { question: "Is it suitable for beginners?", answer: "Not recommended for beginners due to difficulty." },
      { question: "What makes it special?", answer: "Connects to Spiti region through high pass." },
    ],
    otherTreks: [
      { name: "Triund Trek", href: "/treks/triund-trek", duration: "1-2 Days" },
      { name: "Kareri Lake", href: "/treks/kareri-lake-trek", duration: "4-5 Days" },
    ],
  },

  "seven-lakes-with-indrahar-pass": {
    name: "Seven Lakes with Indrahar Pass",
    region: "Dharamshala",
    duration: "7-8 Days",
    price: "₹16,999",
    altitude: "4,350 m (14,272 ft)",
    distance: "~50 km",
    difficulty: "Difficult",
    bestTime: "June to October",
    description: "An extended trek visiting seven pristine lakes while crossing the challenging Indrahar Pass.",
    tags: ["EPIC", "7-8 Days", "4.9 (167+ Reviews)", "Multi-Lake Trek"],
    itinerary: [
      { day: "Day 1-2", title: "Dharamshala to Base", description: "Travel to trek base and acclimatize.", highlights: ["Base village", "Acclimatization", "Trek prep"] },
      { day: "Day 3-4", title: "Visit Lakes", description: "Trek to visit multiple lakes.", highlights: ["Lake visits", "Scenic trails", "Overnight camps"] },
      { day: "Day 5-6", title: "Indrahar Pass", description: "Cross the challenging pass.", highlights: ["Pass crossing", "Extreme views", "Descent"] },
      { day: "Day 7-8", title: "Return", description: "Descend and return to Dharamshala.", highlights: ["Descent", "Return journey"] },
    ],
    highlights: [
      { icon: "eye", title: "Seven Lakes", description: "Visit seven pristine alpine lakes" },
      { icon: "mountain", title: "Indrahar Pass", description: "Cross challenging high pass" },
      { icon: "camera", title: "Stunning Views", description: "Panoramic mountain views" },
      { icon: "leaf", title: "Extended Trek", description: "Longer adventure trek" },
    ],
    packingList: commonPacking,
    fitness: ["Very high stamina required", "Prior high-altitude experience essential"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is this trek?", answer: "Very difficult. Requires significant experience." },
      { question: "Best time?", answer: "June to October." },
      { question: "How long is the trek?", answer: "7-8 days." },
      { question: "What makes it special?", answer: "Visiting multiple lakes plus challenging pass crossing." },
    ],
    otherTreks: [
      { name: "Indrahar Pass", href: "/treks/indrahar-pass-trek", duration: "5-6 Days" },
      { name: "Kareri Lake", href: "/treks/kareri-lake-trek", duration: "4-5 Days" },
    ],
  },

  "jalsu-pass-trek": {
    name: "Jalsu Pass Trek",
    region: "Dharamshala",
    duration: "5-6 Days",
    price: "₹12,999",
    altitude: "4,300 m (14,108 ft)",
    distance: "~35 km",
    difficulty: "Difficult",
    bestTime: "June to October",
    description: "A challenging trek to Jalsu Pass, offering stunning views of the Dhauladhar range and connecting to the remote regions.",
    tags: ["CHALLENGING", "5-6 Days", "4.7 (98+ Reviews)", "High Pass"],
    itinerary: [
      { day: "Day 1", title: "Dharamshala to Base", description: "Drive to trek base.", highlights: ["Base village", "Trek start"] },
      { day: "Day 2-3", title: "Trek to Pass Base", description: "Trek through forests towards pass.", highlights: ["Forest trek", "Mountain views", "Base camp"] },
      { day: "Day 4", title: "Jalsu Pass", description: "Cross the challenging pass.", highlights: ["Pass crossing", "Extreme views"] },
      { day: "Day 5-6", title: "Return", description: "Descend and return.", highlights: ["Descent", "Return"] },
    ],
    highlights: [
      { icon: "mountain", title: "Jalsu Pass", description: "Cross at 4,300m" },
      { icon: "eye", title: "Dhauladhar Views", description: "Stunning mountain views" },
      { icon: "leaf", title: "Forest Trail", description: "Dense forest trekking" },
      { icon: "camera", title: "Remote Areas", description: "Explore remote regions" },
    ],
    packingList: commonPacking,
    fitness: ["High stamina required", "Prior experience recommended"],
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Jalsu Pass?", answer: "Difficult. Requires good fitness." },
      { question: "Best time?", answer: "June to October." },
      { question: "Is it suitable for beginners?", answer: "Not recommended for beginners." },
      { question: "What makes it special?", answer: "Remote challenging trek with stunning views." },
    ],
    otherTreks: [
      { name: "Indrahar Pass", href: "/treks/indrahar-pass-trek", duration: "5-6 Days" },
      { name: "Triund Trek", href: "/treks/triund-trek", duration: "1-2 Days" },
    ],
  },

  "kang-la-pass-trek": {
    name: "Kang La Pass Trek",
    region: "Lahul",
    duration: "6-7 Days",
    price: "₹13,999",
    altitude: "5,440 m (17,851 ft)",
    distance: "~42 km",
    difficulty: "Difficult",
    bestTime: "July to September",
    description: "A challenging high-altitude trek to Kang La Pass, connecting Lahaul to Spiti through dramatic landscapes.",
    tags: ["CHALLENGING", "6-7 Days", "4.8 (112+ Reviews)", "High Pass"],
    itinerary: [
      { day: "Day 1", title: "Keylong to Base", description: "Drive to trek base and acclimatize.", highlights: ["Keylong", "Base camp", "Acclimatization"] },
      { day: "Day 2-3", title: "Trek to Pass Base", description: "Trek through alpine terrain towards pass.", highlights: ["Alpine trek", "Mountain views", "Base camp"] },
      { day: "Day 4", title: "Kang La Pass", description: "Cross the challenging pass at 5,440m.", highlights: ["Pass crossing", "Extreme altitude", "Descent"] },
      { day: "Day 5-6", title: "Descend to Spiti", description: "Descend into Spiti Valley.", highlights: ["Spiti Valley", "Descent", "Village visit"] },
      { day: "Day 7", title: "Return", description: "Drive back to Keylong/Manali.", highlights: ["Return journey"] },
    ],
    highlights: [
      { icon: "mountain", title: "Kang La Pass", description: "Cross at 5,440m" },
      { icon: "eye", title: "Spiti Views", description: "Views of Spiti Valley" },
      { icon: "leaf", title: "Alpine Terrain", description: "Trek through alpine landscapes" },
      { icon: "camera", title: "High Altitude", description: "Extreme mountain scenery" },
    ],
    packingList: commonPacking,
    fitness: ["Very high stamina required", "Prior high-altitude experience essential"],
    seasons: [
      { title: "Summer (July - August)", text: "Best weather for crossing" },
      { title: "Early Autumn (September)", text: "Clear views but very cold" },
    ],
    faqs: [
      { question: "How difficult is Kang La?", answer: "Very difficult. Requires significant experience." },
      { question: "Best time?", answer: "July to September." },
      { question: "Is it suitable for beginners?", answer: "Not recommended for beginners." },
      { question: "What makes it special?", answer: "Connects Lahaul to Spiti through high pass." },
    ],
    otherTreks: [
      { name: "Ghepan Lake", href: "/treks/ghepan-lake-trek", duration: "3-4 Days" },
      { name: "Parang La", href: "/treks/parang-la-trek", duration: "10-11 Days" },
    ],
  },

  "ghepan-lake-trek": {
    name: "Ghepan Lake Trek",
    region: "Lahul",
    duration: "3-4 Days",
    price: "₹6,999",
    altitude: "4,160 m (13,648 ft)",
    distance: "~15 km round trip",
    difficulty: "Moderate",
    bestTime: "June to October",
    description: "A beautiful trek to Ghepan Lake, a pristine alpine lake surrounded by snow-capped peaks.",
    tags: ["SCENIC", "3-4 Days", "4.6 (87+ Reviews)", "Lake Trek"],
    itinerary: [
      { day: "Day 1", title: "Keylong to Base", description: "Drive to trek base and start trek.", highlights: ["Keylong", "Base camp", "Trek start"] },
      { day: "Day 2", title: "Trek to Lake", description: "Trek through alpine terrain to Ghepan Lake.", highlights: ["Alpine trek", "Lake views", "Overnight camp"] },
      { day: "Day 3", title: "Lake Visit", description: "Visit the pristine lake and enjoy views.", highlights: ["Lake visit", "Photography", "Nature walk"] },
      { day: "Day 4", title: "Return", description: "Descend back to Keylong.", highlights: ["Descent", "Return"] },
    ],
    highlights: [
      { icon: "eye", title: "Pristine Lake", description: "Visit the beautiful Ghepan Lake" },
      { icon: "mountain", title: "Snow Peaks", description: "Surrounded by snow-capped mountains" },
      { icon: "leaf", title: "Alpine Scenery", description: "Trek through alpine landscapes" },
      { icon: "camera", title: "Photography", description: "Great photography opportunities" },
    ],
    packingList: commonPacking,
    fitness: commonFitness,
    seasons: commonSeasons,
    faqs: [
      { question: "How difficult is Ghepan Lake?", answer: "Moderate difficulty suitable for most trekkers." },
      { question: "Best time?", answer: "June to October." },
      { question: "What is special?", answer: "Pristine alpine lake with stunning views." },
      { question: "Fitness needed?", answer: "Basic fitness sufficient." },
    ],
    otherTreks: [
      { name: "Kang La Pass", href: "/treks/kang-la-pass-trek", duration: "6-7 Days" },
      { name: "Manimahesh Trek", href: "/treks/manimahesh-trek", duration: "4-5 Days" },
    ],
  },

  "great-himalayan-national-park": {
    name: "Great Himalayan National Park Trek",
    region: "Kullu Manali",
    duration: "5 Days",
    price: "Price on request",
    altitude: "Up to approximately 3,600 m",
    distance: "Approximately 30 km round trip",
    difficulty: "Moderate to Challenging",
    bestTime: "May to June and September to October",
    description:
      "Explore the forested Tirthan Valley and the protected landscapes of the Great Himalayan National Park with a local guide. The route passes through villages, river valleys, oak and deodar forest, and high alpine meadows. Trail conditions and access depend on permits and weather.",
    tags: ["WILDLIFE & WILDERNESS", "5 Days", "Moderate to Challenging", "UNESCO World Heritage Site"],
    itinerary: [
      { day: "Day 1", title: "Arrive in Tirthan Valley", description: "Meet your guide in the Tirthan Valley, review the route and permits, and settle in before the trek.", highlights: ["Tirthan Valley", "Guide briefing", "Route preparation"] },
      { day: "Day 2", title: "Gushaini to Rolla", description: "Follow the Tirthan River through forest and traditional mountain settlements to the riverside camp at Rolla.", highlights: ["River trail", "Forest walk", "Rolla camp"] },
      { day: "Day 3", title: "Rolla to Shilt", description: "Climb gradually through dense forest into higher, quieter country, with breaks to adjust to the altitude.", highlights: ["Forest ascent", "Mountain scenery", "High-country camp"] },
      { day: "Day 4", title: "Explore the upper trail", description: "Explore the upper trail with your guide, then return to camp. The day's route is adapted to current conditions and group fitness.", highlights: ["Alpine landscapes", "Guided nature walk", "Flexible route"] },
      { day: "Day 5", title: "Return to Gushaini", description: "Descend along the familiar forest trail and return to the valley. Trekking permits and park rules apply throughout.", highlights: ["Forest descent", "Tirthan Valley", "Park guidelines"] },
    ],
    highlights: [
      { icon: "leaf", title: "Protected wilderness", description: "Discover a UNESCO-listed landscape known for its biodiversity." },
      { icon: "mountain", title: "Tirthan Valley trails", description: "Walk from river-side villages into quiet high mountain country." },
      { icon: "eye", title: "Nature observation", description: "Look for signs of Himalayan wildlife with a knowledgeable local guide; sightings are never guaranteed." },
      { icon: "camera", title: "Forest and alpine scenery", description: "Experience changing landscapes from deodar forest to open meadows." },
    ],
    packingList: commonPacking,
    fitness: [
      "Prepare for several consecutive days of walking on uneven mountain trails",
      "Build stamina with regular hikes before departure",
      "Discuss medical or altitude concerns with a qualified clinician",
    ],
    seasons: [
      { title: "Late spring to early summer (May - June)", text: "Forest trails open up as conditions allow; check current access and park permits before travel." },
      { title: "Early autumn (September - October)", text: "Often brings clearer mountain views and cooler nights. Weather and trail access can change quickly." },
    ],
    faqs: [
      { question: "Do I need a permit for the trek?", answer: "Park access requires the applicable permits and must follow current Great Himalayan National Park rules. We confirm requirements before departure." },
      { question: "How challenging is this trek?", answer: "Expect sustained walking, uneven trails, and changing altitude. The exact route is adjusted to current conditions and the group's experience." },
      { question: "Will I see wildlife?", answer: "Wildlife lives in the park, but sightings cannot be promised. Please observe animals from a respectful distance and follow your guide's instructions." },
      { question: "What is the best time to go?", answer: "May to June and September to October are common trekking windows, subject to current weather, permits, and trail conditions." },
    ],
    otherTreks: [
      { name: "Beas Kund Trek", href: "/treks/beas-kund-trek", duration: "3-4 Days" },
      { name: "Bhrigu Lake Trek", href: "/treks/bhrigu-lake-trek", duration: "3-4 Days" },
    ],
  },

  "snow-leopard-snow-expedition": {
    name: "Snow Leopard Snow Expedition",
    region: "Spiti",
    duration: "6-7 Days",
    price: "Price on request",
    altitude: "High-altitude Spiti, up to approximately 4,200 m",
    distance: "Variable; local walks depend on conditions",
    difficulty: "Moderate to Challenging",
    bestTime: "January to March",
    description:
      "Spend winter in the high-altitude villages of Spiti on a locally guided wildlife expedition focused on the elusive snow leopard. Base yourself near Kibber, scan the surrounding slopes with experienced local trackers, and learn about the region's wildlife and winter life. Sightings are not guaranteed; the itinerary adapts to weather, road access, and animal movement.",
    tags: ["WINTER WILDLIFE", "6-7 Days", "Moderate to Challenging", "SIGHTINGS NOT GUARANTEED"],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kaza", description: "Meet your local team, review winter travel conditions, and settle in for an initial acclimatization day.", highlights: ["Kaza arrival", "Local briefing", "Acclimatization"] },
      { day: "Day 2", title: "Kaza to Kibber", description: "Travel to Kibber when roads are open and safe. Meet local trackers and learn responsible wildlife observation practices.", highlights: ["Kibber village", "Tracker introduction", "Wildlife guidelines"] },
      { day: "Day 3", title: "Guided wildlife observation", description: "Scan suitable slopes with local trackers. The day plan responds to recent field information and weather.", highlights: ["Local tracking", "Slope scanning", "Flexible field plan"] },
      { day: "Day 4", title: "Explore the Spiti landscape", description: "Continue guided observation in the surrounding region, with warm breaks and time to learn about winter ecology.", highlights: ["Winter landscapes", "Local ecology", "Responsible viewing"] },
      { day: "Day 5", title: "Further field observation", description: "Join another field session with your trackers. Wildlife activity and access vary, so sightings cannot be guaranteed.", highlights: ["Guided field session", "Wildlife photography", "Flexible schedule"] },
      { day: "Day 6", title: "Return to Kaza", description: "Travel back to Kaza if road and weather conditions permit, with a buffer for winter delays.", highlights: ["Return journey", "Road-condition check", "Trip wrap-up"] },
      { day: "Day 7", title: "Departure", description: "Depart according to current road conditions. Keep additional buffer days for winter travel disruptions.", highlights: ["Departure planning", "Weather check", "Flexible onward travel"] },
    ],
    highlights: [
      { icon: "eye", title: "Local wildlife trackers", description: "Learn from community guides who know the landscape and its wildlife." },
      { icon: "mountain", title: "Winter in Spiti", description: "Experience the high-altitude cold-desert landscape in its quiet winter season." },
      { icon: "camera", title: "Patient wildlife watching", description: "Use guided observation and binoculars to scan distant slopes without disturbing wildlife." },
      { icon: "leaf", title: "Responsible expedition", description: "Follow local guidance, respect wildlife distances, and leave no trace." },
    ],
    packingList: [
      { category: "Cold-weather layers", items: ["Insulated down jacket", "Thermal base layers", "Windproof outer shell", "Warm trousers", "Wool hat and neck warmer", "Insulated gloves"] },
      { category: "Footwear", items: ["Insulated trekking boots", "Warm wool socks", "Gaiters if advised for current snow conditions"] },
      { category: "Field essentials", items: ["Sunglasses with UV protection", "Sunscreen", "Binoculars", "Camera with spare batteries", "Water bottle", "Headlamp"] },
      { category: "Health and safety", items: ["Personal medications", "Basic first aid kit", "Moisturizer and lip balm", "Any prescribed altitude medication"] },
    ],
    fitness: [
      "Be comfortable walking outdoors in cold weather on uneven terrain",
      "Prepare for short, slow walks at high altitude and follow acclimatization guidance",
      "Discuss cold-weather and altitude health concerns with a qualified clinician before travel",
    ],
    seasons: [
      { title: "Winter (January - March)", text: "The main snow leopard observation season, with very cold temperatures and weather-dependent access. Carry proper winter equipment and allow schedule flexibility." },
    ],
    faqs: [
      { question: "Are snow leopard sightings guaranteed?", answer: "No. Snow leopards are elusive wild animals, and sightings depend on animal movement, weather, and field conditions." },
      { question: "How cold does it get?", answer: "Winter in Spiti can be extremely cold, especially at night. Bring suitable insulated layers and follow your local team's advice." },
      { question: "Can I travel to Spiti in winter?", answer: "Winter roads can close or be delayed by snow and weather. The itinerary is subject to safe access, and extra buffer days are strongly recommended." },
      { question: "Is this suitable for beginners?", answer: "You do not need technical climbing skills, but you should be prepared for cold, high altitude, and walking on uneven ground." },
    ],
    otherTreks: [
      { name: "4×4 Spiti Expedition", href: "/treks/4x4-spiti-expedition", duration: "6 Nights / 7 Days" },
      { name: "Parang La Trek", href: "/treks/parang-la-trek", duration: "10-11 Days" },
      { name: "Ghepan Lake Trek", href: "/treks/ghepan-lake-trek", duration: "3-4 Days" },
    ],
  },

  "4x4-spiti-expedition": {
    name: "4×4 Spiti Expedition",
    region: "Kinnaur & Spiti",
    duration: "6 Nights / 7 Days",
    price: "Price on request",
    altitude: "High-altitude winter terrain",
    distance: "Delhi – Shimla – Rampur – Chitkul – Kaza – Kalpa",
    difficulty: "Winter 4×4 expedition",
    bestTime: "Winter 2026–27",
    description:
      "A convoy-style winter road journey through Kinnaur and Spiti, travelling from Shimla via Rampur and Chitkul to Kaza, then returning through Kalpa. The itinerary, inclusions, and packing guidance are adapted from the supplied Winter Spiti 4×4 PDF. The source PDF identifies another operator, so confirm Maya Tours' final package details, price, and availability before booking. Winter access, weather, and safety decisions can change the plan.",
    tags: ["WINTER 4×4 EXPEDITION", "6 Nights / 7 Days", "Winter 2026–27", "SPITI VALLEY"],
    itinerary: [
      { day: "Day 0", title: "Delhi to Shimla", description: "Board the overnight Volvo from Delhi to the pre-decided Chandigarh or Shimla pickup point. Confirm the pickup location and transfer timing before departure.", highlights: ["Overnight Volvo transfer", "Chandigarh / Shimla pickup"] },
      { day: "Day 1", title: "Shimla to Rampur & expedition briefing", description: "Meet the 4×4 convoy at the confirmed pickup point and drive via Kufri and Narkanda alongside the Sutlej River to Rampur. Check in, rest, and attend the winter-terrain, convoy, and safety briefing. Overnight in Rampur.", highlights: ["Kufri and Narkanda", "Sutlej River", "Convoy safety briefing"] },
      { day: "Day 2", title: "Rampur to Chitkul · approx. 116 km", description: "Drive towards Chitkul through the Sutlej and Baspa valleys. Stop at Karcham Dam if conditions allow, then explore the village and its snow-covered surroundings when safely accessible. Overnight in Chitkul.", highlights: ["Karcham Dam", "Baspa Valley", "Chitkul village"] },
      { day: "Day 3", title: "Chitkul to Kaza · approx. 257 km", description: "Transfer to Kaza via Khab Bridge and the Spiti Valley. Winter sections, including Malling Nallah, are crossed only when road and official conditions permit. Tabo Monastery or Lingti waterfall may be visited if time and safe access allow. Overnight in Kaza.", highlights: ["Khab Bridge", "Tabo Monastery, if accessible", "Kaza"] },
      { day: "Day 4", title: "Kaza sightseeing", description: "Explore Langza, Komic, and Hikkim, followed by Key Monastery, Kibber, and Chicham Bridge where weather, daylight, and road access permit. Return to Kaza for the night.", highlights: ["Langza, Komic and Hikkim", "Key Monastery", "Kibber and Chicham Bridge, if accessible"] },
      { day: "Day 5", title: "4×4 exploration around Kaza", description: "Take a guided 4×4 outing on selected snow-covered tracks only when the team considers conditions safe. Follow convoy instructions and local guidance. Wildlife sightings, including snow leopard, are rare and not guaranteed. Return to Kaza.", highlights: ["Guided winter 4×4 outing", "Convoy safety", "Kaza"] },
      { day: "Day 6", title: "Kaza to Kalpa · approx. 216 km", description: "Drive back through Spiti and Kinnaur towards Kalpa. Stop at Nako Lake and Reckong Peo if access and timing allow. Check in at Kalpa; views of Kinnaur Kailash depend on visibility. Overnight in Kalpa.", highlights: ["Nako Lake, if accessible", "Reckong Peo", "Kalpa"] },
      { day: "Day 7", title: "Kalpa to Shimla / onward departure", description: "After breakfast, visit a local monastery or temple and Kalpa's Suicide Point only if time and access permit. Drive towards Shimla and continue onward as arranged. Keep onward connections flexible; the supplied PDF lists a return bus to Delhi.", highlights: ["Kalpa, if accessible", "Return towards Shimla", "Onward transfer as confirmed"] },
    ],
    highlights: [
      { icon: "mountain", title: "Kinnaur and Chitkul", description: "Follow the Sutlej and Baspa valleys through Narkanda, Rampur, Karcham, and Chitkul, subject to winter access." },
      { icon: "temple", title: "Spiti monasteries", description: "Visit Tabo and Key monasteries when the route, opening conditions, and daylight allow." },
      { icon: "eye", title: "Kaza and high villages", description: "Explore Kaza, Langza, Komic, Hikkim, Kibber, and Chicham Bridge only where safely accessible." },
      { icon: "camera", title: "Winter 4×4 convoy", description: "A team-led convoy and selected snow-track exploration adapt to road conditions; wildlife sightings are never guaranteed." },
    ],
    included: [
      "Delhi–Chandigarh / Shimla bus transfers for the seat-in-vehicle option, as per the confirmed departure plan.",
      "4×4 transport for the selected option; pickup and return city depend on the confirmed plan.",
      "Six nights' accommodation: Rampur (1), Chitkul (1), Kaza (3), and Kalpa (1).",
      "Six breakfasts and six dinners, from Day 1 dinner through Day 7 breakfast.",
      "Evening tea or soup and snacks during the trip.",
      "Lead / support vehicle and team-leader support; walkie-talkies where provided.",
      "Emergency local assistance, oxygen cans, and a basic medical kit.",
      "Driver allowances, tolls, parking, and state taxes for the included transport option.",
    ],
    excluded: [
      "Travel or medical insurance, personal medicines, and medical expenses.",
      "Winter clothing and personal snow or trekking gear.",
      "Lunch, tips, personal expenses, and optional activities.",
      "Additional transport, accommodation, or other costs caused by road closures, weather, or itinerary changes.",
      "Fuel for a self-drive vehicle; self-drive tolls, parking, and state taxes unless included in the confirmed option.",
      "Anything not explicitly listed in Maya Tours' confirmed written package details.",
    ],
    packingList: [
      { category: "Winter clothing", items: ["Down jacket suitable for severe cold", "Thermal top and bottom, fleece layers, and winter woollen pants", "Waterproof woollen gloves, woollen cap, and neck warmer / bandana", "Quick-dry towel"] },
      { category: "Footwear & equipment", items: ["Trekking, hiking, or snow boots", "Four pairs of sports / trekking socks and two pairs of woollen socks", "Slippers or floaters", "50–60 litre backpack, head torch, and insulated 1-litre water bottle"] },
      { category: "Personal essentials", items: ["UV-protective sunglasses and SPF 40 sunscreen", "Toiletries, toilet paper / wet tissues, sanitizer, and waste bags", "Power bank, high-calorie snacks, protein bars, or nuts", "Personal medicines and first-aid supplies; ask a clinician about medicines"] },
      { category: "Self-drive 4×4 checklist", items: ["Electric air pump, puncture repair kit, and compatible spare tube(s)", "Jack, wheel spanner, and vehicle documents", "Coolant, engine oil, M-Seal, quick adhesive, zip ties, and duct tape", "Have tyres, battery, brakes, heating, wipers, lights, and 4×4 system inspected before departure"] },
    ],
    fitness: [
      "Winter in Spiti can be severe; carry suitable insulated clothing and be prepared for basic or limited facilities.",
      "Keep buffer time in onward and return travel plans because road access and the itinerary may change.",
      "Follow acclimatisation guidance, report altitude-sickness symptoms promptly, and seek medical advice.",
      "For self-drive, carry the required ID and driving documents and follow the trip leader's convoy instructions.",
    ],
    seasons: [
      { title: "Winter 2026–27", text: "Departure dates, road access, and operational feasibility depend on weather and official restrictions. Confirm current conditions and the final departure plan before travel." },
    ],
    faqs: [
      { question: "Will every stop on the itinerary be visited?", answer: "No. Snow, ice, road closures, and official restrictions can affect access to Chitkul, Tabo, Nako, Chicham Bridge, and nearby villages. Stops may be changed or skipped for safety." },
      { question: "Are snowfall or wildlife sightings guaranteed?", answer: "No. Snowfall, mountain views, and wildlife sightings depend on conditions and cannot be guaranteed." },
      { question: "Why does the itinerary include Day 0 as well as Day 1–7?", answer: "The supplied PDF labels the overnight Delhi-to-Shimla transfer as Day 0 and then lists Days 1–7, while describing the package as 6 nights / 7 days. Confirm the exact departure and return timing with Maya Tours before booking." },
      { question: "Are the PDF prices and booking terms valid for Maya Tours?", answer: "The supplied PDF identifies another operator, so its rates, payment instructions, cancellation terms, and contact details are not presented as Maya Tours' terms. Ask Maya Tours to confirm current prices, availability, vehicle option, inclusions, and booking conditions." },
      { question: "Do I need winter driving experience?", answer: "Follow the convoy leader's directions and current local advice. Self-drive vehicle participation, documentation, and driver requirements must be confirmed before booking." },
    ],
    otherTreks: [
      { name: "Snow Leopard Snow Expedition", href: "/treks/snow-leopard-snow-expedition", duration: "6-7 Days" },
      { name: "Parang La Trek", href: "/treks/parang-la-trek", duration: "10-11 Days" },
    ],
  },

  "winter-spiti-kinnaur-4x4-expedition": {
    kind: "tour",
    name: "Winter ❄️ Spiti-Kinnaur 4×4 Expedition",
    region: "Kinnaur & Spiti",
    duration: "7 Nights / 8 Days",
    price: "₹38,999",
    altitude: "High-altitude winter terrain",
    distance: "Shimla – Narkanda – Rakcham – Nako – Tabo – Kaza – Kalpa – Shimla",
    difficulty: "Winter road trip · conditions vary",
    bestTime: "2 January – March 2027",
    description:
      "Travel from Shimla through Narkanda, Kinnaur, and Spiti before returning from Kalpa. The package is ₹38,999 for the Jimny triple-sharing option, with a Gurkha support vehicle, premium amenities, and a complimentary photo shoot with a content creator throughout the expedition. Batches are planned from 2 January through March 2027; confirm dates and availability with Maya Tours. Winter road access and sightseeing depend on weather and official conditions.",
    tags: ["7 Nights / 8 Days", "Jimny 4×4", "Gurkha support vehicle", "Winter 2027"],

    itinerary: [
      {
        day: "Day 1",
        title: "Shimla to Narkanda – Scenic Mountain Drive",
        description:
          "Begin your journey from Shimla towards Narkanda, enjoying scenic views of the Himalayan landscapes along the way. On arrival, visit the beautiful Tanni Jubbar Lake and experience the peaceful surroundings. Later, attend the expedition briefing in Narkanda to prepare for the upcoming journey.",
        highlights: [
          "Scenic drive from Shimla to Narkanda",
          "Visit to Tanni Jubbar Lake",
          "Expedition briefing and trip orientation",
          "Overnight stay in Narkanda",
        ],
      },
      {
        day: "Day 2",
        title: "Narkanda to Rakcham – Exploring Sangla Valley",
        description:
          "After breakfast, proceed towards the picturesque Sangla Valley, travelling through the beautiful landscapes of Kinnaur. Explore Sangla and continue towards Chitkul, a charming Himalayan village popularly known as one of the last inhabited villages near the India–Tibet border. Later, drive to Rakcham for an overnight stay. Sightseeing and travel are subject to winter road conditions and local accessibility.",
        highlights: [
          "Scenic drive through Kinnaur Valley",
          "Explore the beautiful Sangla village",
          "Visit Chitkul village, subject to road access",
          "Overnight stay in Rakcham",
        ],
      },
      {
        day: "Day 3",
        title: "Rakcham to Nako – Journey into Spiti Valley",
        description:
          "Enjoy breakfast before continuing your journey towards Nako through the spectacular mountain landscapes of Kinnaur. Experience the changing Himalayan scenery as you approach the higher-altitude regions of Spiti. On arrival, visit the serene Nako Lake, subject to weather and local accessibility. Spend the evening exploring the peaceful surroundings and enjoy an overnight stay in Nako.",
        highlights: [
          "Scenic mountain drive towards Nako",
          "Explore the beautiful Nako village",
          "Visit Nako Lake, subject to accessibility",
          "Overnight stay in Nako",
        ],
      },
      {
        day: "Day 4",
        title: "Nako to Tabo – Monasteries and Himalayan Heritage",
        description:
          "After breakfast, depart for Tabo, travelling through the dramatic landscapes of the Spiti region. En route, visit the ancient Dhankar Monastery, perched dramatically above the valley, offering beautiful views of the surrounding mountains. Continue towards Tabo and explore the historic Tabo Monastery, renowned for its rich Buddhist heritage and traditional architecture. Sightseeing will depend on monastery opening hours and road conditions.",
        highlights: [
          "Drive through the scenic Spiti Valley",
          "Visit the historic Dhankar Monastery",
          "Explore the ancient Tabo Monastery",
          "Overnight stay in Tabo",
        ],
      },
      {
        day: "Day 5",
        title: "Tabo to Kaza – Discovering the Heart of Spiti",
        description:
          "Begin the day with breakfast and continue towards Kaza, the main town and administrative centre of Spiti Valley. En route, visit the iconic Key Monastery, known for its hilltop setting and Tibetan Buddhist heritage. Explore Kaza town and proceed towards Kibber village and the spectacular Chicham Bridge, one of the region's most remarkable engineering landmarks. Visits will be planned according to weather, daylight and road accessibility.",
        highlights: [
          "Visit the iconic Key Monastery",
          "Explore Kaza town and local surroundings",
          "Discover the traditional village of Kibber",
          "Visit the spectacular Chicham Bridge",
          "Overnight stay in Kaza",
        ],
      },
      {
        day: "Day 6",
        title: "Kaza – Leisure, Acclimatisation and Local Exploration",
        description:
          "Enjoy a flexible day in Kaza to relax, acclimatise to the high-altitude environment and explore the surrounding region at a comfortable pace. Depending on weather and road conditions, you may opt for additional local sightseeing or spend time discovering the unique culture, traditional lifestyle and scenic beauty of Spiti Valley. This buffer day also provides flexibility in case of weather-related or road delays.",
        highlights: [
          "Leisure day in Kaza",
          "Time for high-altitude acclimatisation",
          "Optional local sightseeing, subject to conditions",
          "Weather and road contingency buffer",
          "Overnight stay in Kaza",
        ],
      },
      {
        day: "Day 7",
        title: "Kaza to Kalpa – Return Through the Himalayan Valleys",
        description:
          "After breakfast, begin your return journey from Kaza towards Kalpa, passing through the breathtaking landscapes of Spiti and Kinnaur. Enjoy picturesque mountain views and the changing scenery along the route. On arrival in Kalpa, explore the local market and visit Reckong Peo Monastery, depending on your arrival time and accessibility. Enjoy a relaxing evening with an overnight stay in Kalpa.",
        highlights: [
          "Scenic drive from Kaza to Kalpa",
          "Experience the landscapes of Spiti and Kinnaur",
          "Explore Kalpa Market",
          "Visit Reckong Peo Monastery, subject to access",
          "Overnight stay in Kalpa",
        ],
      },
      {
        day: "Day 8",
        title: "Kalpa to Shimla – Departure with Mountain Memories",
        description:
          "After breakfast, check out and begin your return journey from Kalpa to Shimla. Enjoy the final views of the magnificent Himalayan landscapes along the way. Arrive in Shimla by approximately 6:00 p.m., marking the end of your memorable Spiti Valley expedition. The arrival time is tentative and may vary depending on road, traffic and weather conditions.",
        highlights: [
          "Breakfast and hotel checkout",
          "Scenic return drive from Kalpa to Shimla",
          "Planned arrival in Shimla by 6:00 p.m.",
          "End of the Spiti Valley expedition",
        ],
      },
    ],

    highlights: [
      {
        icon: "mountain",
        title: "Winter Kinnaur & Spiti",
        description:
          "Journey through Narkanda, Sangla, Chitkul, Nako, Tabo, Kaza, and Kalpa in a winter 4×4 convoy.",
      },
      {
        icon: "temple",
        title: "Monasteries & mountain villages",
        description:
          "Visit Dhankar, Tabo, and Key monasteries, with time in Kibber and other villages when safely accessible.",
      },
      {
        icon: "camera",
        title: "Content creator photo shoot",
        description:
          "A complimentary photo shoot with a content creator is available throughout the expedition.",
      },
      {
        icon: "eye",
        title: "Dedicated support vehicle",
        description:
          "Travel in the Jimny triple-sharing option with a Gurkha support vehicle for the expedition.",
      },
    ],
    included: [
      "Jimny 4×4 expedition option with triple sharing; package price ₹38,999 per person.",
      "Gurkha car as the supporting vehicle.",
      "Complimentary photo shoot with a content creator throughout the expedition.",
      "Premium amenities as offered in the confirmed package.",
      "Expedition briefing in Narkanda.",
    ],
    excluded: [],
    packingList: [
      {
        category: "Warm layers",
        items: [
          "Insulated jacket, thermals, fleece layers, warm trousers, gloves, and a woollen hat",
          "Warm socks and winter-ready, grippy footwear",
          "Personal medicines and basic toiletries",
        ],
      },
      {
        category: "Road-trip essentials",
        items: [
          "Photo ID, booking details, and emergency contacts",
          "Sunglasses, sunscreen, reusable water bottle, and power bank",
          "Keep onward travel flexible in case winter roads affect timings",
        ],
      },
    ],
    fitness: [
      "Winter road access can change because of snow, ice, landslides, or official restrictions; the route may be reordered or stops skipped.",
      "The Day 6 buffer is intended to help manage delays; it does not guarantee that all planned locations will be accessible.",
      "The Kalpa-to-Shimla arrival by 6:00 p.m. is a target and may change with road and traffic conditions.",
      "Confirm accommodation, meals, final vehicle arrangements, batch dates, and package inclusions with Maya Tours before booking.",
    ],
    seasons: [
      {
        title: "Winter batches · January to March 2027",
        text: "Batches are planned from 2 January through March 2027. Contact Maya Tours for the next available departure and current road conditions.",
      },
    ],
    faqs: [
      {
        question: "What is included in the ₹38,999 package?",
        answer:
          "The supplied package details specify the Jimny triple-sharing option, a Gurkha support vehicle, premium amenities, and a complimentary content-creator photo shoot. Confirm accommodation, meals, and all final inclusions with Maya Tours before paying.",
      },
      {
        question: "When do the batches depart?",
        answer:
          "Batches are planned from 2 January through March 2027 and will run successively. Contact Maya Tours to confirm the next batch date and availability.",
      },
      {
        question: "Will every sightseeing stop be visited?",
        answer:
          "Not necessarily. Snow, ice, road closures, daylight, and official restrictions may affect access to Tanni Jubbar Lake, Chitkul, Nako Lake, monasteries, Kibber, and Chicham Bridge. The team may change or skip stops for safety.",
      },
      {
        question: "Where is the expedition briefing?",
        answer: "The expedition briefing is planned in Narkanda.",
      },
    ],
    otherTreks: [
      { name: "4×4 Spiti Expedition", href: "/treks/4x4-spiti-expedition", duration: "6 Nights / 7 Days" },
      { name: "Winter Spiti 2026–27", href: "/winter-spiti", duration: "7 Nights / 8 Days" },
    ],
  },
};
