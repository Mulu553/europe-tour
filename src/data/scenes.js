const U = (id) => `https://images.unsplash.com/photo-${id}?w=1920&q=85&auto=format&fit=crop&crop=entropy`;

export const cities = [
  {
    id: 'paris',
    name: 'Paris',
    cn: '巴黎',
    subtitle: 'City of Light',
    tagline: 'Where every street tells a story of romance, art, and timeless elegance.',
    caption: 'FRANCE',
    slides: [
      {
        image: U('1502602898657-3e91760cbb34'),
        caption: 'The Iron Lady at golden hour — a silhouette etched against the Parisian sky.',
        hotspots: [
          { id: 'eiffel', x: 50, y: 28, label: 'Tour Eiffel' },
        ],
      },
      {
        image: U('1550340499-a6c60fc8287c'),
        caption: 'Winding cobblestone lanes of Montmartre, where artists still chase the light.',
        hotspots: [
          { id: 'sacrecouer', x: 62, y: 32, label: 'Sacré-Cœur' },
        ],
      },
      {
        image: U('1431274172761-fca41d930114'),
        caption: 'The Seine at dusk — bridges aglow, the city sliding into its most magical hour.',
        hotspots: [
          { id: 'notredame', x: 55, y: 42, label: 'Notre-Dame' },
        ],
      },
    ],
    landmarks: {
      eiffel: {
        name: 'Tour Eiffel',
        cn: '埃菲尔铁塔',
        year: '1889',
        closeUp: U('1543349687-7305f0c4f72b'),
        description: 'Gustave Eiffel\'s wrought-iron masterpiece rises 330 metres above the Champ de Mars, drawing seven million visitors each year to its three observation decks and glittering nightly light show.',
        fact: 'Originally intended as a temporary structure for the 1889 World\'s Fair.',
      },
      sacrecouer: {
        name: 'Sacré-Cœur',
        cn: '圣心大教堂',
        year: '1914',
        closeUp: U('1519998832649-b33c5a2d80c0'),
        description: 'Perched atop Montmartre\'s highest point, this Romano-Byzantine basilica offers the most sweeping panorama of Paris, its white travertine stone gleaming above the city\'s rooftops.',
        fact: 'The stone self-cleans in rain, keeping the basilica perpetually white.',
      },
      notredame: {
        name: 'Notre-Dame',
        cn: '巴黎圣母院',
        year: '1345',
        closeUp: U('1549149597080-f9e6e4d2b7e0'),
        description: 'A Gothic cathedral on the Île de la Cité, Notre-Dame has witnessed over 850 years of French history — from coronations to revolutions — its flying buttresses and rose windows defining the Parisian skyline.',
        fact: 'Its construction spanned nearly two centuries, beginning in 1163.',
      },
    },
  },
  {
    id: 'rome',
    name: 'Rome',
    cn: '罗马',
    subtitle: 'The Eternal City',
    tagline: 'Two thousand years of empire, faith, and la dolce vita, layered in stone.',
    caption: 'ITALY',
    slides: [
      {
        image: U('1552832230-0196e38ff1b1'),
        caption: 'The Colosseum at twilight — two millennia of history standing against the Roman sky.',
        hotspots: [
          { id: 'colosseum', x: 45, y: 35, label: 'Colosseum' },
        ],
      },
      {
        image: U('1525874684015-58379d4211e5'),
        caption: 'St. Peter\'s Square embraces the faithful beneath Michelangelo\'s magnificent dome.',
        hotspots: [
          { id: 'stpeters', x: 38, y: 30, label: 'St. Peter\'s' },
        ],
      },
      {
        image: U('1529154033446-8cec89f82986'),
        caption: 'The Trevi Fountain\'s cascading waters — toss a coin and promise your return.',
        hotspots: [
          { id: 'trevi', x: 42, y: 38, label: 'Fontana di Trevi' },
        ],
      },
    ],
    landmarks: {
      colosseum: {
        name: 'Colosseum',
        cn: '罗马斗兽场',
        year: '80 AD',
        closeUp: U('1558618665-29b20dad8bdf'),
        description: 'The largest ancient amphitheatre ever built, the Colosseum once held 50,000 spectators for gladiatorial contests and public spectacles. Its arched façade remains the enduring symbol of Imperial Rome.',
        fact: 'It could be filled with water to stage mock naval battles.',
      },
      stpeters: {
        name: 'St. Peter\'s Basilica',
        cn: '圣彼得大教堂',
        year: '1626',
        closeUp: U('1595840109499-3e17f26f6100'),
        description: 'The heart of the Catholic Church, this Renaissance basilica designed by Michelangelo, Bramante, and Bernini houses masterpieces including the Pietà and the breathtaking dome that crowns the Vatican skyline.',
        fact: 'The dome is the tallest in the world at 136.6 metres.',
      },
      trevi: {
        name: 'Fontana di Trevi',
        cn: '特雷维喷泉',
        year: '1762',
        closeUp: U('1551524169-9e3f94fcf1a0'),
        description: 'Rome\'s largest Baroque fountain depicts Oceanus commanding his sea-chariot, carved from travertine against the Palazzo Poli. An estimated €3,000 in coins is tossed into its waters each day.',
        fact: 'The coins are collected nightly and donated to charity.',
      },
    },
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    cn: '巴塞罗那',
    subtitle: 'Gaudí\'s Dream',
    tagline: 'A Mediterranean masterpiece where architecture defies gravity and imagination.',
    caption: 'SPAIN',
    slides: [
      {
        image: U('1583422409516-2895a77efded'),
        caption: 'Sagrada Família\'s soaring spires — Gaudí\'s unfinished symphony to light and faith.',
        hotspots: [
          { id: 'sagrada', x: 42, y: 30, label: 'Sagrada Família' },
        ],
      },
      {
        image: U('1539037116265-af7c9d995e62'),
        caption: 'Park Güell\'s mosaic wonderland, where architecture melts into nature.',
        hotspots: [
          { id: 'parkguell', x: 55, y: 42, label: 'Park Güell' },
        ],
      },
      {
        image: U('1562886490-4fea06bd17f8'),
        caption: 'Las Ramblas pulses with life — flower stalls, street performers, and Mediterranean light.',
        hotspots: [
          { id: 'boqueria', x: 48, y: 55, label: 'La Boqueria' },
        ],
      },
    ],
    landmarks: {
      sagrada: {
        name: 'Sagrada Família',
        cn: '圣家堂',
        year: '1882–',
        closeUp: U('1548782962-7b2f1f0b3e4e'),
        description: 'Antoni Gaudí\'s magnum opus has been under construction for over 140 years. Its eighteen spires, organic columns branching like trees, and stained-glass medleys of colour make it the most extraordinary church ever conceived.',
        fact: 'Scheduled for completion in 2026, a century after Gaudí\'s death.',
      },
      parkguell: {
        name: 'Park Güell',
        cn: '桂尔公园',
        year: '1914',
        closeUp: U('1583779453094-5a5e77c3bed6'),
        description: 'A whimsical public park where Gaudí transformed a failed housing development into a wonderland of mosaic-covered terraces, serpentine benches, and fairy-tale gatehouses overlooking Barcelona.',
        fact: 'The park was originally meant to be a gated community for the wealthy.',
      },
      boqueria: {
        name: 'La Boqueria',
        cn: '波盖利亚市场',
        year: '1840',
        closeUp: U('1558642084-f6f0e4e88e47'),
        description: 'Barcelona\'s most famous market is a riot of colour and flavour — stalls overflow with fresh seafood, cured jamón, exotic fruits, and Catalan specialities beneath a wrought-iron and glass canopy.',
        fact: 'The market stands on the site of a former 13th-century convent.',
      },
    },
  },
  {
    id: 'london',
    name: 'London',
    cn: '伦敦',
    subtitle: 'Crown & Commerce',
    tagline: 'A city of centuries — where royal pageantry meets relentless reinvention.',
    caption: 'ENGLAND',
    slides: [
      {
        image: U('1513635269975-95263f46a04a'),
        caption: 'Tower Bridge rises above the Thames — a Victorian marvel still lifting for river traffic.',
        hotspots: [
          { id: 'towerbridge', x: 42, y: 35, label: 'Tower Bridge' },
        ],
      },
      {
        image: U('1526129319364-276ed6869d30'),
        caption: 'Big Ben and the Houses of Parliament stand guard over the Thames at golden hour.',
        hotspots: [
          { id: 'bigben', x: 68, y: 28, label: 'Big Ben' },
        ],
      },
      {
        image: U('1486299267070-83823f5448dd'),
        caption: 'The London Eye turns slowly, offering a modern perspective on an ancient skyline.',
        hotspots: [
          { id: 'londoneye', x: 35, y: 40, label: 'London Eye' },
        ],
      },
    ],
    landmarks: {
      towerbridge: {
        name: 'Tower Bridge',
        cn: '伦敦塔桥',
        year: '1894',
        closeUp: U('1513027239784-b7afbdfe9a1e'),
        description: 'A combined bascule and suspension bridge, Tower Bridge is London\'s most recognisable crossing. Its twin Gothic towers, steel-blue suspension chains, and glass-floor walkway offer an engineering spectacle on the Thames.',
        fact: 'The bridge lifts around 800 times a year for passing vessels.',
      },
      bigben: {
        name: 'Big Ben',
        cn: '大本钟',
        year: '1859',
        closeUp: U('1528554873325-5c8b3a54686d'),
        description: 'The Great Bell of the Elizabeth Tower has marked the hour for over 160 years. Its 13.7-tonne chime is broadcast worldwide by the BBC, a sonic emblem of London and British democracy.',
        fact: '"Big Ben" actually refers to the bell, not the clock or tower.',
      },
      londoneye: {
        name: 'London Eye',
        cn: '伦敦眼',
        year: '2000',
        closeUp: U('1533922854867-9e106b4dd0cd'),
        description: 'Europe\'s tallest cantilevered observation wheel rises 135 metres above the South Bank. Its 32 glass capsules complete a full rotation in 30 minutes, revealing a panorama stretching 40 kilometres on a clear day.',
        fact: 'It was originally built as a temporary structure for the millennium.',
      },
    },
  },
];

export const coverBackground = U('1467269204594-4a0b7dd81456');
