export type FeaturesItem = {
  href: string;
  alt: string;
  imgSrc: string;
  label: string;
  title: string;
  description: string;
};
export const features: FeaturesItem[] = [
    { href: "/contact", alt: "Romantic Manali & Solang", imgSrc: "/assets/cloned/images/Honeymoon-Cover-image.webp", label: "5 Days / 4 Nights", title: "Romantic Manali & Solang", description: "Hadimba Temple, Old Manali Cafés & Solang Adventures" },
    { href: "/contact", alt: "Tirthan Valley Hidden Romance", imgSrc: "/assets/cloned/images/ttvalley.webp", label: "5 Days / 4 Nights", title: "Tirthan Valley Hidden Romance", description: "Wooden Riverside Cabins, Oak Hikes & Serolsar Lake" },
    { href: "/contact", alt: "Shimla Kufri Luxury Retreat", imgSrc: "/assets/cloned/images/shimlahd.webp", label: "4 Days / 3 Nights", title: "Shimla Kufri Luxury Retreat", description: "Hillside Balcony Stays, Kufri Snow & Hatu Peak Sunset Picnic" }
];

export type Features2Item = {
  href: string;
  alt: string;
  imgSrc: string;
  label: string;
  title: string;
  description: string;
  conditions: string;
  highlights: string[];
};
export const features2: Features2Item[] = [
    { href: "/contact", alt: "Winter Cabins", imgSrc: "/assets/cloned/images/shimlaimageneww.webp", label: "Dec - Feb", title: "Winter Cabins", description: "-5°C to 8°C • Wooden cabins draped in thick snow, cracking stone fireplaces, and steaming mugs of local herbal tea. Experience the quietest, most peaceful phase of the mountains.", conditions: "Passes closed; valley roads open with caution", highlights: ["Track wild Snow Leopards in Spiti", "Warm woodfired homestays", "Skiing down Solang's fresh powder"] },
    { href: "/contact", alt: "Spring Bloom", imgSrc: "/assets/cloned/images/100aa1f6f694.webp", label: "Mar - May", title: "Spring Bloom", description: "12°C to 24°C • Apple orchards burst into soft pink clouds. The winter snow melts into rushing crystal streams, carpeted by violet primulas and yellow anemones.", conditions: "Highway networks clear and accessible", highlights: ["Stroll through Kinnaur orchards", "Catch wild rhododendron blooms", "Walk beside fresh crystal streams"] },
    { href: "/contact", alt: "Monsoon Mist", imgSrc: "/assets/cloned/images/birbillingnew.webp", label: "Jun - Aug", title: "Monsoon Mist", description: "15°C to 26°C • Outer hills are covered in dramatic rolling mists and deep green pine forests. Beyond the wet ridges, the dry rain-shadow valley of Spiti boasts clear blue skies.", conditions: "Check local weather before setting out", highlights: ["Explore misty pine forests", "Visit Spiti's dry rain-shadow valleys", "See the hills turn deep green"] },
    { href: "/contact", alt: "Autumn Gold", imgSrc: "/assets/cloned/images/ee5548e0d6b1.webp", label: "Sep - Nov", title: "Autumn Gold", description: "5°C to 18°C • The sharpest, clearest atmosphere of the year. Maple and birch forests burn in brilliant shades of amber, rust, and gold beneath giant white peaks.", conditions: "Crisp days and clear mountain views", highlights: ["Walk beneath golden maple trees", "Take in clear views of the white peaks", "Photograph autumn colors in Kinnaur"] },
    { href: "/treks/winter-spiti-kinnaur-4x4-expedition", alt: "Winter Spiti-Kinnaur 4×4 expedition", imgSrc: "/assets/cloned/images/bba446e5b2b8.webp", label: "7 Nights / 8 Days · ₹38,999", title: "Winter Spiti-Kinnaur 4×4 Expedition", description: "Explore Narkanda, Kinnaur, and Spiti in a Jimny with a Gurkha support vehicle, Narkanda briefing, and complimentary content-creator photo shoot. Batches planned from 2 January through March 2027.", conditions: "Winter access depends on weather, road status, and official guidance", highlights: ["Seven-night expedition with a Kaza buffer day", "Jimny triple sharing and Gurkha support vehicle", "Complimentary photo shoot throughout the trip"] },
    { href: "/contact", alt: "Sunset Peaks", imgSrc: "/assets/cloned/images/sunset.jpg", label: "Year Round", title: "Sunset Peaks", description: "Varies by altitude • Watch the snow crests turn golden, copper, and rose as the sun dips below the horizon. Every evening in the high Himalayas offers a unique artistic display.", conditions: "Sunset colors vary with weather and altitude", highlights: ["Watch the peaks turn golden at dusk", "Capture copper and rose mountain light", "Enjoy a new view every evening"] },
    { href: "/contact", alt: "Milky Way Sky", imgSrc: "/assets/cloned/images/Milky.jpg", label: "New Moon", title: "Milky Way Sky", description: "-10°C to 10°C • Under zero light pollution at 4,400m elevation, witness the cosmic dust lane of the Milky Way stretching across Spiti and Kinnaur skies with brilliant visibility.", conditions: "Best visibility on clear, moonless nights", highlights: ["Stargaze beneath zero light pollution", "See the Milky Way over Spiti", "Visit high-altitude viewing spots"] }
];

export type TextLink2DataItem = {
  label: string;
};
export const textLink2Data: TextLink2DataItem[] = [
    { label: "All Experiences" },
    { label: "Culinary Trails" },
    { label: "Adventure" },
    { label: "Heritage & Slow Travel" }
];

export type Features3Item = {
  alt: string;
  imgSrc: string;
  text: string;
  title: string;
  description: string;
  href: string;
};
export const features3: Features3Item[] = [
    { alt: "Romantic Escapes", imgSrc: "/assets/cloned/images/RomanticEscapes.webp", text: "Couples & Honeymoons", title: "Romantic Escapes", description: "Private candlelit arrangements, riverside dining, and luxury alpine cabins.", href: "/contact" },
    { alt: "Food & Culinary Trails", imgSrc: "/assets/cloned/images/Food.webp", text: "Local Cuisine", title: "Food & Culinary Trails", description: "Taste woodfired trout, steaming siddu, and organic village-sourced dishes.", href: "/contact" },
    { alt: "Camping Expeditions", imgSrc: "/assets/cloned/images/Camping.webp", text: "Wilderness Stays", title: "Camping Expeditions", description: "Premium double-layer canvas stays pitched under ancient deodar forests.", href: "/treks" },
    { alt: "Adventure Journeys", imgSrc: "/assets/cloned/images/Adventure.webp", text: "Thrill Seekers", title: "Adventure Journeys", description: "Tandem flights, river rafting, and extreme sports across Himalayan ridges.", href: "/treks" },
    { alt: "Village & Culture", imgSrc: "/assets/cloned/images/Kalpa-Himachal-Pradesh.webp", text: "Local Encounters", title: "Village & Culture", description: "Shawl weaving classes, architecture walks, and stays in heritage homes.", href: "/contact" },
    { alt: "Family Holidays", imgSrc: "/assets/cloned/images/Family1.webp", text: "Relaxed Travel", title: "Family Holidays", description: "Easy walks, nature picnics, and safe outdoor itineraries tailored for all ages.", href: "/contact" },
    { alt: "Hidden Himalayas", imgSrc: "/assets/cloned/images/85f52abdeae6.webp", text: "Offbeat Paths", title: "Hidden Himalayas", description: "Explore untouched valleys, remote hamlets, and trails beyond the map.", href: "/treks" },
    { alt: "Festivals & Events", imgSrc: "/assets/cloned/images/4e978f6e7d62.webp", text: "Cultural Celebrations", title: "Festivals & Events", description: "Experience Kullu Dussehra, Losar monastic dances, and ancient temple fairs.", href: "/contact" },
    { alt: "Motorcycle Expeditions", imgSrc: "/assets/cloned/images/motorbike.webp", text: "Road Trips", title: "Motorcycle Expeditions", description: "Ride Royal Enfield Himalayans across high unpaved passes like Sach & Spiti.", href: "/contact" }
];

export type Features4Item = {
  variant: string;
  title: string;
  description: string;
  label?: string;
};
export const features4: Features4Item[] = [
    { variant: "unforgettable-himachal-tour-packages", title: "Unforgettable Himachal Tour Packages", description: "The state of Himachal Pradesh is vast, featuring lush river valleys, dense pine forests, and high-altitude cold deserts. Our", label: "are designed to showcase the very best of this diversity. We don't just book hotels; we architect complete mountain journeys. Our local drivers are trained for high-altitude terrain, and our itineraries are paced to prevent altitude sickness while maximizing your time." },
    { variant: "the-ultimate-spiti-valley-tours", title: "The Ultimate Spiti Valley Tours", description: "takes you through the magnificent Kunzum Pass, the azure waters of Chandratal Lake, and the thousand-year-old Key Monastery. Traveling in our specialized 4x4 vehicles ensures you conquer the rugged terrain safely." },
    { variant: "boutique-shimla-manali-packages", title: "Boutique Shimla & Manali Packages", description: "are perfect for you. Shimla offers a walk through British Indian history with its Victorian architecture, while Manali serves as the gateway to the high passes like Rohtang and the engineering marvel, Atal Tunnel. We pair these classic destinations with luxury boutique stays away from the crowded centers." },
    { variant: "offbeat-escapes-kasol-jibhi", title: "Offbeat Escapes: Kasol & Jibhi", description: "offer the magic of staying in authentic wooden treehouses amidst dense cedar forests in the Banjar Valley, complete with hikes to secret waterfalls and the Jalori Pass." },
    { variant: "trekking-in-himachal-expeditions-trails", title: "Trekking in Himachal: Expeditions & Trails", description: "is a rite of passage for outdoor enthusiasts. As an authorized trekking operator, we guide you through pristine alpine routes. From beginner-friendly trails like the Triund Trek and Kheerganga Trek to challenging glaciated routes like the Hampta Pass Trek and Bhrigu Lake Trek, our certified mountaineers and Sherpa staff provide unparalleled safety and comfort. Our trekking packages include premium dome tents, -5°C sleeping bags, and nutritious mountain meals." }
];

export type ListRow2DataItem = {
  href: string;
  label: string;
};
export const listRow2Data: ListRow2DataItem[] = [
    { href: "/#destinations", label: "Destinations" },
    { href: "/treks", label: "Treks" },
    { href: "/#tour-packages", label: "Himachal Tours" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About Maya Tours" },
    { href: "/contact", label: "Contact Us" }
];

export type ListRow2Data2Item = {
  href: string;
  label: string;
};
export const listRow2Data2: ListRow2Data2Item[] = [
    { href: "/contact", label: "Trip Planner" },
    { href: "/hotel-booking", label: "Hotels in Shimla" },
    { href: "/taxi-booking", label: "Private Taxi" },
    { href: "/treks", label: "Trek Packages" },
    { href: "/#tour-packages", label: "Himachal Tour Packages" },
    { href: "/about", label: "About Us" }
];

export type ListRow3DataItem = {
  href: string;
  label: string;
};
export const listRow3Data: ListRow3DataItem[] = [
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/refund", label: "Refund Policy" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/contact", label: "Contact Us" }
];

