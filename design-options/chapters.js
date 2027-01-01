/* Ten leaves for Mysuru Dasara. Each record keeps four ritual keys separate:
   tithi, standard Navadurga form, palace observance and hill alankara. */
window.DASARA_CHAPTERS = [
  {
    n: 1, roman: 'I', slug: 'shailaputri', name: 'Shailaputri', shortName: 'Shaila',
    kannada: 'ಶೈಲಪುತ್ರಿ', meaning: 'Daughter of the mountain',
    tithi: 'Prathama', date: '11 Oct 2026', dateLong: '11 October 2026',
    colorName: 'Orange', colorHex: '#d27b30',
    vahana: 'Nandi bull', weapons: 'Trident and lotus', arms: 2, posture: 'seated',
    hill: 'Brahmi', hillNote: 'The inaugural Utsava Murti wears Brahmi alankara, first in the hill temple\'s Matrika sequence.',
    palaceLabel: 'Shailaputri', palaceNote: 'Shaila vrata, Chamundeshwari puja on Chamundi Hill and the first palace rite.',
    ledgerAnchor: 'Shaila vrata; Chamundeshwari puja on Chamundi Hill; first Khas Durbar.',
    scene: 'mountains', vahanaKey: 'nandi', attrs: ['trident', 'lotus'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'Shailaputri begins the nine nights as steadiness itself: the trident is resolve, the lotus is what opens when resolve stays calm.',
    anchorTitle: 'The hill opens the ten nights',
    anchorText: 'Mysuru\'s 2026 calendar begins on the hill with Shaila vrata, Chamundeshwari puja and the first palace rite. In the Matrika-oriented temple order the day\'s alankara is Brahmi. The preview shows both names without treating them as translations.',
    theme: {
      wall: '#7a3525', skyTop: '#f3c477', skyMid: '#db8a4c', skyBot: '#a9492e',
      haloFill: '#1e5b48', haloCore: '#2b705a', haloAccent: '#e1ae4d',
      sari: '#b7372a', sari2: '#e7b24f', blouse: '#2f5e4b', floor: '#6f2921', skin: '#d99a6c'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Star of Mysore, 10 Oct 2026', url: 'https://starofmysore.com/dasara-is-here/' },
      { label: 'Navadurga overview', url: 'https://en.wikipedia.org/wiki/Navadurga' }
    ]
  },
  {
    n: 2, roman: 'II', slug: 'brahmacharini', name: 'Brahmacharini', shortName: 'Brahma',
    kannada: 'ಬ್ರಹ್ಮಚಾರಿಣಿ', meaning: 'The ascetic vow',
    tithi: 'Dwitiya', date: '12 Oct 2026', dateLong: '12 October 2026',
    colorName: 'White', colorHex: '#eadfc9',
    vahana: 'On foot, no mount', weapons: 'Rosary and water pot', arms: 2, posture: 'standing',
    hill: 'Maheshwari', hillNote: 'Maheshwari holds the second place in the hill\'s Matrika sequence in 2022 and 2025.',
    palaceLabel: 'Brahmacharini', palaceNote: 'Brahmacharini in the palace row; nightly Khas Durbar continues.',
    ledgerAnchor: 'Brahmacharini in the palace row; nightly Khas Durbar continues.',
    scene: 'path', vahanaKey: 'none', attrs: ['rosary', 'kamandalu'], stand: true, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'The goddess walks barefoot into the second night as a student, carrying a bead rosary and a water pot. Discipline is her ornament. The open path is her vahana.',
    anchorTitle: 'A vow inside the palace',
    anchorText: 'The palace and the standard published sequence give Brahmacharini today, with Khas Durbar continuing in the evening. The hill\'s Matrika order gives Maheshwari. Ascetic interior and royal exterior share one night.',
    theme: {
      wall: '#755238', skyTop: '#f6ead6', skyMid: '#e3d5bd', skyBot: '#cbbca2',
      haloFill: '#2f6564', haloCore: '#3f7b78', haloAccent: '#d9b05a',
      sari: '#e8ddc5', sari2: '#b48d4f', blouse: '#5a6a5f', floor: '#6e5642', skin: '#d6a07a'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Star of Mysore, 21 Sep 2025', url: 'https://starofmysore.com/rituals-at-chamundi-hill-temple-from-4-30-am/' },
      { label: 'City Hilights, 22 Sep 2025', url: 'https://www.cityhilights.com/news/chamundi-hill-all-set-to-host-dasara-inauguration-today' }
    ]
  },
  {
    n: 3, roman: 'III', slug: 'chandraghanta', name: 'Chandraghanta', shortName: 'Chandra',
    kannada: 'ಚಂದ್ರಘಂಟಾ', meaning: 'The bell-shaped moon',
    tithi: 'Tritiya', date: '13 Oct 2026', dateLong: '13 October 2026',
    colorName: 'Red', colorHex: '#b5372d',
    vahana: 'Tiger', weapons: 'Trident, bow, sword, shield, arrow, bell, mace, lotus, water pot, blessing', arms: 10, posture: 'seated',
    hill: 'Kaumari', hillNote: 'Kaumari in 2026; Koumari in 2022; Karunamayi in 2025. The sources differ by year.',
    palaceLabel: 'Chandraghanta', palaceNote: 'Chandraghanta in the palace row; nightly Khas Durbar.',
    ledgerAnchor: 'Chandraghanta in the palace row; nightly Khas Durbar.',
    scene: 'fort', vahanaKey: 'tiger', attrs: ['trident', 'bow', 'sword', 'shield', 'arrow', 'bell', 'mace', 'lotus', 'kamandalu', 'abhaya'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'A bell-shaped crescent rests on her brow. Ten arms hold a full arsenal, while one hand rises in blessing: courage is protection, not appetite.',
    anchorTitle: 'The bell and the sword',
    anchorText: 'Palace and standard lists agree on Chandraghanta. The 2026 hill report calls the Matrika alankara Kaumari; the 2025 notice used Karunamayi in the same position. The label is shown with that variation intact.',
    theme: {
      wall: '#6e3023', skyTop: '#eaa96d', skyMid: '#d27a49', skyBot: '#a13f30',
      haloFill: '#224f55', haloCore: '#2f656a', haloAccent: '#dba546',
      sari: '#a92e2a', sari2: '#efc15a', blouse: '#284b50', floor: '#63231c', skin: '#d5966a'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Star of Mysore, 10 Oct 2026', url: 'https://starofmysore.com/dasara-is-here/' },
      { label: 'Star of Mysore, 25 Sep 2022', url: 'https://starofmysore.com/dasara-alankara-at-hill-temple/' }
    ]
  },
  {
    n: 4, roman: 'IV', slug: 'kushmanda', name: 'Kushmanda', shortName: 'Kushmanda',
    kannada: 'ಕೂಷ್ಮಾಂಡ', meaning: 'The cosmic egg',
    tithi: 'Chaturthi', date: '14 Oct 2026', dateLong: '14 October 2026',
    colorName: 'Royal blue', colorHex: '#2d4f8f',
    vahana: 'Lion', weapons: 'Discus, bow, sword, honey jar, mace, arrow, rosary, lotus', arms: 8, posture: 'seated',
    hill: 'Vaishnavi', hillNote: 'Vaishnavi in the 2025 list; Vaishnavai in 2022.',
    palaceLabel: 'Kushmanda', palaceNote: 'Kushmanda in the palace row; nightly Khas Durbar.',
    ledgerAnchor: 'Kushmanda in the palace row; nightly Khas Durbar.',
    scene: 'cosmos', vahanaKey: 'lion', attrs: ['chakra', 'bow', 'sword', 'honey', 'mace', 'arrow', 'rosary', 'lotus'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'Kushmanda is the world in a golden egg, a quiet smile at the centre of creation. Eight arms carry weapons, a rosary and vessels, as if the cosmos could be held with care.',
    anchorTitle: 'Vaishnavi on the hill',
    anchorText: 'The hill temple\'s Matrika order places Vaishnavi here, while palace and standard lists continue with Kushmanda. The city\'s illumination rhymes with her cosmic light, though Deepalankara is a civic ritual rather than her legend.',
    theme: {
      wall: '#263758', skyTop: '#37609c', skyMid: '#274678', skyBot: '#16294d',
      haloFill: '#682b38', haloCore: '#813847', haloAccent: '#e0a44a',
      sari: '#2b5c8b', sari2: '#e2b14d', blouse: '#7b2c31', floor: '#233554', skin: '#d7a47d'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'City Hilights, 22 Sep 2025', url: 'https://www.cityhilights.com/news/chamundi-hill-all-set-to-host-dasara-inauguration-today' },
      { label: 'Navadurga overview', url: 'https://en.wikipedia.org/wiki/Navadurga' }
    ]
  },
  {
    n: 5, roman: 'V', slug: 'skandamata', name: 'Skandamata', shortName: 'Skanda',
    kannada: 'ಸ್ಕಂದಮಾತಾ', meaning: 'Mother of Skanda',
    tithi: 'Panchami', date: '15 Oct 2026', dateLong: '15 October 2026',
    colorName: 'Yellow', colorHex: '#d9a62d',
    vahana: 'Lion', weapons: 'Two lotuses, infant Skanda, blessing', arms: 4, posture: 'seated',
    hill: 'Varahi', hillNote: 'Varahi holds the fifth place in the hill\'s Matrika sequence.',
    palaceLabel: 'Skandamata', palaceNote: 'Skandamata in the palace row; nightly Khas Durbar.',
    ledgerAnchor: 'Skandamata in the palace row; nightly Khas Durbar.',
    scene: 'peacock', vahanaKey: 'lion', attrs: ['lotus', 'hold', 'lotus', 'hold'], stand: false, fierce: false, thirdEye: false, child: true, frieze: false,
    lede: 'Skandamata is motherhood as strength. Two lotuses rise in her outer hands, one palm blesses, and the six-headed child rests against her as if war could wait.',
    anchorTitle: 'Varahi beside Skandamata',
    anchorText: 'On this Panchami the standard and palace rows name Skandamata, while the hill\'s Matrika sequence gives Varahi. The temple\'s chief priest described the decorations as a Sapta Matrika programme held alongside the Navadurga invocation.',
    theme: {
      wall: '#7c4b21', skyTop: '#f2cd70', skyMid: '#dc9f46', skyBot: '#b56e29',
      haloFill: '#2b5b49', haloCore: '#39735b', haloAccent: '#e7b551',
      sari: '#d39a31', sari2: '#9e332e', blouse: '#9e332e', floor: '#6f3e1f', skin: '#d99b6d'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'City Hilights, 22 Sep 2025', url: 'https://www.cityhilights.com/news/chamundi-hill-all-set-to-host-dasara-inauguration-today' },
      { label: 'Navadurga overview', url: 'https://en.wikipedia.org/wiki/Navadurga' }
    ]
  },
  {
    n: 6, roman: 'VI', slug: 'katyayani', name: 'Katyayani', shortName: 'Katyayani',
    kannada: 'ಕಾತ್ಯಾಯನಿ', meaning: 'The warrior answered',
    tithi: 'Shashthi', date: '16 Oct 2026', dateLong: '16 October 2026',
    colorName: 'Green', colorHex: '#3e6e3d',
    vahana: 'Lion', weapons: 'Sword, trident, shield and lotus', arms: 4, posture: 'seated',
    hill: 'Indrani', hillNote: 'Indrani holds the sixth place in the hill\'s Matrika sequence.',
    palaceLabel: 'Katyayani', palaceNote: 'Katyayani plus Saraswati puja begins in Moola nakshatra.',
    ledgerAnchor: 'Katyayani plus Saraswati puja begins in Moola nakshatra.',
    scene: 'forest', vahanaKey: 'lion', attrs: ['sword', 'trident', 'shield', 'lotus'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'Katyayani is the warrior the moment calls for. Sword and shield stand on one side, a lotus and trident on the other: action held in balance.',
    anchorTitle: 'Saraswati puja begins',
    anchorText: 'The 2026 palace calendar adds Saraswati puja on Shashthi, starting in Moola nakshatra. The hill\'s Matrika alankara is Indrani. Books, instruments and weapons share the same night without becoming the same deity.',
    theme: {
      wall: '#2c4b2d', skyTop: '#8caa6b', skyMid: '#587c4d', skyBot: '#31563b',
      haloFill: '#6b2d25', haloCore: '#84382d', haloAccent: '#d8a747',
      sari: '#3f7548', sari2: '#e1b24d', blouse: '#b14536', floor: '#24412a', skin: '#d59a70'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Star of Mysore, 25 Sep 2022', url: 'https://starofmysore.com/dasara-alankara-at-hill-temple/' },
      { label: 'Navadurga overview', url: 'https://en.wikipedia.org/wiki/Navadurga' }
    ]
  },
  {
    n: 7, roman: 'VII', slug: 'kalaratri', name: 'Kalaratri', shortName: 'Kalaratri',
    kannada: 'ಕಾಳರಾತ್ರಿ', meaning: 'The dark night',
    tithi: 'Saptami', date: '17 Oct 2026', dateLong: '17 October 2026',
    colorName: 'Grey', colorHex: '#77736f',
    vahana: 'Donkey', weapons: 'Trident, vajra, scimitar and cup', arms: 4, posture: 'seated',
    hill: 'Saraswathi', hillNote: 'Saraswathi held seventh place in 2022, with Kalaratri added that evening. The 2026 notice promises special Kalaratri worship.',
    palaceLabel: 'Siddhidhatri + Kalaratri samhara', palaceNote: 'Palace row: Siddhidhatri, with Kalaratri and Mahishasura samhara.',
    ledgerAnchor: 'Palace row: Siddhidhatri; Kalaratri and Mahishasura samhara.',
    scene: 'night', vahanaKey: 'donkey', attrs: ['trident', 'vajra', 'scimitar', 'cup'], stand: false, fierce: true, thirdEye: true, child: false, frieze: false,
    lede: 'Kalaratri is the night that does not look away. Dark-skinned and three-eyed, with hair like smoke, she carries weapons in three hands and a blessing in the fourth.',
    anchorTitle: 'The night of Mahishasura samhara',
    anchorText: 'The 2026 palace table places Kalaratri and Mahishasura samhara on Saptami while also naming Siddhidhatri. The hill report promises special Kalaratri decoration; in 2022 Saraswathi held this place in the Matrika sequence, followed by an evening Kalaratri alankara.',
    theme: {
      wall: '#262736', skyTop: '#424669', skyMid: '#2b2e4a', skyBot: '#17192a',
      haloFill: '#604b28', haloCore: '#785e30', haloAccent: '#e3b654',
      sari: '#2c2e3e', sari2: '#c9953e', blouse: '#742b32', floor: '#1d1e2c', skin: '#776a72'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Star of Mysore, 10 Oct 2026', url: 'https://starofmysore.com/dasara-is-here/' },
      { label: 'Star of Mysore, 25 Sep 2022', url: 'https://starofmysore.com/dasara-alankara-at-hill-temple/' },
      { label: 'Navadurga overview', url: 'https://en.wikipedia.org/wiki/Navadurga' }
    ]
  },
  {
    n: 8, roman: 'VIII', slug: 'mahagauri', name: 'Mahagauri', shortName: 'Gauri',
    kannada: 'ಮಹಾಗೌರಿ', meaning: 'Great radiance',
    tithi: 'Ashtami', date: '18 Oct 2026', dateLong: '18 October 2026',
    colorName: 'Purple', colorHex: '#6b4a7d',
    vahana: 'White ox', weapons: 'Trident, damaru, lotus and blessing', arms: 4, posture: 'seated',
    hill: 'Durga', hillNote: 'Durga alankara occupies eighth place in the 2022 and 2025 hill lists.',
    palaceLabel: 'Ashtami · Durgashtami', palaceNote: 'Palace row: Ashtami, Durgashtami. Drik Panchang labels this civil date Saptami.',
    ledgerAnchor: 'Palace row: Ashtami, Durgashtami. Drik Panchang labels this civil date Saptami.',
    scene: 'moon', vahanaKey: 'ox', attrs: ['trident', 'lotus', 'damaru', 'abhaya'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'After the night, Mahagauri arrives like washed moonlight. Four hands carry a trident, a small drum, a pink lotus and a blessing. Even the white ox seems to walk quietly.',
    anchorTitle: 'Durgashtami and Durga alankara',
    anchorText: 'The palace calls this Ashtami and Durgashtami, while Drik Panchang\'s Mysore page labels the civil date Saptami. The hill\'s Matrika sequence gives Durga alankara. Keeping the labels side by side is more faithful than forcing one date.',
    theme: {
      wall: '#4d365d', skyTop: '#b8abc8', skyMid: '#8d7ca3', skyBot: '#5f4a72',
      haloFill: '#225852', haloCore: '#2f6d66', haloAccent: '#e3bd65',
      sari: '#eae1d2', sari2: '#8c6aa0', blouse: '#6e4b83', floor: '#3f2d50', skin: '#e1b594'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Drik Panchang, Mysore 2026', url: 'https://www.drikpanchang.com/dasara/mysore/mysore-dasara-calendar.html' },
      { label: 'Star of Mysore, 25 Sep 2022', url: 'https://starofmysore.com/dasara-alankara-at-hill-temple/' }
    ]
  },
  {
    n: 9, roman: 'IX', slug: 'siddhidatri', name: 'Siddhidatri', shortName: 'Siddhi',
    kannada: 'ಸಿದ್ಧಿದಾತ್ರಿ', meaning: 'Giver of attainments',
    tithi: 'Ashtami to Navami', date: '19-20 Oct 2026', dateLong: '19-20 October 2026',
    colorName: 'Peacock green', colorHex: '#1e6a64',
    vahana: 'Lotus seat', weapons: 'Discus, lotus, conch and mace', arms: 4, posture: 'seated',
    hill: 'Gajalakshmi & Ashwarohana', hillNote: 'Gajalakshmi and Ashwarohana occupied the final two positions in 2022 and 2025; 2026 does not publish a full grid.',
    palaceLabel: 'Durga puja (19) · Mahanavami (20)', palaceNote: '19 Oct Durga puja; 20 Oct Mahanavami, Ayudha puja, elephant and horse puja.',
    ledgerAnchor: '19 Oct Durga puja; 20 Oct Mahanavami, Ayudha puja, elephant and horse puja.',
    scene: 'lotus', vahanaKey: 'lotus', attrs: ['chakra', 'lotus', 'conch', 'mace'], stand: false, fierce: false, thirdEye: false, child: false, frieze: false,
    lede: 'Siddhidatri is completion. A discus, conch, lotus and mace rest easily in four hands while she sits on an open lotus, the last of the nine forms and the still point before the city moves.',
    anchorTitle: 'Instruments and animals are blessed',
    anchorText: 'The standard nine forms finish with Siddhidatri on 19 October. The palace observes Durga puja that day and Mahanavami on 20 October with Ayudha puja, elephant and horse puja. Prior hill sequences gave Gajalakshmi and Ashwarohana across these nights.',
    theme: {
      wall: '#164947', skyTop: '#1f7870', skyMid: '#155855', skyBot: '#0e3a3f',
      haloFill: '#772b2b', haloCore: '#8f3634', haloAccent: '#e0ad4f',
      sari: '#1e7b70', sari2: '#e4b44c', blouse: '#a93e32', floor: '#0f3738', skin: '#d7a077'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Udayavani, 11 Oct 2026', url: 'https://udayavani.com/karnataka/mysuru-dasara-begins-today-11-day-celebrations-to-follow-866837' },
      { label: 'Star of Mysore, 21 Sep 2025', url: 'https://starofmysore.com/rituals-at-chamundi-hill-temple-from-4-30-am/' },
      { label: 'Drik Panchang, Mysore 2026', url: 'https://www.drikpanchang.com/dasara/mysore/mysore-dasara-calendar.html' }
    ]
  },
  {
    n: 10, roman: 'X', slug: 'vijayadashami', name: 'Chamundeshwari', shortName: 'Vijaya',
    kannada: 'ಚಾಮುಂಡೇಶ್ವರಿ', meaning: 'The unconquered goddess',
    tithi: 'Dashami', date: '21 Oct 2026', dateLong: '21 October 2026',
    colorName: 'Vermilion and gold', colorHex: '#b33b2b',
    vahana: 'Lion; elephant in procession', weapons: 'Eight arms: trident, conch, sword, lotus, discus, bow, arrow, blessing', arms: 8, posture: 'seated',
    hill: 'Mahishamardhini', hillNote: 'Mahishamardhini closed the 2025 hill sequence; Ashwarohana closed the shorter 2022 list.',
    palaceLabel: 'Vijayadashami', palaceNote: 'Shami and Aparajita pujas; Nandi Dhwaja; Pushparchane; Jamboo Savari; torchlight.',
    ledgerAnchor: 'Shami and Aparajita pujas; Nandi Dhwaja; Pushparchane; Jamboo Savari; torchlight.',
    scene: 'procession', vahanaKey: 'lion', attrs: ['trident', 'conch', 'sword', 'lotus', 'chakra', 'bow', 'arrow', 'abhaya'], stand: false, fierce: false, thirdEye: true, child: false, frieze: true,
    lede: 'Vijayadashami is the victory that leaves the house. Chamundeshwari, Mysuru\'s own eight-armed goddess, rides in the golden howdah on the lead elephant. This is not a tenth Navadurga. It is the day the goddess goes public.',
    anchorTitle: 'From palace gate to Bannimantap',
    anchorText: 'Shami and Aparajita pujas precede Nandi Dhwaja and Pushparchane. The Jamboo Savari carries the goddess roughly five kilometres to Bannimantap, where torchlight and illumination close the night. The hill\'s final alankara in 2025 was Mahishamardhini.',
    theme: {
      wall: '#702c22', skyTop: '#2a2c55', skyMid: '#8d3d3d', skyBot: '#d88942',
      haloFill: '#194c47', haloCore: '#26645c', haloAccent: '#e9b64d',
      sari: '#b53728', sari2: '#edbf54', blouse: '#1e4d58', floor: '#5d221d', skin: '#d99b6f'
    },
    sources: [
      { label: 'Official palace calendar', url: 'https://mysoredasara.gov.in/navaratri' },
      { label: 'Official Jamboo Savari page', url: 'https://mysoredasara.gov.in/procession' },
      { label: 'Golden howdah, Palace Board', url: 'https://mysorepalace.karnataka.gov.in/golden_howdah.html' },
      { label: 'Star of Mysore, 21 Sep 2025', url: 'https://starofmysore.com/rituals-at-chamundi-hill-temple-from-4-30-am/' }
    ]
  }
];
