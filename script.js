const WORLDS = [
  {
    id: 'sun',
    ja: '太陽',
    tint: '#ffb45e',
    name: 'Sun',
    tilt: 7.25,
    km: 1391400,
    mr: 695700,
    mass: 333000,
    g: 274,
    soft: 0,
    head: 'Almost all of the solar system is this one star',
    text: 'A star, and the only one in our solar system. It holds about 99.8 percent of all the mass here, and its light takes just over eight minutes to reach you.',
    facts: [
      ['Diameter', '1.39 million km'],
      ['Surface', 'about 5,500 °C'],
      ['Core', 'about 15 million °C'],
      ['Turns once in', '25 days at its equator'],
      ['Age', 'about 4.6 billion years'],
      ['Planets', '8'],
    ],
    layers: [
      [
        'Convective zone',
        1,
        '#f59a35',
        'Hot gas rises, cools at the surface and sinks again, like water in a boiling pan.',
      ],
      [
        'Radiative zone',
        0.7,
        '#ffc65c',
        'So dense that light is absorbed and re-emitted over and over on its way out.',
      ],
      [
        'Core',
        0.25,
        '#fff3cf',
        "The only place fusion happens. About a quarter of the Sun's radius, and half its mass.",
      ],
    ],
    feats: [
      [
        'Sunspots',
        18,
        22,
        'Patches where strong magnetic fields hold back rising heat. They are about 2,000 °C cooler than their surroundings, so they look dark. Many are wider than Earth.',
      ],
      [
        'Granules',
        -4,
        -18,
        'The grainy texture is made of convection cells. Each is roughly 1,000 km across and lasts under 20 minutes.',
      ],
    ],
    trips: [
      ['1995', 'SOHO', 'Has watched the Sun from space ever since launch.'],
      [
        '2018',
        'Parker Solar Probe',
        'Passed 6.1 million km from the surface in December 2024, the closest any spacecraft has come.',
      ],
      [
        '2020',
        'Solar Orbiter',
        "Took the first images of the Sun's south pole from outside the plane of the planets.",
      ],
    ],
  },

  {
    id: 'mercury',
    ja: '水星',
    tint: '#c9b7a4',
    name: 'Mercury',
    tilt: 0.03,
    km: 4879,
    mr: 2439.7,
    mass: 0.0553,
    g: 3.7,
    au: 0.387,
    year: 88,
    el: [
      0.38709927, 0.20563593, 7.00497902, 252.2503235, 149472.67411175, 77.45779628, 0.16047689, 48.33076593,
      -0.12534081,
    ],
    head: 'One day here lasts two of its years',
    text: 'The smallest planet, and the closest to the Sun. One day here, from sunrise to sunrise, lasts 176 Earth days. Noon is hot enough to melt lead, and midnight falls to -180 °C.',
    facts: [
      ['Diameter', '4,879 km'],
      ['Sunrise to sunrise', '176 Earth days'],
      ['Year', '88 Earth days'],
      ['Temperature', '-180 to 430 °C'],
      ['Moons', '0'],
      ['Sunlight takes', '3.2 minutes'],
    ],
    layers: [
      ['Crust', 1, '#9a8c80', 'Old, cratered rock a few tens of kilometres thick.'],
      ['Mantle', 0.97, '#a5562f', 'A thin rocky shell, only about 400 km deep.'],
      [
        'Liquid outer core',
        0.83,
        '#f0913a',
        'Molten iron. The core as a whole reaches 83 percent of the way to the surface.',
      ],
      ['Solid inner core', 0.41, '#ffd98a', 'Solid iron, thought to be about 1,000 km in radius.'],
    ],
    feats: [
      [
        'Caloris Basin',
        30.5,
        170,
        'An impact scar about 1,550 km wide. The shock was strong enough to scramble the ground on the opposite side of the planet.',
      ],
      [
        'Polar craters',
        85,
        60,
        'Some crater floors near the poles never see sunlight. Radar and MESSENGER found water ice in them, on the planet nearest the Sun.',
      ],
    ],
    trips: [
      ['1974', 'Mariner 10', 'First spacecraft to visit, with three flybys.'],
      ['2011', 'MESSENGER', 'First to orbit. Mapped the whole planet over four years.'],
      ['2026', 'BepiColombo', 'Entered orbit on 21 November 2026. Science is due to begin in 2027.'],
    ],
  },

  {
    id: 'venus',
    ja: '金星',
    tint: '#f0cf8e',
    name: 'Venus',
    tilt: 177.4,
    km: 12104,
    mr: 6051.8,
    mass: 0.815,
    g: 8.87,
    au: 0.723,
    year: 224.7,
    atm: '#f4d9a0',
    atmS: 0.55,
    soft: 0.22,
    el: [
      0.72333566, 0.00677672, 3.39467605, 181.9790995, 58517.81538729, 131.60246718, 0.00268329, 76.67984255,
      -0.27769418,
    ],
    head: 'The hottest planet is not the nearest one',
    text: "Almost the same size as Earth, but nothing like home. Thick air traps the Sun's heat and keeps the ground near 464 °C, day and night. It also spins backwards, so the Sun rises in the west.",
    facts: [
      ['Diameter', '12,104 km'],
      ['Sunrise to sunrise', '117 Earth days'],
      ['Year', '225 Earth days'],
      ['Temperature', 'about 464 °C'],
      ['Air pressure', "92 times Earth's"],
      ['Sunlight takes', '6 minutes'],
    ],
    layers: [
      ['Crust', 1, '#c98a4a', 'Mostly volcanic basalt.'],
      ['Mantle', 0.98, '#a8502a', 'Hot rock that feeds volcanoes. Some appear to be active today.'],
      ['Core', 0.53, '#ffc15e', 'Iron. How much of it is liquid is still an open question.'],
    ],
    feats: [
      [
        'Cloud tops',
        10,
        20,
        'Clouds of sulfuric acid circle the planet in about four days, far faster than the ground below turns.',
      ],
      [
        'Maxwell Montes',
        65,
        3,
        'The highest mountains on Venus, about 11 km tall. Only radar can see them through the clouds.',
        'radar',
      ],
      [
        'Aphrodite Terra',
        -8,
        105,
        'A highland region roughly the size of Africa, stretched along the equator.',
        'radar',
      ],
    ],
    trips: [
      ['1970', 'Venera 7', 'First craft to send data from the surface of another planet.'],
      ['1990', 'Magellan', 'Mapped 98 percent of the surface by radar.'],
      ['2015', 'Akatsuki', 'Studied the fast, high winds from orbit.'],
    ],
  },

  {
    id: 'earth',
    ja: '地球',
    tint: '#9fd0ff',
    name: 'Earth',
    tilt: 23.4,
    km: 12756,
    mr: 6371,
    mass: 1,
    g: 9.81,
    au: 1,
    year: 365.26,
    atm: '#7db8ff',
    atmS: 0.95,
    soft: 0.12,
    el: [1.00000261, 0.01671123, 0, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
    head: 'The lean of this axis gives you summer and winter',
    text: 'Our home, and the only place known to have life. Its axis leans by 23.4 degrees, and that lean gives us summer and winter. Water covers about 71 percent of the surface.',
    facts: [
      ['Diameter', '12,756 km'],
      ['Sunrise to sunrise', '24 hours'],
      ['Year', '365.26 days'],
      ['Average temperature', 'about 15 °C'],
      ['Moons', '1'],
      ['Sunlight takes', '8.3 minutes'],
    ],
    layers: [
      ['Crust', 1, '#6f7f5a', 'From about 5 km thick under oceans to 70 km under mountains.'],
      ['Upper mantle', 0.985, '#8f4326', 'Solid rock that creeps slowly enough to carry continents along.'],
      ['Lower mantle', 0.895, '#b95a28', 'Denser rock, squeezed by the weight above.'],
      ['Outer core', 0.546, '#f3982f', "Liquid iron. Its motion makes Earth's magnetic field."],
      ['Inner core', 0.191, '#fff0b8', 'Solid iron, about as hot as the surface of the Sun.'],
    ],
    feats: [
      [
        'Himalaya',
        29,
        85,
        'The highest range on Earth, pushed up as India drives into Asia. Everest still rises by a few millimetres each year.',
      ],
      [
        'Amazon basin',
        -4,
        -62,
        'The largest rainforest. Its trees return so much water to the air that they help make their own rain.',
      ],
      [
        'Sahara',
        23,
        10,
        'The largest hot desert. Between about 11,000 and 5,000 years ago it was green, with lakes and grassland.',
      ],
      [
        'Pacific Ocean',
        5,
        -160,
        'Covers about a third of the planet. From this side, Earth is nearly all water.',
      ],
    ],
    trips: [
      ['1968', 'Apollo 8', 'The crew photographed Earth rising over the Moon.'],
      ['1972', 'Landsat', "The longest continuous record of Earth's land from space."],
      ['2000', 'Space Station', 'People have lived in orbit without a break since November 2000.'],
    ],
  },

  {
    id: 'moon',
    ja: '月',
    tint: '#d5d6da',
    name: 'Moon',
    tilt: 6.7,
    km: 3475,
    mr: 1737.4,
    mass: 0.0123,
    g: 1.62,
    au: 1,
    year: 27.3,
    head: 'You only ever see one side of it from the ground',
    text: 'Our nearest neighbour, about 384,400 km away. It turns once for every trip around Earth, so we always see the same side. Twelve people have walked on it.',
    facts: [
      ['Diameter', '3,475 km'],
      ['Sunrise to sunrise', '29.5 Earth days'],
      ['Trip around Earth', '27.3 days'],
      ['Temperature', '-173 to 127 °C'],
      ['Distance from Earth', '384,400 km'],
      ['Light to Earth takes', '1.3 seconds'],
    ],
    layers: [
      ['Crust', 1, '#a5a09a', 'About 40 km thick on average, and thicker on the far side.'],
      ['Mantle', 0.972, '#7c5a45', 'Solid rock. Deep moonquakes start in its lower part.'],
      ['Fluid outer core', 0.19, '#f0913a', 'Molten iron, about 330 km in radius.'],
      ['Solid inner core', 0.14, '#ffe0a0', 'Iron, about 240 km in radius.'],
    ],
    feats: [
      [
        'Sea of Tranquility',
        8.5,
        31,
        'A plain of dark lava, not water. Apollo 11 landed near its south-west edge on 20 July 1969.',
      ],
      [
        'Tycho',
        -43.3,
        -11.2,
        'A crater 85 km wide and about 108 million years old. Its bright rays reach across the near side.',
      ],
      ['Copernicus', 9.6, -20, 'A 93 km crater with terraced walls. Binoculars will show it.'],
      [
        'Sea of Rains',
        33,
        -16,
        'Mare Imbrium, a basin over 1,100 km across, blasted out about 3.9 billion years ago and later filled with lava.',
      ],
    ],
    trips: [
      ['1969', 'Apollo 11', 'First people on the surface. Twelve walked there by 1972.'],
      ['2024', "Chang'e 6", 'Brought back the first samples from the far side.'],
      [
        '2026',
        'Artemis II',
        'Four people flew around the Moon in April, the first crew to go there since 1972.',
      ],
    ],
  },

  {
    id: 'mars',
    ja: '火星',
    tint: '#f0936a',
    name: 'Mars',
    tilt: 25.2,
    km: 6792,
    mr: 3389.5,
    mass: 0.107,
    g: 3.71,
    au: 1.524,
    year: 687,
    atm: '#e8a27c',
    atmS: 0.42,
    soft: 0.06,
    el: [
      1.52371034, 0.0933941, 1.84969142, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891,
      -0.29257343,
    ],
    head: 'Rivers once ran across this cold desert',
    text: 'A cold desert, coloured red by rust in its dust. Rivers and lakes covered parts of it more than three billion years ago. Today its water is ice, locked at the poles and under the ground.',
    facts: [
      ['Diameter', '6,792 km'],
      ['Sunrise to sunrise', '24 h 40 min'],
      ['Year', '687 Earth days'],
      ['Temperature', '-153 to 20 °C'],
      ['Moons', '2'],
      ['Sunlight takes', '12.7 minutes'],
    ],
    layers: [
      ['Crust', 1, '#b5633a', 'Roughly 50 km thick, measured by listening to marsquakes.'],
      ['Mantle', 0.983, '#8a3f24', "Rock, less stirred than Earth's."],
      ['Liquid core', 0.53, '#f0913a', 'Molten iron with lighter elements mixed in.'],
      [
        'Inner core',
        0.18,
        '#ffe0a0',
        'A solid centre about 600 km in radius was reported in 2025 from quake data.',
      ],
    ],
    feats: [
      [
        'Olympus Mons',
        18.6,
        -133.8,
        'The tallest volcano known, about 22 km high and 600 km wide. Its slopes are so gentle that you could not see the edge from the top.',
      ],
      [
        'Valles Marineris',
        -8,
        -68,
        'A canyon system over 4,000 km long and up to 7 km deep. It would stretch across the United States.',
      ],
      [
        'Jezero Crater',
        18.4,
        77.5,
        'An ancient lake with a river delta. Perseverance landed here in 2021 to look for signs of past life.',
      ],
      [
        'North polar cap',
        86,
        0,
        'Water ice up to 3 km thick, with a frost of frozen carbon dioxide added each winter.',
      ],
    ],
    trips: [
      ['1976', 'Viking 1', 'First long-lasting lander on Mars.'],
      ['2012', 'Curiosity', 'Found that Gale Crater once held a lake suitable for microbes.'],
      [
        '2021',
        'Perseverance',
        'Collects rock cores. Its helicopter Ingenuity made the first powered flight on another planet.',
      ],
    ],
  },

  {
    id: 'jupiter',
    ja: '木星',
    tint: '#eebc8c',
    name: 'Jupiter',
    tilt: 3.1,
    obl: 0.935,
    km: 142984,
    mr: 69911,
    mass: 317.8,
    g: 23.1,
    au: 5.203,
    year: 4331,
    atm: '#f0cfa6',
    atmS: 0.35,
    soft: 0.05,
    el: [
      5.202887, 0.04838624, 1.30439695, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909,
      0.20469106,
    ],
    head: 'Heavier than every other planet put together, twice over',
    text: 'The largest planet, about 2.5 times heavier than all the others put together. It has no ground to stand on, only gas that gets thicker as you sink. Its Great Red Spot is a storm wider than Earth.',
    facts: [
      ['Diameter', '142,984 km'],
      ['Day', '9 h 56 min'],
      ['Year', '11.9 Earth years'],
      ['Cloud-top temperature', 'about -110 °C'],
      ['Known moons', '115'],
      ['Sunlight takes', '43 minutes'],
    ],
    layers: [
      ['Molecular hydrogen', 1, '#d9b48c', 'Clouds on top, then gas that slowly thickens into liquid.'],
      [
        'Metallic hydrogen',
        0.83,
        '#7f86a8',
        'Squeezed so hard that hydrogen conducts electricity. This powers a huge magnetic field.',
      ],
      [
        'Diluted core',
        0.45,
        '#d9793b',
        'Juno showed that the core is spread out: rock and ice mixed with hydrogen, with no sharp edge.',
      ],
    ],
    feats: [
      [
        'Great Red Spot',
        -22,
        -60,
        'A storm wider than Earth, watched continuously since 1831. It has been shrinking for over a century.',
      ],
      [
        'White ovals',
        -33.5,
        20,
        'A chain of smaller storms known as the String of Pearls. They spin the opposite way to storms on Earth at the same latitude.',
      ],
      [
        'North equatorial belt',
        12,
        40,
        'Dark belts are where gas sinks. Bright zones are where it rises and forms ammonia clouds.',
      ],
    ],
    trips: [
      ['1979', 'Voyager 1 and 2', 'Found active volcanoes on Io and thin rings around Jupiter.'],
      ['1995', 'Galileo', 'First to orbit. Dropped a probe into the clouds.'],
      ['2016', 'Juno', 'Flies over the poles, where it found clusters of cyclones.'],
      ['2030', 'Europa Clipper', 'Launched in 2024, due to arrive in 2030 to study an ocean moon.'],
    ],
    moons: [
      ['Io', 1.03, 2.0, '#e6cf74', 1.77],
      ['Europa', 0.88, 2.6, '#d8cdbd', 3.55],
      ['Ganymede', 1.48, 3.3, '#a59a8e', 7.15],
      ['Callisto', 1.36, 4.2, '#80756b', 16.7],
    ],
  },

  {
    id: 'saturn',
    ja: '土星',
    tint: '#ecd29a',
    name: 'Saturn',
    tilt: 26.7,
    obl: 0.902,
    ringed: 1,
    km: 120536,
    mr: 58232,
    mass: 95.2,
    g: 9,
    au: 9.573,
    year: 10747,
    atm: '#f1dca8',
    atmS: 0.35,
    soft: 0.05,
    el: [
      9.53667594, 0.05386179, 2.48599187, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448,
      -0.28867794,
    ],
    head: 'Rings wider than two Earths are thinner than a tower block',
    text: 'Famous for its rings, made of countless pieces of ice. Some are as small as sand and some are as big as a house. The main rings are huge across, yet mostly only about ten metres thick.',
    facts: [
      ['Diameter', '120,536 km'],
      ['Day', '10 h 33 min'],
      ['Year', '29.4 Earth years'],
      ['Cloud-top temperature', 'about -140 °C'],
      ['Known moons', '293'],
      ['Sunlight takes', '80 minutes'],
    ],
    layers: [
      ['Molecular hydrogen', 1, '#dcc08a', 'Hydrogen and helium, gas at the top and liquid below.'],
      [
        'Metallic hydrogen and fuzzy core',
        0.6,
        '#8b8aa6',
        'Ripples in the rings suggest a blurred core of rock, ice and metallic hydrogen out to about 60 percent of the radius.',
      ],
      ['Dense centre', 0.2, '#d9793b', 'Rock and ice are most concentrated here.'],
    ],
    feats: [
      [
        'The hexagon',
        78,
        0,
        'A six-sided jet stream around the north pole. Each side is longer than Earth is wide.',
      ],
      [
        'Cassini Division',
        2,
        0,
        'The dark gap in the rings, 4,800 km wide. The pull of the moon Mimas keeps it nearly clear.',
        'ring',
      ],
    ],
    trips: [
      ['1980', 'Voyager 1', 'Revealed thousands of narrow ringlets.'],
      ['2004', 'Cassini', 'Orbited for 13 years and flew through the water plumes of Enceladus.'],
      ['2005', 'Huygens', 'Landed on Titan, the most distant landing ever made.'],
    ],
    moons: [
      ['Enceladus', 0.22, 2.75, '#eef2f5', 1.37],
      ['Titan', 1.48, 3.7, '#d99a45', 15.9],
    ],
  },

  {
    id: 'uranus',
    ja: '天王星',
    tint: '#a9e6ea',
    name: 'Uranus',
    tilt: 97.8,
    obl: 0.977,
    ringed: 2,
    km: 51118,
    mr: 25362,
    mass: 14.5,
    g: 8.7,
    au: 19.19,
    year: 30589,
    atm: '#a9e2e8',
    atmS: 0.5,
    soft: 0.08,
    el: [
      19.18916464, 0.04725744, 0.77263783, 313.23810451, 428.48202785, 170.9542763, 0.40805281, 74.01692503,
      0.04240589,
    ],
    head: 'This planet rolls around the Sun on its side',
    text: 'The planet that lies on its side, perhaps knocked over by a collision long ago. Each pole gets about 42 years of sunlight, then 42 years of darkness. Methane in its air gives it a pale blue-green colour.',
    facts: [
      ['Diameter', '51,118 km'],
      ['Day', '17 h 14 min'],
      ['Year', '84 Earth years'],
      ['Cloud-top temperature', 'about -195 °C'],
      ['Known moons', '29'],
      ['Sunlight takes', '2 h 40 min'],
    ],
    layers: [
      ['Hydrogen and helium', 1, '#9fd3d8', 'The atmosphere, with methane clouds.'],
      [
        'Icy mantle',
        0.8,
        '#4a86a8',
        'A hot, dense fluid of water, ammonia and methane. Scientists still call it ice.',
      ],
      ['Rocky core', 0.2, '#c9743a', 'Smaller than Earth.'],
    ],
    feats: [['Polar cap', 75, 0, 'A bright haze that builds up over the pole as summer approaches.']],
    trips: [
      ['1986', 'Voyager 2', 'The only spacecraft to visit. It found 10 new moons in one flyby.'],
      ['2023', 'Webb telescope', 'Photographed the rings and the bright polar cap in infrared.'],
    ],
    moons: [
      ['Titania', 0.45, 3.0, '#b5aca4', 8.7],
      ['Miranda', 0.14, 2.4, '#c5c5c8', 1.41],
    ],
  },

  {
    id: 'neptune',
    ja: '海王星',
    tint: '#93bdf5',
    name: 'Neptune',
    tilt: 28.3,
    obl: 0.983,
    km: 49528,
    mr: 24622,
    mass: 17.1,
    g: 11,
    au: 30.07,
    year: 59800,
    atm: '#86b6f2',
    atmS: 0.6,
    soft: 0.08,
    el: [
      30.06992276, 0.00859048, 1.77004347, -55.12002969, 218.45945325, 44.96476227, -0.32241464, 131.78422574,
      -0.00508664,
    ],
    head: 'Found with a pencil before anyone saw it',
    text: 'The farthest planet from the Sun, and the windiest. Storms here blow faster than 2,000 km/h. Astronomers worked out where it had to be before anyone recognised it, and found it in 1846.',
    facts: [
      ['Diameter', '49,528 km'],
      ['Day', '16 h 7 min'],
      ['Year', '164 Earth years'],
      ['Cloud-top temperature', 'about -200 °C'],
      ['Known moons', '16'],
      ['Sunlight takes', '4 h 10 min'],
    ],
    layers: [
      ['Hydrogen and helium', 1, '#7fb0e0', 'The atmosphere, with thin white clouds of methane ice.'],
      [
        'Icy mantle',
        0.82,
        '#3f6fa8',
        'Hot, squeezed water, ammonia and methane. Diamonds may form and sink here.',
      ],
      ['Rocky core', 0.25, '#c9743a', 'About as massive as Earth.'],
    ],
    feats: [
      [
        'Dark spot',
        -20,
        20,
        'Voyager 2 saw a storm the size of Earth in 1989. By 1994 it had vanished. Dark spots here come and go within years.',
      ],
      [
        'Its real colour',
        30,
        -30,
        'Famous photos made Neptune look deep blue because their contrast was raised. A 2024 study showed that it is pale, only slightly bluer than Uranus.',
      ],
    ],
    trips: [['1989', 'Voyager 2', 'The only visit so far. It found geysers on the moon Triton.']],
    moons: [['Triton', 0.78, 2.9, '#d9c9c4', -5.88]],
  },

  {
    id: 'pluto',
    ja: '冥王星',
    tint: '#e2c4a4',
    name: 'Pluto',
    tilt: 119.5,
    km: 2376,
    mr: 1188.3,
    mass: 0.0022,
    g: 0.62,
    au: 39.48,
    year: 90560,
    atm: '#8fb4e8',
    atmS: 0.35,
    soft: 0.02,
    el: [
      39.48211675, 0.2488273, 17.14001206, 238.92903833, 145.20780515, 224.06891629, -0.04062942,
      110.30393684, -0.01183482,
    ],
    head: 'A dwarf planet with a heart of frozen nitrogen',
    text: 'A small, icy world beyond Neptune. It was called a planet until 2006, when astronomers renamed it a dwarf planet. Its pale heart is a plain of frozen nitrogen.',
    facts: [
      ['Diameter', '2,376 km'],
      ['Sunrise to sunrise', '6.4 Earth days'],
      ['Year', '248 Earth years'],
      ['Temperature', 'about -230 °C'],
      ['Moons', '5'],
      ['Sunlight takes', '5 h 28 min'],
    ],
    layers: [
      [
        'Water ice shell',
        1,
        '#cbb9a3',
        'As hard as rock at this temperature, with nitrogen and methane frost on top.',
      ],
      [
        'Possible ocean',
        0.86,
        '#3f6f94',
        'Liquid water may survive under the ice. The evidence is indirect.',
      ],
      ['Rocky core', 0.72, '#8a5a3c', "Makes up most of Pluto's mass."],
    ],
    feats: [
      [
        'Sputnik Planitia',
        24,
        176,
        'The left half of the heart: a plain of nitrogen ice about 1,000 km wide. It churns slowly, so no craters survive on it.',
      ],
      [
        'Belton Regio',
        -6,
        128,
        'A dark, reddish region 3,000 km long, coloured by tar-like material that forms when sunlight breaks down methane.',
      ],
    ],
    trips: [
      [
        '2015',
        'New Horizons',
        'Flew past after a journey of nine and a half years. Everything we know up close comes from this one visit.',
      ],
    ],
    moons: [['Charon', 0.35, 4.3, '#a39a94', 6.39]],
  },
];

const CITIES = [
  [40.7, -74],
  [42.3, -71],
  [39, -77],
  [41.9, -87.6],
  [34, -118],
  [37.7, -122],
  [29.8, -95.4],
  [32.8, -97],
  [33.7, -84],
  [25.8, -80],
  [43.7, -79],
  [45.5, -73.6],
  [47.6, -122],
  [39.7, -105],
  [33.4, -112],
  [19.4, -99],
  [20.7, -103],
  [23.1, -82],
  [4.7, -74],
  [10.5, -67],
  [-12, -77],
  [-33.4, -70.7],
  [-34.6, -58.4],
  [-23.5, -46.6],
  [-22.9, -43.2],
  [-19.9, -44],
  [-12.9, -38.5],
  [-8, -35],
  [51.5, 0],
  [53.5, -2.2],
  [48.9, 2.3],
  [50.8, 4.4],
  [52.4, 4.9],
  [51.4, 7],
  [52.5, 13.4],
  [48.1, 11.6],
  [45.5, 9.2],
  [41.9, 12.5],
  [40.8, 14.3],
  [41.4, 2.2],
  [40.4, -3.7],
  [38.7, -9.1],
  [52.2, 21],
  [50.1, 14.4],
  [47.5, 19],
  [44.4, 26.1],
  [50.4, 30.5],
  [55.7, 37.6],
  [59.9, 30.3],
  [59.3, 18],
  [41, 29],
  [39.9, 32.8],
  [38, 23.7],
  [30, 31.2],
  [31.2, 30],
  [27, 31.5],
  [32, 34.8],
  [33.3, 44.4],
  [35.7, 51.4],
  [24.7, 46.7],
  [25.2, 55.3],
  [36.8, 10.2],
  [33.6, -7.6],
  [36.7, 3],
  [6.5, 3.4],
  [5.6, -0.2],
  [9, 7.5],
  [-4.3, 15.3],
  [-1.3, 36.8],
  [9, 38.7],
  [-26.2, 28],
  [-33.9, 18.4],
  [-29.9, 31],
  [24.9, 67],
  [31.5, 74.3],
  [28.6, 77.2],
  [26.8, 81],
  [22.6, 88.4],
  [23.8, 90.4],
  [19, 72.8],
  [17.4, 78.5],
  [13, 77.6],
  [13, 80.2],
  [6.9, 79.9],
  [16.8, 96],
  [13.7, 100.5],
  [21, 105.8],
  [10.8, 106.7],
  [3.1, 101.7],
  [1.3, 103.8],
  [-6.2, 106.8],
  [-7.3, 112.7],
  [14.6, 121],
  [22.3, 114],
  [23.1, 113.3],
  [25, 121.5],
  [31.2, 121.5],
  [30.3, 120],
  [32, 118.8],
  [30.6, 114.3],
  [29.6, 106.5],
  [30.7, 104],
  [34.3, 109],
  [39.9, 116.4],
  [39.1, 117.2],
  [36, 120],
  [41.8, 123.4],
  [45.8, 126.5],
  [37.5, 127],
  [35.2, 129],
  [35.7, 139.7],
  [34.7, 135.5],
  [35.2, 137],
  [33.6, 130.4],
  [43, 141.3],
  [-33.9, 151.2],
  [-37.8, 145],
  [-27.5, 153],
  [-32, 115.9],
  [-34.9, 138.6],
  [-36.8, 174.8],
  [55, 82.9],
  [56.8, 60.6],
  [41.3, 69.3],
  [43.2, 76.9],
];

const PHOTOS = {
  mercury: {
    src: 'assets/mercury.jpg',
    size: [1200, 1350],
    ball: [600, 708, 520],
    wide: (w, h) => [0.35 * w, 0.5 * h, 0.4 * h],
    tall: (w, h) => [0.5 * w, 0.32 * h, 0.205 * h],
    light: [0.2, 0],
    note: 'Colours strengthened to show rock types. NASA/JHUAPL/CIW',
  },
  venus: {
    src: 'assets/venus.jpg',
    size: [736, 905],
    ball: [387, 566, 231],
    wide: (w, h) => [0.35 * w, 0.5 * h, 0.37 * h],
    tall: (w, h) => [0.5 * w, 0.32 * h, 0.195 * h],
    light: [0.6, 0],
    note: 'Artwork of the ground as radar maps it. By eye you would see only pale cloud.',
  },
  earth: {
    src: 'assets/earth.jpg',
    size: [1080, 1280],
    ball: [560, 1524, 1229],
    wide: (w, h) => [0.5 * w, 0.36 * h + 1.4 * w, 1.4 * w],
    tall: (w, h) => [0.45 * w, 0.24 * h + 1.02 * h, 1.02 * h],
    light: [1, -1.3],
    note: 'Artwork, not a photograph.',
  },
  mars: {
    src: 'assets/mars.jpg',
    size: [736, 1308],
    ball: [-18, 659, 590],
    wide: (w, h) => [-0.07 * w, 0.52 * h, 0.98 * h],
    tall: (w, h) => [-0.42 * w, 0.42 * h, 0.46 * h],
    light: [1.1, 0],
    note: 'Artwork. The real planet is a duller, dustier red.',
  },
  jupiter: {
    src: 'assets/jupiter.jpg',
    size: [736, 1097],
    ball: [367, 542, 322],
    wide: (w, h) => [0.35 * w, 0.5 * h, 0.41 * h],
    tall: (w, h) => [0.5 * w, 0.32 * h, 0.205 * h],
    light: [-0.55, 0],
  },
  saturn: {
    src: 'assets/saturn.jpg',
    size: [737, 880],
    ball: [519, 455, 285],
    wide: (w, h) => [0.44 * w, 0.5 * h, 0.47 * h],
    tall: (w, h) => [0.62 * w, 0.28 * h, 0.22 * h],
    light: [-0.95, 0],
  },
  uranus: {
    src: 'assets/uranus.jpg',
    size: [750, 694],
    ball: [565, 340, 290],
    wide: (w, h) => [0.42 * w, 0.56 * h, 0.43 * h],
    tall: (w, h) => [0.74 * w, 0.31 * h, 0.22 * h],
    light: [0.8, -1.2],
    note: 'Fantasy artwork. The real Uranus is smooth and pale, and its rings are thin and dark.',
  },
};

const NOISE = `
precision highp float;
vec3 h33(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float gn(vec3 x) {
  vec3 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.);
  float s=0.;
  for(int n=0;n<8;n++) {
    float k=float(n);
    vec3 o=vec3(mod(k,2.),mod(floor(k*.5),2.),floor(k*.25)),w=mix(1.-u,u,o);
    s+=w.x*w.y*w.z*dot(h33(i+o)*2.-1.,f-o);
  }
  return s;
}
const mat3 RT=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p) {
  float a=.5,s=0.;
  for(int i=0;i<7;i++) {
    s+=a*gn(p);
    p=RT*p*2.03+3.1;
    a*=.5;
  }
  return s;
}
float fbm4(vec3 p) {
  float a=.5,s=0.;
  for(int i=0;i<4;i++) {
    s+=a*gn(p);
    p=RT*p*2.03+3.1;
    a*=.5;
  }
  return s;
}
vec3 g3(vec3 x) {
  vec3 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),s=vec3(0.);
  for(int n=0;n<8;n++) {
    float k=float(n);
    vec3 o=vec3(mod(k,2.),mod(floor(k*.5),2.),floor(k*.25)),h=h33(i+o)*2.-1.,d=f-o,w=mix(1.-u,u,o);
    s+=w.x*w.y*w.z*vec3(dot(h,d),dot(h.yzx*vec3(1.,-1.,1.),d),dot(h.zxy*vec3(-1.,1.,1.),d));
  }
  return s;
}
vec3 wv(vec3 p) {
  float a=.5;
  vec3 s=vec3(0.);
  for(int i=0;i<5;i++) {
    s+=a*g3(p);
    p=RT*p*2.03+3.1;
    a*=.5;
  }
  return s;
}
float ridge(vec3 p) {
  float a=.5,s=0.;
  for(int i=0;i<6;i++) {
    float n=1.-abs(gn(p))*2.;
    s+=a*n*n;
    p=RT*p*2.07+1.7;
    a*=.5;
  }
  return s;
}
`;

const RING = `
float hash1(float n) {
  return fract(sin(n)*43758.5453);
}
float n1(float x) {
  float i=floor(x),f=fract(x);
  return mix(hash1(i),hash1(i+1.),f*f*(3.-2.*f));
}
float bandr(float r,float a,float b,float e) {
  return smoothstep(a-e,a+e,r)*(1.-smoothstep(b-e,b+e,r));
}
float ringD(float r) {
#ifdef URANUS
  return .5*bandr(r,1.995,2.012,.002)+.18*bandr(r,1.865,1.872,.002)+.18*bandr(r,1.785,1.79,.002)+.14*bandr(r,1.745,1.75,.002)+.12*bandr(r,1.64,1.644,.002);
#else
  float fine=.72+.28*n1(r*240.)*n1(r*70.+9.)+.12*n1(r*900.);
  float d=.24*bandr(r,1.239,1.526,.006)*(.5+n1(r*90.));
  d+=.95*bandr(r,1.526,1.951,.004)*mix(.75,1.,n1(r*46.));
  d+=.07*bandr(r,1.951,2.027,.004);
  d+=.68*bandr(r,2.027,2.269,.003)*(1.-bandr(r,2.214,2.221,.0012));
  return clamp(d*fine,0.,1.);
#endif
}
`;

const SURF = {
  rock: `
vec4 surf(vec3 p,float la,float lo) {
  float h=craters(p,3.,2.15,4.,.6)+fbm(p*3.)*.02;
  return vec4(vec3(.72+fbm(p*2.)*.5+h*5.),h);
}
`,
  mercury: `
vec4 surf(vec3 p,float la,float lo) {
  float cal=spot(p,30.,170.,17.);
  float h=craters(p,3.,2.07,5.,.65);
  h*=1.-cal*.65;
  h+=fbm(p*4.)*.012;
  float t=fbm(p*2.2+4.);
  vec3 c=mix(vec3(.40,.37,.35),vec3(.66,.61,.56),smoothstep(-.35,.4,t));
  c=mix(c,vec3(.74,.64,.52),cal*.55);
  c+=rays(p,4.,.13)*.20;
  c*=1.+h*9.;
  return vec4(c,h);
}
`,
  venus: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 q=p;
  q.x+=.35*sin(p.y*2.6);
  vec3 w=wv(q*vec3(1.2,2.6,1.2));
  float s=lo*.01745+abs(la)*.028;
  float y=.5+.5*sin(s*2.+w.x*3.);
  float t=fbm(q*vec3(1.6,5.2,1.6)+w*1.5)+(y-.5)*.28;
  vec3 c=mix(vec3(.66,.47,.24),vec3(.95,.86,.66),smoothstep(-.38,.36,t));
  c=mix(c,vec3(.98,.93,.80),smoothstep(55.,85.,abs(la))*.55);
  return vec4(c,t*.004);
}
`,
  venusRadar: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 w=p+.12*wv(p*3.);
  float land=spot(w,68.,0.,24.)+.8*spot(w,-7.,95.,22.)+.8*spot(w,-10.,135.,24.)+.7*spot(w,0.,198.,12.);
  float r=ridge(w*4.5);
  float n=fbm(w*3.);
  float h=land*.022+r*.012*(.4+land)+n*.02+spot(p,65.,3.,5.)*.03;
  float cr=ridge(w*9.+3.);
  vec3 c=mix(vec3(.30,.10,.03),vec3(.83,.42,.12),smoothstep(-.25,.5,n+land*.7));
  c=mix(c,vec3(1.,.78,.42),smoothstep(.55,.95,r*(.55+land*.6)+land*.25));
  c+=vec3(.18,.10,.03)*smoothstep(.72,.95,cr);
  c*=1.+craters(p,9.,2.,1.,.12)*14.;
  return vec4(c,h);
}
`,
  earth: `
uniform sampler2D mask;
float mk(vec3 p) {
  p=normalize(p);
  return texture2D(mask,vec2(atan(-p.z,p.x)/6.283185+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5)).r;
}
vec4 surf(vec3 p,float la,float lo) {
  vec3 j=wv(p*26.);
  float land=smoothstep(.35,.65,mk(p+j*.012));
  float near=0.;
  for(int i=0;i<12;i++) {
    float a=float(i)*.5236;
    vec3 e=normalize(vec3(p.z,0.,-p.x)+1e-4),n=cross(p,e);
    near+=mk(p+(e*cos(a)+n*sin(a))*(.025+.03*mod(float(i),2.)));
  }
  near/=12.;
  float al=abs(la),n=fbm(p*5.),d=fbm(p*14.+4.);
  float mt=1.1*spot(p,32.,85.,11.)+.7*spot(p,36.,75.,7.)+.8*(spot(p,-10.,-76.,7.)+spot(p,-22.,-67.,8.)+spot(p,-36.,-70.,6.)+spot(p,2.,-76.,5.))+.7*(spot(p,40.,-109.,9.)+spot(p,52.,-119.,8.))+.4*spot(p,46.,9.,4.)+.4*spot(p,9.,39.,6.);
  float dry=spot(p,23.,5.,17.)+spot(p,23.,25.,15.)+spot(p,22.,-8.,10.)+.95*spot(p,23.,46.,12.)+.9*spot(p,31.,58.,9.)+spot(p,-25.,131.,15.)+.8*spot(p,42.,104.,10.)+.9*spot(p,40.,84.,8.)+.8*spot(p,42.,62.,11.)+.8*spot(p,33.,-111.,8.)+.8*spot(p,-23.,18.,8.)+.6*spot(p,-45.,-69.,7.)+.6*spot(p,27.,71.,6.);
  dry=clamp(dry+n*.5,0.,1.);
  float wet=(spot(p,-4.,-62.,15.)+spot(p,0.,20.,13.)+spot(p,0.,112.,15.)+spot(p,18.,100.,10.))*(1.-dry);
  vec3 g=mix(vec3(.24,.30,.13),vec3(.35,.36,.18),smoothstep(-.2,.3,d));
  g=mix(g,vec3(.07,.20,.07),clamp(wet,0.,1.));
  g=mix(g,vec3(.12,.21,.13),smoothstep(46.,58.,al+n*8.)*.8);
  g=mix(g,vec3(.40,.38,.31),smoothstep(62.,72.,al+n*8.));
  g=mix(g,mix(vec3(.72,.55,.34),vec3(.82,.68,.47),smoothstep(-.2,.3,d)),smoothstep(.3,.75,dry)*(1.-smoothstep(52.,62.,al)));
  float r=ridge(p*13.);
  g=mix(g,vec3(.42,.34,.26),clamp(mt,0.,1.)*.65);
  float ice=smoothstep(66.,76.,al+n*10.)*(la<0.?1.:0.)+spot(p,73.,-41.,11.)*1.6+smoothstep(80.,86.,la+n*6.)+mt*smoothstep(.55,.85,r)*.9;
  g=mix(g,vec3(.93,.95,.97),clamp(ice,0.,1.));
  vec3 o=mix(vec3(.012,.045,.13),vec3(.03,.16,.29),smoothstep(.02,.55,near+n*.12));
  o=mix(o,vec3(.05,.30,.36),smoothstep(.42,.75,near)*(1.-smoothstep(25.,40.,al))*.6);
  o=mix(o,vec3(.86,.91,.95),smoothstep(79.,84.,la+n*9.)+smoothstep(69.,74.,-la+n*8.));
  float h=land*(.002+mt*r*.012+r*.0025+d*.002);
  return vec4(mix(o,g,land),h);
}
`,
  earthExtra: `
uniform sampler2D mask,city;
vec4 surf(vec3 p,float la,float lo) {
  vec3 w=wv(p*2.);
  float z=.10*cos(la*.01745*6.)+.14*exp(-la*la/60.)-.10*exp(-pow((abs(la)-24.)/9.,2.))+.10*exp(-pow((abs(la)-55.)/13.,2.));
  float s=fbm(p*vec3(2.6,4.2,2.6)+w*2.3)+z;
  float f=fbm(p*9.+w*3.);
  float c=smoothstep(.02,.42,s+f*.35);
  vec2 uv=vec2(lo/360.+.5,la/180.+.5);
  float m=texture2D(mask,uv).r;
  float l=texture2D(city,uv).r*(.55+.9*max(0.,fbm(p*60.)+.35));
  return vec4(c,l*smoothstep(.2,.6,m),1.-smoothstep(.3,.6,m),0.);
}
`,
  moon: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 w=normalize(p+.17*wv(p*5.));
  float m=spot(w,33.,-16.,18.)+spot(w,27.,18.,11.)+spot(w,9.,31.,13.)+spot(w,17.,59.,7.5)+spot(w,18.,-56.,20.)+spot(w,2.,-42.,14.)+.9*spot(w,-20.,-16.,12.)+spot(w,-24.,-39.,8.)+.9*spot(w,-6.,52.,11.)+.9*spot(w,-15.,34.,6.5)+.7*spot(w,57.,-5.,8.)+.7*spot(w,57.,18.,7.)+.7*spot(w,13.,4.,5.);
  m=smoothstep(.42,.72,m);
  float h=craters(p,4.6,2.1,5.,.52);
  h*=1.-m*.93;
  h+=-m*.006+fbm(p*5.)*.008;
  vec3 c=mix(vec3(.69,.67,.65),vec3(.32,.315,.335),m);
  c*=1.+fbm(p*6.)*.25;
  c+=star(p,-43.3,-11.2,62.)*.34+star(p,9.6,-20.,24.)*.22+star(p,8.1,-38.,16.)*.2;
  h+=pit(p,-43.3,-11.2,2.6)*.02+pit(p,9.6,-20.1,2.6)*.02;
  c*=1.+h*9.;
  return vec4(c,h);
}
`,
  mars: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 w=normalize(p+.24*wv(p*4.2));
  float dk=1.1*spot(w,8.,69.,9.)+.7*spot(w,16.,68.,6.)+1.*spot(w,46.,-24.,14.)+.9*spot(w,-3.,-5.,7.)+.8*spot(w,-4.,15.,8.)+.8*spot(w,-24.,-38.,16.)+.8*spot(w,-28.,-75.,8.)+.9*spot(w,-32.,-150.,13.)+.9*spot(w,-30.,-172.,12.)+.9*spot(w,-20.,142.,14.)+.8*spot(w,-14.,118.,10.)+.7*spot(w,-18.,95.,9.)+.8*spot(w,-40.,25.,16.)+.5*spot(w,62.,130.,18.)+.4*spot(w,64.,30.,18.);
  float n=fbm(p*4.);
  dk=smoothstep(.25,.95,dk+n*.6);
  float he=spot(w,-42.,70.,17.);
  vec3 c=mix(vec3(.80,.46,.27),vec3(.68,.33,.18),smoothstep(-.3,.35,n));
  c=mix(c,vec3(.32,.19,.15),dk*.78);
  c=mix(c,vec3(.87,.60,.40),he*.55+.25*spot(w,20.,-105.,26.));
  float so=smoothstep(12.,-20.,la);
  float h=(craters(p,4.,2.15,4.,.55))*(.07+.58*so)+fbm(p*6.)*.012-he*.03;
  h+=shield(p,18.6,-133.8,7.)*.045+shield(p,11.9,-104.5,4.5)*.03+shield(p,1.5,-112.8,4.)*.027+shield(p,-8.4,-120.1,4.6)*.03;
  float vx=clamp((lo+97.)/58.,0.,1.),vl=-6.-8.*vx+4.*sin(vx*9.)*.5+fbm4(p*14.)*5.;
  float ex=max(0.,max(-97.-lo,lo+39.));
  float v=exp(-pow(length(vec2(la-vl,ex*.7))/(1.5+1.7*sin(vx*3.14)),2.));
  float v2=exp(-pow(length(vec2(la-vl-3.6,max(abs(lo+72.)-9.,0.)*.8))/1.3,2.));
  v=max(v,v2*.9);
  h-=v*.035;
  c=mix(c,vec3(.27,.12,.08),v*.72);
  c*=1.+h*7.;
  float cap=smoothstep(79.,82.5,la+n*7.+ridge(p*8.)*2.)+smoothstep(82.,85.,-la+n*8.+1.5);
  c=mix(c,vec3(.95,.93,.92),clamp(cap,0.,1.));
  return vec4(c,h+cap*.004);
}
`,
  jupiter: `
float bd(float l,float a,float b,float e) {
  return smoothstep(a-e,a+e,l)*(1.-smoothstep(b-e,b+e,l));
}
vec4 surf(vec3 p,float la,float lo) {
  float dx=mod(lo+60.+180.,360.)-180.,dy=la+22.;
  vec2 g=vec2(dx/9.5,dy/5.6);
  float e=length(g);
  float l=la+dy*1.1*exp(-e*e*.45)*sign(1.)*.9;
  vec3 q=vec3(p.x,p.y*3.2,p.z);
  vec3 w=wv(q*3.);
  float t=fbm(q*vec3(4.,7.,4.)+w*2.6);
  float wake=exp(-pow((la+16.)/6.,2.))*smoothstep(60.,8.,dx+0.)*step(8.,dx);
  float tb=fbm(p*vec3(15.,26.,15.)+w*6.);
  l+=t*7.5+tb*(2.2+4.*wake);
  vec3 c=vec3(.90,.85,.77);
  c=mix(c,vec3(.62,.39,.25),bd(l,7.,17.,1.3)*.95);
  c=mix(c,vec3(.60,.41,.30),bd(l,-20.,-7.5,1.5)*.88);
  c=mix(c,vec3(.80,.70,.57),bd(l,-15.5,-12.5,1.)*.6);
  c=mix(c,vec3(.72,.55,.40),bd(l,24.,29.,1.4)*.7);
  c=mix(c,vec3(.70,.57,.45),bd(l,-37.,-31.,1.6)*.7);
  c=mix(c,vec3(.76,.66,.55),bd(l,-1.5,1.,1.)*.45);
  c=mix(c,vec3(.68,.60,.53),smoothstep(34.,46.,abs(l))*.8);
  c=mix(c,vec3(.52,.50,.52),smoothstep(56.,78.,abs(l))*.8);
  c*=1.+t*.34+tb*.22;
  c+=vec3(.12,.11,.10)*wake*smoothstep(.0,.35,tb);
  float a=atan(g.y,g.x)+(1.5-e)*3.2;
  float sw=fbm4(vec3(cos(a)*e*1.6,sin(a)*e*1.6,2.));
  c=mix(c,vec3(.93,.88,.80),smoothstep(1.75,1.15,e)*.8);
  c=mix(c,mix(vec3(.78,.36,.22),vec3(.66,.25,.15),smoothstep(.9,.1,e))*(1.+sw*.55),smoothstep(1.08,.86,e));
  for(int i=0;i<6;i++) {
    float cx=float(i)*31.+20.+sin(float(i)*7.)*8.;
    vec2 o=vec2((mod(lo-cx+180.,360.)-180.)/2.8,(la+33.5+sin(float(i)*3.)*1.)/2.);
    float d=length(o);
    c=mix(c,vec3(.96,.93,.88),smoothstep(1.1,.6,d)*.8);
  }
  return vec4(c,(t+tb*.4)*.004);
}
`,
  saturn: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 q=vec3(p.x,p.y*4.,p.z);
  float t=fbm(q*2.6),f=fbm(q*vec3(5.,12.,5.));
  float l=la+t*3.;
  float b=.5+.22*sin(l*.36)+.16*sin(l*.83+1.)+.10*sin(l*1.9+2.);
  vec3 c=mix(vec3(.73,.60,.41),vec3(.95,.87,.69),b);
  c=mix(c,vec3(.98,.92,.77),exp(-l*l/70.)*.6);
  c=mix(c,vec3(.62,.57,.47),smoothstep(48.,72.,abs(l))*.6);
  float a=mod(lo,60.)-30.,hx=(90.-la)*cos(a*.01745)/ .866;
  if(la>0.) {
    c=mix(c,vec3(.45,.45,.46),smoothstep(12.8,11.6,hx)*.75);
    c=mix(c,vec3(.82,.76,.62),exp(-pow((hx-13.4)/.6,2.))*.7);
    c=mix(c,vec3(.25,.24,.26),smoothstep(2.6,1.2,90.-la)*.8);
  }
  c*=1.+f*.10;
  return vec4(c,f*.001);
}
`,
  uranus: `
vec4 surf(vec3 p,float la,float lo) {
  float t=fbm(vec3(p.x,p.y*5.,p.z)*2.);
  vec3 c=mix(vec3(.55,.78,.82),vec3(.68,.87,.89),.5+.5*sin(la*.12+t*2.)*.5);
  c=mix(c,vec3(.84,.94,.94),smoothstep(38.,70.,la+t*6.)*.6);
  c*=1.+t*.06;
  return vec4(c,0.);
}
`,
  neptune: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 q=vec3(p.x,p.y*4.,p.z);
  vec3 w=wv(q*2.);
  float t=fbm(q*3.+w*1.4);
  vec3 c=mix(vec3(.33,.53,.80),vec3(.50,.70,.90),smoothstep(-.35,.35,t+.25*sin(la*.14)));
  vec2 g=vec2((mod(lo-20.+180.,360.)-180.)/11.,(la+20.)/5.5);
  float e=length(g);
  c=mix(c,vec3(.20,.34,.60),smoothstep(1.2,.5,e)*.75);
  float ci=smoothstep(.10,.42,fbm(vec3(p.x,p.y*13.,p.z)*3.+w))*(exp(-pow((la+27.)/4.,2.))+.7*exp(-pow((la-24.)/5.,2.))+.8*exp(-pow((la+45.)/5.,2.)));
  c=mix(c,vec3(.95,.97,1.),clamp(ci,0.,1.)*.8);
  return vec4(c,ci*.002);
}
`,
  pluto: `
vec4 surf(vec3 p,float la,float lo) {
  vec3 w=normalize(p+.17*wv(p*5.));
  float n=fbm(p*4.);
  float sp=smoothstep(.42,.55,spot(w,30.,170.,17.)+spot(w,12.,174.,15.)+.8*spot(w,-4.,179.,9.));
  float he=smoothstep(.42,.58,spot(w,28.,197.,17.)+spot(w,12.,191.,15.)+.7*spot(w,-4.,184.,8.));
  float dk=smoothstep(.30,.75,spot(w,-6.,150.,13.)+spot(w,-6.,128.,16.)+spot(w,-4.,104.,16.)+.8*spot(w,-8.,80.,14.)+.7*spot(w,-3.,215.,10.)+.7*spot(w,-3.,240.,11.)+.6*spot(w,-5.,280.,12.))*(1.-sp);
  vec3 c=mix(vec3(.52,.40,.30),vec3(.72,.60,.48),smoothstep(-.3,.35,n));
  c=mix(c,vec3(.70,.52,.34),smoothstep(55.,80.,la)*.6);
  c=mix(c,vec3(.27,.15,.11),dk*.85);
  c=mix(c,vec3(.93,.88,.81),he*.9);
  c=mix(c,vec3(.96,.92,.86),sp*.95);
  float cell=ridge(p*22.);
  float h=(craters(p,6.,2.24,3.,.42))*(1.-sp)*(1.-he*.6)*.8+ridge(p*10.)*.006*(1.-sp)-sp*.0022+sp*cell*.0010;
  c*=1.+h*8.;
  return vec4(c,h);
}
`,
};

const BAKE = (k) =>
  NOISE +
  `
varying vec2 vUv;
vec3 ll(float la,float lo){la*=.0174533;lo*=.0174533;return vec3(cos(la)*cos(lo),sin(la),-cos(la)*sin(lo));}
float ang(vec3 p,float la,float lo){return acos(clamp(dot(normalize(p),ll(la,lo)),-1.,1.))*57.29578;}
float spot(vec3 p,float la,float lo,float r){float a=ang(p,la,lo)/r;return exp(-a*a);}
float pit(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;return (d<1.?max(d*d-1.,-.6):0.)+.4*exp(-pow((d-1.)*4.,2.));}
float shield(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;return max(1.-d,0.)*.75+.03*smoothstep(1.,.86,d)-.22*smoothstep(.15,.10,d);}
float star(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;vec3 c=ll(la,lo),e=normalize(vec3(c.z,0.,-c.x)),n=cross(c,e);float a=atan(dot(p,n),dot(p,e));
  float s=gn(vec3(cos(a)*7.,sin(a)*7.,d*1.2+la));return (smoothstep(.12,.5,s)*smoothstep(1.,.05,d)+smoothstep(.16,.03,d))*.9;}
float craters(vec3 p,float s,float grow,float sizes,float dens){
  float sum=0.;
  for(int o=0;o<5;o++){ if(float(o)>=sizes)break;
    vec3 q=p*s+s*1.7,id=floor(q);float h=0.;
    for(int n=0;n<27;n++){float m=float(n);vec3 c=id+vec3(mod(m,3.),mod(floor(m/3.),3.),floor(m/9.))-1.,r=h33(c+s*7.);
      if(r.x<dens){float z=r.y*r.y,R=.09+.38*z*z,d=length(q-c-.2-.6*h33(c+91.7))/R;
        h+=(max(d*d-1.,-.62)*.8*step(d,1.)+.32*exp(-(d-1.)*(d-1.)*20.)*step(d,1.7))*R;}}
    sum+=h/s*.42; s*=grow;
  }return sum;}
float rays(vec3 p,float s,float dens){
  vec3 q=p*s+s*1.7,id=floor(q);float h=0.;
  for(int n=0;n<27;n++){float m=float(n);
    vec3 c=id+vec3(mod(m,3.),mod(floor(m/3.),3.),floor(m/9.))-1.,r=h33(c+s*7.);
    if(r.x<dens){vec3 v=q-c-.2-.6*h33(c+91.7);float d=length(v);h+=smoothstep(.75,.0,d)*smoothstep(.0,.45,gn(normalize(v)*5.+c)+.15);}
  }return h;}
` +
  SURF[k] +
  `
void main() {
  float lo=(vUv.x-.5)*360.,la=(vUv.y-.5)*180.;
  vec4 s=surf(ll(la,lo),la,lo);
  ${k === 'earthExtra' ? 'gl_FragColor=vec4(s.rgb,1.);' : 'gl_FragColor=vec4(clamp(s.rgb,0.,1.),.5+s.a*8.);'}
}
`;

const QUAD_VS = `
varying vec2 vUv;
void main() {
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}
`;

const PLANET_VS = `
uniform float spin,obl;
varying vec2 vUv;
varying vec3 vO,vN,vW,vE,vNo,vAx;
void main() {
  vUv=uv;
  vO=normalize(position);
  mat3 M=mat3(modelMatrix);
  vN=M*(position/vec3(1.,obl*obl,1.));
  vec3 e=vec3(position.z,0.,-position.x);
  e/=max(length(e),1e-4);
  vE=M*e;
  vNo=M*cross(vO,e);
  float c=cos(spin),s=sin(spin);
  vAx=vec3(position.x*c+position.z*s,position.y,-position.x*s+position.z*c);
  vec4 w=modelMatrix*vec4(position,1.);
  vW=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;

const PLANET_FS =
  `
precision highp float;
uniform sampler2D map,map0,extra;
uniform vec3 sun,atm,center,axis;
uniform vec2 texel;
#ifdef TINT
uniform vec3 tint;
#endif
uniform float sparks,bump,mf,soft,atmS,earth,open,az0,ring,radius,time,ortho;
varying vec2 vUv;
varying vec3 vO,vN,vW,vE,vNo,vAx;
` +
  RING +
  `
vec3 h3(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float spark(vec3 p,float s,float keep) {
  vec3 q=p*s,i=floor(q),r=h3(i);
  return step(1.-keep,r.x)*smoothstep(.34,.03,length(fract(q)-.5-(r-.5)*.5))*(.35+r.z);
}
void main() {
  if(open>.01) {
    float a=atan(-vAx.z,vAx.x)-az0;
    a=mod(a+3.14159265,6.2831853)-3.14159265;
    if(abs(a)<open*.5)discard;
  }
  vec4 t=mix(texture2D(map0,vUv),texture2D(map,vUv),mf);
  vec3 N=normalize(vN),gN=N;
  float cl=max(sqrt(max(0.,1.-vO.y*vO.y)),.08);
  float dx=texture2D(map,vUv+vec2(texel.x,0.)).a-texture2D(map,vUv-vec2(texel.x,0.)).a;
  float dy=texture2D(map,vUv+vec2(0.,texel.y)).a-texture2D(map,vUv-vec2(0.,texel.y)).a;
  dx=dx/8./(2.*texel.x*6.2831853*cl);
  dy=dy/8./(2.*texel.y*3.14159265);
  N=normalize(N-bump*mix(.55,1.,mf)*(dx*normalize(vE)+dy*normalize(vNo)));
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);
  float g=dot(gN,sun),d=dot(N,sun);
  float li=mix(max(d,0.)*smoothstep(-.02,.12,g),clamp((d+soft)/(1.+soft),0.,1.)*smoothstep(-soft,.2,g),step(.001,soft));
  vec3 c=t.rgb;
#ifdef TINT
  c*=tint;
#endif
  float ndv=max(dot(gN,V),0.);
  vec3 night=vec3(0.);
  if(earth>.5) {
    vec4 x=texture2D(extra,vUv);
    float cl2=texture2D(extra,vUv+vec2(time*.0006,0.)).r;
    vec3 H=normalize(V+sun);
    float sp=pow(max(dot(gN,H),0.),320.)*x.b*(1.-cl2);
    c=mix(c,vec3(.97,.98,1.),cl2*.93)+vec3(1.,.93,.82)*sp*.30;
    night=vec3(1.,.50,.18)*x.g*2.2*smoothstep(.06,-.14,g)*(1.-cl2*.75);
    if(sparks>.5) {
      float l=clamp(x.g*1.5,0.,1.),land=1.-x.b,w=spark(vO,230.,.20+.8*l)*(l*1.5+.035*land)+spark(vO,430.,.25+.75*l)*(l*1.3+.03*land)+spark(vO,820.,.5)*l*1.1;
      night=mix(vec3(1.,.50,.18),vec3(1.,.86,.62),l*.8)*(w*1.25+l*l*.10)*smoothstep(.04,-.10,g)*(1.-cl2*.7);
    }
  }
  float sh=1.;
  if(ring>.5) {
    float k=dot(sun,axis),h=dot(vW-center,axis);
    float q=-h/k;
    if(q>0.) {
      float r=length(vW-center+sun*q)/radius;
      sh=1.-.78*ringD(r);
    }
  }
  vec3 col=c*(li*1.08*sh)+c*vec3(.020,.015,.034)+night;
  float f=pow(1.-ndv,3.2);
  col+=atm*atmS*f*smoothstep(-.25,.55,g)*1.1;
  col+=mix(atm,vec3(1.),.6)*atmS*pow(1.-ndv,7.)*smoothstep(-.05,.65,g)*.75;
  col+=vec3(.20,.27,.36)*pow(1.-ndv,4.)*.16*smoothstep(.3,-.6,g);
  gl_FragColor=vec4(col,1.);
}
`;

const HALO_VS = `
varying vec3 vW;
void main() {
  vec4 w=modelMatrix*vec4(position,1.);
  vW=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const HALO_FS = `
precision highp float;
uniform vec3 center,axis,atm,sun;
uniform float radius,obl,atmS,k,open;
varying vec3 vW;
void main() {
  vec3 d=normalize(vW-cameraPosition),o=center-cameraPosition;
  vec3 c=d*dot(o,d)-o;
  c+=axis*dot(c,axis)*(1./obl-1.);
  float b=length(c)/radius;
  float a=(exp(-max(b-1.,0.)*k)+.12*exp(-max(b-1.,0.)*9.))*smoothstep(1.22,1.02,b)*smoothstep(-.45,.6,dot(normalize(c),sun));
  a*=1.+1.6*pow(max(dot(d,sun),0.),14.);
  gl_FragColor=vec4(atm*a*atmS*(1.-.8*step(.01,open)),1.);
}
`;

const RING_VS = `
varying vec3 vW;
varying vec2 vP;
void main() {
  vP=position.xy;
  vec4 w=modelMatrix*vec4(position,1.);
  vW=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const RING_FS =
  `
precision highp float;
uniform vec3 sun,center,axis;
uniform float radius,fade,ortho;
varying vec3 vW;
varying vec2 vP;
` +
  RING +
  `
void main() {
  float r=length(vP);
  float d=ringD(r);
#ifdef URANUS
  vec3 c=vec3(.62,.66,.70);
#else
  vec3 c=mix(vec3(.60,.50,.40),vec3(.93,.85,.72),smoothstep(1.3,1.8,r));
  c=mix(c,vec3(.78,.73,.66),smoothstep(1.97,2.05,r));
  c*=.82+.3*n1(r*120.);
#endif
  vec3 p=vW-center;
  float t=dot(p,sun);
  float q=length(p-sun*t)/radius;
  float s=t<0.?smoothstep(.93,1.02,q):1.;
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);
  float side=dot(V,axis)*dot(sun,axis)>0.?1.:.42;
  gl_FragColor=vec4(c*(s*side+.03),d*fade);
}
`;

const SUN_FS =
  NOISE +
  `
uniform float time,open,az0,ortho;
varying vec2 vUv;
varying vec3 vO,vN,vW,vE,vNo,vAx;
float ang(vec3 p,float la,float lo) {
  la*=.0174533;
  lo*=.0174533;
  return acos(clamp(dot(p,vec3(cos(la)*cos(lo),sin(la),-cos(la)*sin(lo))),-1.,1.))*57.29578;
}
void main() {
  if(open>.01) {
    float a=atan(-vAx.z,vAx.x)-az0;
    a=mod(a+3.14159265,6.2831853)-3.14159265;
    if(abs(a)<open*.5)discard;
  }
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);
  float m=max(dot(normalize(vN),V),0.);
  vec3 w=wv(vO*4.+time*.02);
  float n=fbm4(vO*11.+w*2.4),gr=abs(gn(vO*52.+w*5.+time*.05));
  float t=.80+n*.62-gr*.32;
  float s=min(ang(vO+w*.02,18.,20.)/2.7,min(ang(vO+w*.02,16.,29.)/1.7,ang(vO+w*.02,-21.,-48.)/2.));
  t*=mix(.12,1.,smoothstep(.55,.7,s))*mix(.62,1.,smoothstep(.95,1.15,s));
  t*=mix(.42,1.,pow(m,.55));
  vec3 c=mix(vec3(.35,.04,.01),vec3(.96,.38,.07),smoothstep(.05,.42,t));
  c=mix(c,vec3(1.,.74,.32),smoothstep(.38,.68,t));
  c=mix(c,vec3(1.,.96,.82),smoothstep(.66,1.02,t));
  gl_FragColor=vec4(c*vec3(.94,.86,.78),1.);
}
`;
const CORONA_FS =
  NOISE +
  `
uniform float time,ink;
varying vec2 vUv;
void main() {
  vec2 p=(vUv-.5)*8.;
  float r=length(p);
  vec3 d=vec3(p/max(r,.001),0.);
  float ry=.55+.9*fbm4(d*2.6+vec3(0.,0.,time*.03))+.35*gn(d*11.);
  float a=(r<1.?0.:1.)*(exp(-(r-1.)*5.5)*.95+exp(-(r-1.)*1.5)*.34*max(ry,0.));
  a*=smoothstep(4.,2.4,r);
  vec3 c=mix(vec3(.72,.30,.16),vec3(1.,.66,.34),exp(-(r-1.)*1.7));
  gl_FragColor=vec4(c*a,1.);
}
`;

const CUT_VS = `
varying vec2 vP;
void main() {
  vP=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;
const CUT_FS =
  NOISE +
  `
uniform float lr[6];
uniform vec3 lc[6];
uniform int n,hi;
uniform float shade,seed,time;
varying vec2 vP;
void main() {
  float r=length(vP);
  vec3 c=lc[0];
  int id=0;
  float edge=1.,inR=0.,outR=1.;
  vec3 q=vec3(vP*5.,seed);
  float w=fbm4(q*1.4)*.012;
  for(int i=0;i<6;i++) {
    if(i<n&&r+(i>0?w:0.)<lr[i]) {
      c=lc[i];
      id=i;
      outR=lr[i];
    }
    if(i<n)edge=min(edge,abs(r+(i>0?w:0.)-lr[i]));
  }
  float f=fbm(q+fbm4(q*.7)*1.5),k=ridge(q*2.+seed);
  c*=.86+f*.55+k*.10;
  c*=mix(.62,1.,smoothstep(0.,.012,edge));
  c+=c*smoothstep(.10,0.,outR-r)*.12;
  if(hi>=0)c=id==hi?c*1.18:mix(c,vec3(dot(c,vec3(.33))),.55)*.42;
  gl_FragColor=vec4(c*shade,1.);
}
`;

const SKY_FS =
  NOISE +
  `
varying vec3 vO;
void main() {
  vec3 p=normalize(vO);
  vec3 ax=normalize(vec3(.35,.80,-.48));
  float b=dot(p,ax);
  vec3 w=wv(p*2.);
  float n=fbm(p*2.6+w*1.6),m=fbm4(p*5.+w*2.);
  float band=exp(-pow((b+n*.28)/.34,2.));
  vec3 c=vec3(.011,.012,.016);
  c+=vec3(.058,.062,.082)*band*(.7+n*1.3);
  c+=vec3(.24,.125,.075)*pow(clamp(band*(.35+n*1.4),0.,1.),2.6)*.62;
  c+=vec3(.012,.038,.056)*smoothstep(-.1,.5,fbm4(p*1.7+20.)+.12)*(1.-band*.6);
  c*=1.-.72*smoothstep(.05,.36,m)*band;
  gl_FragColor=vec4(max(c,0.),1.);
}
`;

const POINT_VS = `
attribute float sz;
attribute vec3 tint;
uniform float px;
varying vec3 vC;
void main() {
  vC=tint;
  gl_PointSize=sz*px;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;
const POINT_FS = `
precision highp float;
varying vec3 vC;
uniform float a;
void main() {
  float d=length(gl_PointCoord-.5);
  gl_FragColor=vec4(vC,a*smoothstep(.5,.08,d));
}
`;
const BELT_VS = `
attribute vec4 o;
uniform float px,m,days;
varying vec3 vC;
void main() {
  float r=o.x,a=o.y+days*.0172*pow(r,-1.5);
  float D=mix(9.+13.*pow(r,.55),r*2.7,m);
  vec3 p=vec3(cos(a),o.z,-sin(a))*D;
  vC=mix(vec3(.50,.43,.40),vec3(.62,.60,.72),step(20.,r))*(.5+.5*fract(o.w*7.));
  gl_PointSize=(1.+1.6*fract(o.w*13.))*px;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;

const BRIGHT_FS = `
varying vec2 vUv;
uniform sampler2D t;
uniform vec2 px;
void main() {
  vec3 c=(texture2D(t,vUv+px*vec2(-1.,-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px).rgb)*.25;
  float l=max(c.r,max(c.g,c.b));
  gl_FragColor=vec4(c*smoothstep(.70,1.05,l),1.);
}
`;
const BLUR_FS = `
varying vec2 vUv;
uniform sampler2D t;
uniform vec2 px;
void main() {
  vec3 c=texture2D(t,vUv).rgb*.227;
  c+=(texture2D(t,vUv+px*1.385).rgb+texture2D(t,vUv-px*1.385).rgb)*.316;
  c+=(texture2D(t,vUv+px*3.231).rgb+texture2D(t,vUv-px*3.231).rgb)*.0703;
  gl_FragColor=vec4(c,1.);
}
`;
const LENS_FS = `
varying vec2 vUv;
uniform sampler2D t,b1,b2;
uniform float seed,speed;
uniform vec4 flare,limb;
float h(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
void main() {
  vec2 o=(vUv-.5)*speed;
  vec3 c=vec3(texture2D(t,vUv+o).r,texture2D(t,vUv).g,texture2D(t,vUv-o).b);
  c+=texture2D(b1,vUv).rgb*.14+texture2D(b2,vUv).rgb*.34;
  c*=mix(1.,.62,smoothstep(.42,.86,length(vUv-.5)));
  if(flare.z>.002) {
    vec2 q=(vUv-flare.xy)*vec2(flare.w,1.);
    float r=length(q),e=length((vUv-limb.xy)*vec2(flare.w,1.))-limb.z;
    float sky=smoothstep(-.0015,.0015,e);
    if(limb.w>.5)c=mix(c,vec3(1.,.985,.95),smoothstep(.0365,.033,r)*sky);
    c+=flare.z*(vec3(.62,.80,1.)*exp(-abs(q.y)*150.)*exp(-abs(q.x)*2.1)*.42+vec3(1.,.70,.42)*exp(-r*5.5)*.36+vec3(1.,.90,.76)*exp(-max(r-.033,0.)*26.)*.62*mix(.35,1.,sky));
  }
  c+=(h(gl_FragCoord.xy+seed)-.5)*.022;
  gl_FragColor=vec4(c,1.);
}
`;

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const byId = Object.fromEntries(WORLDS.map((w) => [w.id, w]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TAU = Math.PI * 2,
  RAD = Math.PI / 180,
  FOV = 35,
  TAN = Math.tan((FOV / 2) * RAD);

const jdOf = (d) => d.getTime() / 86400000 + 2440587.5,
  dateOf = (jd) => new Date((jd - 2440587.5) * 86400000);
const S = {
  mode: 'cover',
  id: 'sun',
  jd: jdOf(new Date()),
  play: !calm.matches,
  m: 0,
  mGoal: 0,
  open: 0,
  hi: -1,
  feat: -1,
  prog: 0,
  auto: false,
  pulse: null,
  cmp: ['earth', 'mars'],
  rise: 0,
  sunK: 0.15,
};

const canvas = $('#gl');
let R3 = null;
try {
  R3 = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  });
} catch {
  R3 = null;
}
const small = Math.min(innerWidth, innerHeight) < 600;
let W = innerWidth,
  H = innerHeight,
  DPR = 1;

const CY = () => (S.jd - 2451545) / 36525;
const kepler = (M, e) => {
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 7; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
};
function place(el, M, T) {
  const [a, e, I, , , P, dP, N, dN] = el,
    E = kepler(M, e),
    w = (P + dP * T - N - dN * T) * RAD,
    O = (N + dN * T) * RAD,
    i = I * RAD;
  const x = a * (Math.cos(E) - e),
    y = a * Math.sqrt(1 - e * e) * Math.sin(E),
    cw = Math.cos(w),
    sw = Math.sin(w),
    co = Math.cos(O),
    so = Math.sin(O),
    ci = Math.cos(i),
    si = Math.sin(i);
  return new THREE.Vector3(
    (cw * co - sw * so * ci) * x + (-sw * co - cw * so * ci) * y,
    sw * si * x + cw * si * y,
    -((cw * so + sw * co * ci) * x + (-sw * so + cw * co * ci) * y),
  );
}
const meanAt = (el, T) => ((((el[3] + el[4] * T - el[5] - el[6] * T) * RAD) % TAU) + TAU) % TAU;
const dist = (au) => mix(9 + 13 * Math.pow(au, 0.55), au * 2.7, S.m);
const spread = (v) => {
  const r = v.length();
  return v.clone().multiplyScalar(dist(r) / r);
};

if (!R3) {
  $('#load').textContent =
    'This browser has 3D graphics turned off, so the worlds cannot be drawn. The notes and size comparisons still work.';
}

const scene = R3 && new THREE.Scene(),
  cam = new THREE.PerspectiveCamera(FOV, 1, 0.05, 3000);
const cmpScene = R3 && new THREE.Scene(),
  ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -9000, 9000);
ortho.position.z = 10;
const flat = new THREE.Camera(),
  quad = new THREE.PlaneGeometry(2, 2);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  col = (h) => {
    const c = new THREE.Color(h);
    return V3(c.r, c.g, c.b);
  };
const VS0 =
    'precision highp float;attribute vec3 position;attribute vec2 uv;uniform vec3 cameraPosition;uniform mat4 modelMatrix,viewMatrix,modelViewMatrix,projectionMatrix;\n',
  FS0 = 'precision highp float;uniform vec3 cameraPosition;\n';
const recipes = new Map();
const mat = (vs, fs, u, o = {}) => {
  const v = VS0 + vs,
    f = FS0 + fs,
    d = Object.entries(o.defines || {})
      .map(([k, x]) => `#define ${k} ${x}`)
      .join('\n');
  recipes.set(d + f, [d ? d + '\n' + v : v, d ? d + '\n' + f : f]);
  return new THREE.RawShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: u, ...o });
};
async function warm(say) {
  const g = R3.getContext(),
    par = g.getExtension('KHR_parallel_shader_compile'),
    all = [...recipes.values()];
  recipes.clear();
  if (!par) return;
  const sh = (t, src) => {
    const x = g.createShader(t);
    g.shaderSource(x, src);
    g.compileShader(x);
    return x;
  };
  let left = all.map(([v, f]) => {
    const p = g.createProgram(),
      a = sh(g.VERTEX_SHADER, v),
      b = sh(g.FRAGMENT_SHADER, f);
    g.attachShader(p, a);
    g.attachShader(p, b);
    g.linkProgram(p);
    return p;
  });
  while (left.length) {
    left = left.filter((p) => !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR));
    say(all.length - left.length, all.length);
    await new Promise((r) => setTimeout(r, 40));
  }
}
const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const size = (w) =>
  w.id === 'sun' ? 5 : w.id === 'moon' ? 0.9 * 0.2727 : 0.9 * Math.pow(w.km / 12756, 0.45);
const tex = {},
  bodies = {},
  cmpBodies = {},
  moons = [],
  orbits = [],
  clock = { value: 0 },
  px = { value: 1 },
  m01 = { value: 0 },
  days = { value: 0 };
const ball = new THREE.SphereGeometry(1, 128, 96),
  pebble = new THREE.SphereGeometry(1, 32, 24);

function makeBody(w, flatView) {
  const g = new THREE.Group(),
    ax = new THREE.Group();
  g.add(ax);
  ax.rotation.z = -w.tilt * RAD;
  if (w.id === 'saturn') ((ax.rotation.order = 'YXZ'), (ax.rotation.y = 0.5));
  const u = {
    map: { value: null },
    map0: { value: null },
    mf: { value: 1 },
    sparks: { value: 0 },
    extra: { value: null },
    sun: { value: V3(1, 0, 0) },
    atm: { value: col(w.atm || '#000') },
    center: { value: V3() },
    axis: { value: V3(0, 1, 0) },
    texel: { value: new THREE.Vector2(1 / 2048, 1 / 1024) },
    bump: { value: { mars: 2.4, earth: 3.2, venus: 0.8, jupiter: 1, saturn: 0.5 }[w.id] || 1.6 },
    soft: { value: w.soft || 0 },
    atmS: { value: w.atmS || 0 },
    earth: { value: w.id === 'earth' ? 1 : 0 },
    open: { value: 0 },
    az0: { value: 0 },
    ring: { value: w.ringed ? 1 : 0 },
    radius: { value: 1 },
    time: clock,
    ortho: { value: flatView ? 1 : 0 },
    spin: { value: 0 },
    obl: { value: w.obl || 1 },
    k: { value: w.id === 'earth' ? 34 : 24 },
    fade: { value: 1 },
  };
  const def = w.ringed === 2 ? { URANUS: 1 } : {};
  const mesh = new THREE.Mesh(
    ball,
    mat(PLANET_VS, w.id === 'sun' ? SUN_FS : PLANET_FS, u, { defines: { ...def } }),
  );
  mesh.scale.y = w.obl || 1;
  ax.add(mesh);
  const b = { w, g, ax, mesh, u, spin: 0, pos: V3(), base: size(w), k: 1 };
  if (w.atm && !flatView) {
    b.halo = new THREE.Mesh(pebble, mat(HALO_VS, HALO_FS, u, { ...glow, side: THREE.BackSide }));
    b.halo.scale.setScalar(1.3);
    g.add(b.halo);
  }
  if (w.ringed) {
    b.ring = new THREE.Mesh(
      new THREE.RingGeometry(w.ringed === 2 ? 1.6 : 1.2, 2.3, 160, 1),
      mat(RING_VS, RING_FS, u, {
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        defines: { ...def },
      }),
    );
    b.ring.rotation.x = -Math.PI / 2;
    ax.add(b.ring);
  }
  if (w.id === 'sun' && !flatView) {
    b.corona = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      mat(
        QUAD_VS.replace('vec4(position.xy,0.,1.)', 'projectionMatrix*modelViewMatrix*vec4(position,1.)'),
        CORONA_FS,
        { time: clock },
        glow,
      ),
    );
    scene.add(b.corona);
  }
  if (!flatView) {
    const arr = [...w.layers],
      cu = {
        lr: { value: Array.from({ length: 6 }, (_, i) => arr[i]?.[1] || 0) },
        lc: { value: Array.from({ length: 6 }, (_, i) => col(arr[i]?.[2] || '#000')) },
        n: { value: arr.length },
        hi: { value: -1 },
        time: clock,
        seed: { value: w.km % 17 },
      };
    b.cut = [1, 0.74].map((s) => {
      const c = new THREE.Mesh(
        new THREE.CircleGeometry(1, 72, -Math.PI / 2, Math.PI),
        mat(CUT_VS, CUT_FS, { ...cu, shade: { value: s } }, { side: THREE.DoubleSide }),
      );
      c.scale.y = w.obl || 1;
      c.visible = false;
      ax.add(c);
      return c;
    });
    b.cu = cu;
  }
  return b;
}

let paintSky = null;
if (R3) {
  R3.setClearColor(0x08090b, 1);
  R3.autoClear = false;
  const sky = new THREE.Mesh(
    pebble,
    mat(
      'varying vec3 vO;void main(){vO=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      SKY_FS,
      {},
      { side: THREE.BackSide, depthWrite: false },
    ),
  );

  const cube = new THREE.WebGLCubeRenderTarget(small ? 512 : 1024),
    sc = new THREE.Scene();
  sky.scale.setScalar(50);
  sc.add(sky);
  paintSky = () => {
    new THREE.CubeCamera(0.1, 100, cube).update(R3, sc);
    scene.background = cube.texture;
  };

  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647,
    N = 2600,
    P = [],
    Z = [],
    C = [];
  for (let i = 0; i < N; i++) {
    const z = rnd() * 2 - 1,
      a = rnd() * TAU,
      r = Math.sqrt(1 - z * z);
    P.push(1400 * r * Math.cos(a), 1400 * z, 1400 * r * Math.sin(a));
    const b = Math.pow(rnd(), 5);
    Z.push(1.3 + 3 * b);
    const t = rnd(),
      l = 0.35 + 0.65 * b;
    C.push(l * (t < 0.3 ? 0.78 : 1), l * (t < 0.3 ? 0.85 : t > 0.8 ? 0.82 : 0.95), l * (t > 0.8 ? 0.68 : 1));
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  sg.setAttribute('sz', new THREE.Float32BufferAttribute(Z, 1));
  sg.setAttribute('tint', new THREE.Float32BufferAttribute(C, 3));
  scene.add(new THREE.Points(sg, mat(POINT_VS, POINT_FS, { px, a: { value: 1 } }, glow)));

  const O = [],
    add = (n, a, b, h) => {
      for (let i = 0; i < n; i++)
        O.push(a + ((b - a) * (rnd() + rnd())) / 2, rnd() * TAU, (rnd() + rnd() - 1) * h, rnd());
    };
  add(2600, 2.1, 3.35, 0.1);
  add(2200, 36, 49, 0.13);
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((O.length / 4) * 3), 3));
  bg.setAttribute('o', new THREE.Float32BufferAttribute(O, 4));
  const belt = new THREE.Points(
    bg,
    mat(BELT_VS, POINT_FS, { px, m: m01, days, a: { value: 0.8 } }, { transparent: true, depthWrite: false }),
  );
  belt.frustumCulled = false;
  scene.add(belt);

  for (const w of WORLDS) {
    const b = (bodies[w.id] = makeBody(w));
    scene.add(b.g);
    if (w.el) {
      const n = 361,
        g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute(
        't',
        new THREE.Float32BufferAttribute(
          Array.from({ length: n }, (_, i) => i / (n - 1)),
          1,
        ),
      );
      const line = new THREE.Line(
        g,
        mat(
          'attribute float t;varying float vT;void main(){vT=t;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          'precision highp float;varying float vT;uniform float at,a;uniform vec3 c;void main(){float d=fract(at-vT);gl_FragColor=vec4(c,a*(.13+.75*pow(1.-d,5.)));}',
          { at: { value: 0 }, a: { value: 1 }, c: { value: V3(0.8, 0.84, 0.9) } },
          { transparent: true, depthWrite: false },
        ),
      );
      line.frustumCulled = false;
      scene.add(line);
      orbits.push({ w, line, m: -1 });
    }
    for (const [name, r, d, c, per] of w.moons || []) {
      const u = {
        ...makeBody({ id: name, tilt: 0, km: 1, layers: [] }, true).u,
        ortho: { value: 0 },
        bump: { value: 1.6 },
        texel: { value: new THREE.Vector2(1 / 512, 1 / 256) },
      };
      const me = new THREE.Mesh(
        pebble,
        mat(
          PLANET_VS,
          PLANET_FS,
          { ...u, tint: { value: col(c).multiplyScalar(1.25) } },
          { defines: { TINT: 1 } },
        ),
      );
      me.scale.setScalar(Math.max(Math.min(((1737.4 * r) / w.mr) * 1.5, 0.4), 0.022));
      b.g.add(me);
      moons.push({ b, me, name, d, per, u });
    }
  }
}
const pulseRing =
  R3 &&
  new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 200 }, (_, i) => V3(Math.cos((i / 200) * TAU), 0, Math.sin((i / 200) * TAU))),
    ),
    new THREE.LineBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: 0.55 }),
  );
if (R3) {
  pulseRing.visible = false;
  pulseRing.frustumCulled = false;
  scene.add(pulseRing);
}

const TW = small ? 1024 : 2048;
const land = document.createElement('canvas'),
  lights = document.createElement('canvas');
land.width = lights.width = 2048;
land.height = lights.height = 1024;
const maskT = new THREE.CanvasTexture(land),
  cityT = new THREE.CanvasTexture(lights);
{
  const g = lights.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 2048, 1024);
  let s = 11;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const [la, lo] of CITIES)
    for (let i = 0; i < 46; i++) {
      const r = Math.pow(rnd(), 2.2) * 30,
        a = rnd() * TAU,
        z = i ? 1 + rnd() * 1.6 : 4;
      g.fillStyle = `rgba(255,255,255,${i ? 0.55 - r * 0.012 : 1})`;
      g.beginPath();
      g.arc(
        ((lo + 180) / 360) * 2048 + (Math.cos(a) * r * (i ? 1 : 0)) / Math.cos(la * RAD),
        ((90 - la) / 180) * 1024 + Math.sin(a) * r * (i ? 1 : 0),
        z,
        0,
        TAU,
      );
      g.fill();
    }
  const q = land.getContext('2d');
  q.fillStyle = '#000';
  q.fillRect(0, 0, 2048, 1024);
}
const brushes = {};
function brush(kind) {
  if (brushes[kind]) return brushes[kind];
  const m = mat(
      QUAD_VS,
      BAKE(kind),
      { mask: { value: maskT }, city: { value: cityT } },
      { depthTest: false, depthWrite: false },
    ),
    sc = new THREE.Scene(),
    me = new THREE.Mesh(quad, m);
  me.frustumCulled = false;
  sc.add(me);
  return (brushes[kind] = sc);
}

async function bake(kind, w, rows = 1) {
  const byte =
    !R3.capabilities.isWebGL2 ||
    (!R3.extensions.has('EXT_color_buffer_float') && !R3.extensions.has('EXT_color_buffer_half_float'));
  const t = new THREE.WebGLRenderTarget(w, w / 2, {
    type: byte ? THREE.UnsignedByteType : THREE.HalfFloatType,
    wrapS: THREE.RepeatWrapping,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: rows === 1,
    depthBuffer: false,
    anisotropy: R3.capabilities.getMaxAnisotropy(),
  });
  t.scissorTest = true;
  for (let i = 0; i < rows; i++) {
    if (i) await frame();
    t.scissor.set(0, ((w / 2) * i) / rows, w, w / 2 / rows);
    if (i === rows - 1) t.texture.generateMipmaps = true;
    R3.setRenderTarget(t);
    R3.render(brush(kind), flat);
    R3.setRenderTarget(null);
  }
  const was = tex[kind];
  tex[kind] = t;
  if (was) setTimeout(() => was.dispose(), 4000);
  return t.texture;
}
const kindsOf = (id) =>
  id === 'sun'
    ? []
    : id === 'earth'
      ? ['earth', 'earthExtra']
      : id === 'venus'
        ? ['venus', 'venusRadar']
        : [id];
const dressUp = (id) => {
  if (id === 'earth') {
    wear('earth', 'earthExtra', 'extra');
    wear('earth', 'earth');
  } else if (id !== 'sun') wear(id, id);
};
const fine = {};
let queue = Promise.resolve();
function refine(...ids) {
  if (!R3) return;
  for (const id of ids)
    if (!fine[id]) {
      fine[id] = 1;
      queue = queue.then(async () => {
        for (const k of kindsOf(id)) {
          await bake(k, TW, 32);
          dressUp(id);
        }
        fine[id] = 2;
      });
    }
}

function wear(id, kind, slot = 'map') {
  const u = bodies[id].u,
    next = tex[kind].texture;
  if (slot === 'map' && u.map.value !== next) {
    u.map0.value = u.map.value || next;
    u.mf.value = 0;
  }
  u[slot].value = next;
  u.texel.value.set(1 / tex[kind].width, 1 / tex[kind].height);
}
let geoFailed = false;
const geography = new Promise((done) => {
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/plotly.js@2.35.2/dist/plotly-geo-assets.js';
  s.async = true;
  s.onload = () => {
    try {
      const t = window.PlotlyGeoAssets.topojson.world_110m,
        { scale, translate } = t.transform;
      const arcs = t.arcs.map((a) => {
        let x = 0,
          y = 0;
        return a.map((p) => [(x += p[0]) * scale[0] + translate[0], (y += p[1]) * scale[1] + translate[1]]);
      });
      const g = land.getContext('2d');
      g.fillStyle = '#fff';
      const points = (r) => {
        const out = [];
        let turn = 0,
          was = null;
        for (const i of r) {
          const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i];
          for (const [lo, la] of a) {
            if (was !== null && Math.abs(lo - was) > 180 && Math.abs(la) < 89) turn += lo < was ? 360 : -360;
            was = lo;
            out.push([lo + turn, la]);
          }
        }
        return out;
      };
      const poly = (p) => {
        const rings = p.map(points);
        for (const off of [-360, 0, 360]) {
          g.beginPath();
          for (const r of rings) {
            r.forEach(([lo, la], i) =>
              g[i ? 'lineTo' : 'moveTo'](((lo + off + 180) / 360) * 2048, ((90 - la) / 180) * 1024),
            );
            g.closePath();
          }
          g.fill('evenodd');
        }
      };
      const walk = (o) =>
        o.type === 'GeometryCollection'
          ? o.geometries.forEach(walk)
          : o.type === 'Polygon'
            ? poly(o.arcs)
            : o.type === 'MultiPolygon' && o.arcs.forEach(poly);
      walk(t.objects.land);
      maskT.needsUpdate = true;
      delete window.PlotlyGeoAssets;
      done(true);
    } catch {
      done(false);
    }
  };
  s.onerror = () => done(false);
  if (R3) document.head.append(s);
  else done(false);
});
const frame = () =>
  new Promise((r) => {
    let ok = false;
    const go = () => {
      if (!ok) {
        ok = true;
        r();
      }
    };
    requestAnimationFrame(go);
    setTimeout(go, 120);
  });
async function paintAll() {
  const ids = WORLDS.slice(1).map((w) => w.id),
    all = ['rock', ...ids.flatMap(kindsOf)],
    load = (t) => ($('#load').textContent = t);
  load('Mixing colours');
  R3.debug.checkShaderErrors = false;
  await frame();
  all.forEach(brush);
  await warm((a, b) => load(`Mixing colours, ${a} of ${b}`));
  paintSky();
  await frame();
  R3.compile(scene, cam);
  await frame();
  await bake('rock', 512);
  for (const m of moons) m.u.map.value = m.u.map0.value = tex.rock.texture;
  for (const [i, id] of ids.entries()) {
    load(`Painting ${id === 'moon' ? 'the Moon' : byId[id].name}, ${i + 1} of ${ids.length}`);
    await frame();
    for (const k of kindsOf(id)) await bake(k, 512);
    dressUp(id);
  }
  const coast = async (ok) => {
    if (!ok) {
      geoFailed = true;
      return;
    }
    for (const k of kindsOf('earth')) await bake(k, fine.earth ? TW : 512, fine.earth ? 32 : 1);
    dressUp('earth');
  };
  const ok = await Promise.race([geography, new Promise((r) => setTimeout(() => r(null), 4000))]);
  if (ok === null)
    geography.then((late) => {
      queue = queue
        .then(() => coast(late))
        .then(() => {
          if (S.mode === 'world' && S.id === 'earth') tellStory();
        });
    });
  else await coast(ok);
}

const C0 = { t: V3(), x: 0.5, y: 0.5, th: 0.9, ph: 0.3, d: 60, roll: 0 },
  user = { th: 0.9, ph: 0.52, d: 232 },
  mouse = { x: 0, y: 0, sx: 0, sy: 0 };
let flight = null;
const dirOf = (th, ph) => V3(Math.cos(ph) * Math.cos(th), Math.sin(ph), Math.cos(ph) * Math.sin(th));
const narrow = () => W <= 860;
const fit = (R, r) => R * Math.sqrt(1 + Math.pow(H / 2 / TAN / r, 2));
const sunward = (b) => (b.w.id === 'sun' ? 1 : Math.atan2(-b.pos.z, -b.pos.x));
function axialAz(b, dir) {
  const v = dir.clone().applyQuaternion(b.ax.getWorldQuaternion(new THREE.Quaternion()).invert());
  return Math.atan2(-v.z, v.x);
}
const showAll = () => clamp(232 * Math.max(1, (1.45 * H) / W), 232, 560);
const origin = V3();

let lift = -0.03;
const dawnPose = { x: 0.5, y: 2, r: 1 };
function dawn() {
  const b = bodies.earth,
    f = H / 2 / TAN,
    r = 1.5 * Math.max(H, W * 0.6),
    edge = narrow() ? 0.6 : 0.655,
    d = fit(b.base, r),
    D = b.pos.length(),
    wide = Math.atan(r / f),
    up = S.rise * S.rise * (3 - 2 * S.rise);
  lift = mix(-0.032, 0.004, up) + 0.17 * S.prog;
  let turn = wide + lift;
  for (let i = 0; i < 6; i++) turn = wide + lift + Math.atan2(d * Math.sin(turn), D + d * Math.cos(turn));
  const th = sunward(b) + Math.PI - turn,
    at = th - 0.52,
    la = 25 * RAD,
    lo = (92 - clock.value * 0.3) * RAD;
  const v = V3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)),
    e = V3(-Math.sin(lo), 0, -Math.cos(lo)),
    p = dirOf(at, 0),
    q = V3(Math.sin(at), 0, -Math.cos(at));
  b.home ||= b.ax.quaternion.clone();
  b.spin = 0;
  b.ax.quaternion.setFromRotationMatrix(
    new THREE.Matrix4()
      .makeBasis(p, q, p.clone().cross(q))
      .multiply(new THREE.Matrix4().makeBasis(v, e, v.clone().cross(e)).transpose()),
  );
  Object.assign(dawnPose, { y: edge + r / H, r });
  return { t: b.g.position, x: 0.5, y: edge + r / H, th, ph: 0, d, roll: -Math.PI / 2, open: 0 };
}
function target() {
  if (S.mode === 'cover') return dawn();
  if (S.mode === 'world') return storyPose();
  return {
    t: origin,
    x: 0.5,
    y: narrow() ? 0.43 : 0.45,
    th: user.th,
    ph: user.ph,
    d: user.d,
    roll: 0,
    open: 0,
  };
}
function fly(time = 2.4) {
  flight = calm.matches ? null : { k: 0, time, from: { ...C0, t: C0.t.clone() } };
  if (!flight) S.cut = true;
}
function moveCamera(dt) {
  const g = target();
  if (!g) return;
  g.th = nearAngle(g.th, C0.th);
  if (flight) {
    flight.k = Math.min(1, flight.k + dt / flight.time);
    const f = flight.from,
      e = ease(flight.k);
    g.th = nearAngle(g.th, f.th);
    C0.t.lerpVectors(f.t, g.t, e);
    for (const k of ['x', 'y', 'th', 'ph', 'roll']) C0[k] = mix(f[k], g[k], e);
    C0.d = Math.exp(mix(Math.log(f.d), Math.log(g.d), e)) + Math.sin(Math.PI * e) * 0.5 * f.t.distanceTo(g.t);
    if (flight.k >= 1) flight = null;
  } else {
    const s = calm.matches || S.cut ? 1 : 1 - Math.exp(-dt * 6.5);
    S.cut = false;
    C0.t.copy(g.t);
    for (const k of ['x', 'y', 'th', 'ph', 'roll']) C0[k] += (g[k] - C0[k]) * s;
    C0.d = Math.exp(mix(Math.log(C0.d), Math.log(g.d), s));
  }
  S.openGoal = g.open;
  const s = 1 - Math.exp(-dt * 3);
  mouse.sx += (mouse.x - mouse.sx) * s;
  mouse.sy += (mouse.y - mouse.sy) * s;
  const m = calm.matches || S.mode === 'cover' ? 0 : 1;
  cam.aspect = W / H;
  cam.near = clamp(C0.d * 0.03, 0.01, 2);
  cam.far = 3200;
  cam.position
    .copy(dirOf(C0.th + mouse.sx * 0.05 * m, clamp(C0.ph + mouse.sy * 0.035 * m, -1.5, 1.5)))
    .multiplyScalar(C0.d)
    .add(C0.t);
  {
    const keep = bodies.sun.base * S.sunK * 1.75,
      n = cam.position.length();
    if (S.mode !== 'cover' && n < keep) cam.position.multiplyScalar(keep / Math.max(n, 0.001));
  }
  cam.up.set(0, 1, 0);
  cam.lookAt(C0.t);
  cam.rotateZ(C0.roll);
  cam.setViewOffset(W, H, W * (0.5 - C0.x), H * (0.5 - C0.y), W, H);
  cam.updateMatrixWorld();
}

function advance(dt) {
  if (S.mode === 'orbits' && S.play && !S.pulse && !S.drag && !flight) {
    S.jd += dt * S.speed;
    if (S.jd > HI) {
      S.jd = HI;
      playing(false);
    }
  }
  S.m = calm.matches
    ? S.mGoal
    : Math.abs(S.mGoal - S.m) < 0.001
      ? S.mGoal
      : S.m + (S.mGoal - S.m) * (1 - Math.exp(-dt * 3));
  m01.value = S.m;
  days.value = S.jd - 2451545;
  const T = CY();
  for (const b of Object.values(bodies))
    if (b.w.el) {
      const p = place(b.w.el, meanAt(b.w.el, T), T);
      b.au = p.length();
      b.pos.copy(spread(p));
    }
  if (bodies.moon) {
    const l = (218.316 + 13.176396 * (S.jd - 2451545)) * RAD;
    bodies.moon.pos
      .copy(bodies.earth.pos)
      .add(V3(Math.cos(l), 0.09 * Math.sin(l), -Math.sin(l)).multiplyScalar(3.6 * bodies.earth.base));
  }
  for (const o of orbits) {
    o.line.material.uniforms.at.value = meanAt(o.w.el, T) / TAU;
    if (o.m !== S.m) {
      o.m = S.m;
      const a = o.line.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const v = spread(place(o.w.el, (i / (a.count - 1)) * TAU, 0));
        a.setXYZ(i, v.x, v.y, v.z);
      }
      a.needsUpdate = true;
    }
    const near = S.mode === 'orbits' ? 1 : 0,
      u = o.line.material.uniforms.a;
    u.value += (near - u.value) * Math.min(1, dt * 3);
    o.line.visible = u.value > 0.01;
  }
}
const swapMap = (u, next) => {
  if (u.map.value === next) return;
  u.map0.value = u.map.value;
  u.map.value = next;
  u.mf.value = 0;
};
function dress(dt) {
  const q = new THREE.Quaternion(),
    focus = S.mode === 'world' ? S.id : S.mode === 'cover' ? 'earth' : null,
    soft = (r) => (calm.matches ? 1 : 1 - Math.exp(-dt * r));
  S.open += ((S.openGoal || 0) - S.open) * soft(5);
  S.sunK =
    S.mode === 'cover' ? 0.15 : flight && S.sunK < 1 ? Math.max(S.sunK, mix(0.15, 1, ease(flight.k))) : 1;
  for (const b of Object.values(bodies)) {
    const w = b.w,
      u = b.u,
      sunId = w.id === 'sun',
      here = focus === w.id,
      pair = here || (focus === 'moon' && w.id === 'earth') || (focus === 'earth' && w.id === 'moon');
    b.g.visible =
      !(here && S.mode === 'world' && seen.op > 0.985) && !(S.mode === 'cover' && w.id !== 'earth');
    if (b.home && S.mode !== 'cover') {
      if (here) b.ax.quaternion.copy(b.home);
      else b.ax.quaternion.slerp(b.home, soft(1.5));
    }
    if (w.id === 'earth') {
      u.k.value = mix(120, 34, clamp((S.sunK - 0.15) / 0.85, 0, 1));
      u.sparks.value = S.mode === 'cover' ? 1 : 0;
    }
    b.g.position.copy(b.pos);
    const shrunk = sunId ? mix(1, 0.05, S.m) : mix(1, 0.03, S.m),
      d = b.pos.distanceTo(cam.position),
      want = (sunId ? 13 : w.id === 'moon' ? 0 : 3.6 + 1.9 * b.base) * mix(1, 0.72, S.m),
      far = clamp((C0.d - 25) / 60, 0, 1);
    b.k =
      Math.max(shrunk, (far * want * d * TAN) / (H / 2) / b.base) *
      (pair || !focus ? 1 : mix(sunId ? 0.6 : 0.22, 1, far)) *
      (sunId ? S.sunK : 1);
    b.g.scale.setScalar(b.base * b.k);
    b.fling = (b.fling || 0) * Math.exp(-dt * 2.5);
    if (S.mode === 'cover' && here) {
    } else if (b.spinGoal != null) b.spin += (b.spinGoal - b.spin) * soft(3.4);
    else if (!calm.matches && !(here && S.open > 0.3)) b.spin += b.fling + dt * (focus ? 0.045 : 0.12);
    u.mf.value = calm.matches ? 1 : Math.min(1, u.mf.value + dt * 1.1);
    u.spin.value = b.mesh.rotation.y = b.spin;
    u.radius.value = b.base * b.k;
    u.center.value.copy(b.pos);
    if (!sunId) u.sun.value.copy(b.pos).multiplyScalar(-1).normalize();
    b.ax.getWorldQuaternion(q);
    u.axis.value.set(0, 1, 0).applyQuaternion(q);
    const op = here ? S.open : 0;
    u.open.value = op;
    u.fade.value = 1 - 0.8 * clamp(op, 0, 1);
    b.cu.hi.value = here && S.open > 0.5 ? S.hi : -1;
    b.cut.forEach((c, i) => {
      c.visible = op > 0.02;
      c.rotation.y = u.az0.value + ((i ? -1 : 1) * op) / 2;
    });
    if (w.id === 'venus' && tex.venusRadar) {
      const r = here && S.mode === 'world' && w.feats[S.feat]?.[4] === 'radar';
      swapMap(u, tex[r ? 'venusRadar' : 'venus'].texture);
      u.bump.value += ((r ? 2.2 : 0.8) - u.bump.value) * soft(2);
    }
    if (b.corona) {
      b.corona.position.copy(b.pos);
      b.corona.quaternion.copy(cam.quaternion);
      b.corona.scale.setScalar(b.base * b.k);
      b.corona.visible = op < 0.4 && S.mode !== 'cover';
    }
  }
  for (const m of moons) {
    const on = m.b.w.id === S.id && S.mode === 'world' && S.open < 0.3 && C0.d < 90;
    m.me.visible = on;
    if (!on) continue;
    const a = ((clock.value * 0.3) / Math.sqrt(Math.abs(m.per))) * Math.sign(m.per) + m.d * 2.4 + 1;
    m.me.position.copy(V3(Math.cos(a) * m.d, 0, -Math.sin(a) * m.d).applyQuaternion(m.b.ax.quaternion));
    m.u.sun.value.copy(m.b.u.sun.value);
  }
  pulseRing.visible = !!S.pulse;
  if (S.pulse) pulseRing.scale.setScalar(dist(S.pulse.min / 8.3168));
}

let tags = [];
function onRing(b, r) {
  const n = b.u.axis.value,
    c = cam.position.clone().sub(b.g.position).normalize(),
    side = c.clone().cross(n).normalize(),
    front = c.addScaledVector(n, -c.dot(n)).normalize();
  return b.g.position
    .clone()
    .addScaledVector(side.multiplyScalar(0.8).addScaledVector(front, 0.6), r * b.base * b.k);
}
function labels() {
  const box = $('#labels'),
    keep = tags;
  tags = [];
  if (!R3) return;
  for (const t of keep) {
    t.e.style.opacity = 0;
    setTimeout(() => t.e.remove(), 400);
  }
  const tag = (cls, text, at, href) => {
    const e = document.createElement(href ? 'a' : 'span');
    e.className = cls;
    e.textContent = text;
    e.style.opacity = 0;
    if (href) {
      e.href = href;
      e.tabIndex = -1;
    }
    box.append(e);
    tags.push({
      e,
      at,
      cls,
      on: false,
      wait: 0,
      quick: ['Mercury', 'Venus', 'Earth', 'Mars'].includes(text),
    });
  };
  if (S.mode === 'orbits')
    for (const id of [
      'sun',
      'jupiter',
      'saturn',
      'uranus',
      'neptune',
      'earth',
      'pluto',
      'mars',
      'venus',
      'mercury',
    ])
      tag('orb', byId[id].name, () => bodies[id].g.position, '#' + id);
  if (S.mode !== 'world') return;
  const b = bodies[S.id];
  if (S.st === 'numbers')
    for (const m of moons) if (m.b === b) tag('sat', m.name, () => m.me.getWorldPosition(V3()));
  if (S.st === 'place' && S.feat >= 0) {
    const [, la, lo, , f] = b.w.feats[S.feat],
      L = la * RAD,
      l = lo * RAD;
    tag('pin', '', () =>
      f === 'ring'
        ? onRing(b, 1.99)
        : b.mesh.localToWorld(V3(Math.cos(L) * Math.cos(l), Math.sin(L), -Math.cos(L) * Math.sin(l))),
    );
  }
  if (S.st === 'inside')
    b.w.layers.forEach(([n, r], i, A) => {
      if (i !== S.hi) return;
      const mid = i === A.length - 1 ? r * 0.3 : (r + A[i + 1][1]) / 2,
        an = mix(1.1, -0.6, i / Math.max(1, A.length - 1));
      tag('lay', n, () => {
        const az = b.u.az0.value + b.u.open.value / 2,
          x = Math.cos(an) * mid,
          y = Math.sin(an) * mid * (b.w.obl || 1);
        return b.ax.localToWorld(V3(Math.cos(az) * x, y, -Math.sin(az) * x));
      });
    });
}

function moveLabels(dt) {
  const seen = [];
  for (const t of tags) {
    const p = t.at().clone(),
      deep = p.distanceTo(cam.position),
      q = p.project(cam);
    let x = (q.x * 0.5 + 0.5) * W,
      y = (0.5 - q.y * 0.5) * H,
      ok = q.z < 1 && x > -60 && x < W + 20 && y > 0 && y < H;
    t.w ||= t.e.offsetWidth;
    if (t.cls === 'orb') {
      if (S.play && S.speed > 20 && t.quick) ok = false;
      x += 14;
      if (x + t.w > W) x -= t.w + 28;
      if (y > H - (narrow() ? 250 : 150) || y < 64) ok = false;
    }
    if (t.cls === 'lay') {
      ok = ok && S.open > 1.2;
      x = Math.min(x, W - t.w - 12);
    }
    if (t.cls === 'pin') ok = ok && !flight;
    if (t.cls === 'sat') {
      const c = bodies[S.id].g.position.clone(),
        far = c.distanceTo(cam.position),
        n = c.project(cam);
      if (deep > far && Math.hypot(((n.x - q.x) * W) / 2, ((n.y - q.y) * H) / 2) < pxR(bodies[S.id]))
        ok = false;
      x += 12;
      if (x < W * 0.5) ok = false;
    }
    if (ok && t.cls !== 'pin') {
      if (seen.some((b) => x < b[0] + b[2] + 6 && x + t.w + 6 > b[0] && Math.abs(y - b[1]) < 24)) ok = false;
      else if (t.on) seen.push([x, y, t.w]);
    }
    t.wait = ok ? t.wait + dt : 0;
    const on = ok && (t.on || t.wait > (t.cls === 'orb' ? 1.4 : 0.15));
    if (on !== t.on) {
      t.on = on;
      t.e.style.opacity = on ? 1 : 0;
      t.e.style.pointerEvents = on && t.cls === 'orb' ? 'auto' : 'none';
    }
    t.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translateY(-50%)`;
  }
}
const pxR = (b) => {
  const R = b.base * b.k,
    d = b.g.position.distanceTo(cam.position);
  return (R * (H / 2)) / TAN / Math.sqrt(Math.max(d * d - R * R, 1e-6));
};

const lens = {};
let lastY = 0;
function pass(fs, u) {
  const sc = new THREE.Scene(),
    m = new THREE.Mesh(quad, mat(QUAD_VS, fs, u, { depthTest: false, depthWrite: false }));
  m.frustumCulled = false;
  sc.add(m);
  return { sc, u };
}
function buildLens() {
  lens.bright = pass(BRIGHT_FS, { t: { value: null }, px: { value: new THREE.Vector2() } });
  lens.blur = pass(BLUR_FS, { t: { value: null }, px: { value: new THREE.Vector2() } });
  lens.out = pass(LENS_FS, {
    t: { value: null },
    b1: { value: null },
    b2: { value: null },
    seed: { value: 0 },
    flare: { value: new THREE.Vector4(0.5, 0.5, 0, 1) },
    limb: { value: new THREE.Vector4(0.5, -1, 1, 0) },
    speed: { value: 0 },
  });
}
function sizeLens() {
  const w = Math.max(2, Math.round(W * DPR)),
    h = Math.max(2, Math.round(H * DPR)),
    o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  for (const k of ['main', 'a', 'a2', 'b', 'b2']) lens[k]?.dispose();
  lens.main = R3.capabilities.isWebGL2
    ? new THREE.WebGLMultisampleRenderTarget(w, h, { minFilter: THREE.LinearFilter })
    : new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter });
  lens.main.samples = 4;
  for (const [k, n] of [
    ['a', 4],
    ['a2', 4],
    ['b', 14],
    ['b2', 14],
  ])
    lens[k] = new THREE.WebGLRenderTarget(Math.max(2, Math.round(w / n)), Math.max(2, Math.round(h / n)), o);
}
function shoot(sc, eye, dt) {
  const run = (p, to) => {
      R3.setRenderTarget(to);
      R3.render(p.sc, flat);
    },
    soften = (a, b) => {
      for (const [from, to, x, y] of [
        [a, b, 1 / a.width, 0],
        [b, a, 0, 1 / a.height],
      ]) {
        lens.blur.u.t.value = from.texture;
        lens.blur.u.px.value.set(x, y);
        run(lens.blur, to);
      }
    };
  R3.setRenderTarget(lens.main);
  R3.clear();
  R3.render(sc, eye);
  lens.bright.u.t.value = lens.main.texture;
  lens.bright.u.px.value.set(1 / lens.main.width, 1 / lens.main.height);
  run(lens.bright, lens.a);
  soften(lens.a, lens.a2);
  lens.bright.u.t.value = lens.a.texture;
  lens.bright.u.px.value.set(1 / lens.a.width, 1 / lens.a.height);
  lens.blur.u.t.value = lens.a.texture;
  lens.blur.u.px.value.set(1 / lens.a.width, 1 / lens.a.height);
  run(lens.blur, lens.b);
  soften(lens.b, lens.b2);
  soften(lens.b, lens.b2);
  const y = S.mode === 'world' ? story.scrollTop : 0,
    v = calm.matches ? 0 : clamp(Math.abs(y - lastY) / H / Math.max(dt, 0.008), 0, 2.4) * 0.0022;
  lastY = y;
  const u = lens.out.u;
  u.speed.value += (v - u.speed.value) * 0.2;
  {
    const s = bodies.sun.g.position.clone().project(cam),
      on = S.mode === 'cover' ? clamp((lift + 0.016) / 0.03, 0, 1) : 0;
    u.flare.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, mix(u.flare.value.z, on, 0.12), W / H);
    if (S.mode === 'cover') {
      const g = dawnPose;
      u.limb.value.set(g.x, 1 - g.y, g.r / H, 1);
    } else u.limb.value.w = 0;
  }
  u.t.value = lens.main.texture;
  u.b1.value = lens.a.texture;
  u.b2.value = lens.b.texture;
  u.seed.value = calm.matches ? 0 : Math.floor(clock.value * 12) % 40;
  run(lens.out, null);
}

let lean = 1,
  slow = 0,
  last = 0;
function sizeOnly() {
  DPR = Math.min(devicePixelRatio || 1, small ? 2 : 1.75) * lean;
  R3.setPixelRatio(DPR);
  R3.setSize(W, H, false);
  px.value = DPR;
  if (lens.out) sizeLens();
}
function resize() {
  const at = stopNow,
    w0 = W;
  W = innerWidth;
  H = innerHeight;
  if (R3) sizeOnly();
  drawRuler(true);
  user.d = Math.max(user.d, showAll());
  if (S.mode === 'world') {
    measure();
    if (at && w0 !== W) {
      const s = stops.find((x) => x.type === at.type && x.n === at.n);
      if (s) story.scrollTop = s.top;
    }
    S.cut = true;
  }
}
function tick(now) {
  const raw = (now - last) / 1000 || 0,
    dt = clamp(raw, 0, 0.05);
  last = now;
  if (S.mode === 'world') stepStory();
  if (!R3 || !lens.out) return;
  if (!calm.matches) clock.value += dt;
  if (S.mode !== 'cover' && !document.hidden) {
    slow = clamp(slow + (raw > 0.25 ? 0 : raw > 0.034 ? 1 : -1.5), 0, 60);
    if (slow >= 60 && lean > 0.6) {
      lean -= 0.2;
      slow = 0;
      sizeOnly();
    }
  }
  if (S.mode === 'sizes') {
    drawSizes(dt);
    return;
  }
  if (S.mode === 'cover') {
    if (!S.ready) return;
    stepCover(dt);
  }
  R3.setRenderTarget(null);
  R3.clear();
  advance(dt);
  moveCamera(dt);
  stepPhoto(dt);
  dress(dt);
  stepPulse(dt);
  shoot(scene, cam, dt);
  moveLabels(dt);
  if (S.mode === 'orbits') drawRuler();
  if (shotsDue && fine[shotsDue] === 2 && !flight) takeShots();
}

const the = (w) => (w.id === 'sun' || w.id === 'moon' ? 'the ' : '') + w.name;
const words = (t) =>
  t
    .split(' ')
    .map((x, i) => `<span class="w" style="--i:${i}">${x}</span>`)
    .join(' ');
const letters = (t) => [...t].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join('');
const story = $('#story'),
  chapters = $('#chapters');
let stops = [],
  stopNow = null;

const WIDE = {
  poster: [0.08, 1.02, 0.88, 1.2, 0.1, -0.36],
  numbers: [0.77, 0.55, 0.37, 0.62, 0.18, 0.06],
  place: [0.36, 0.53, 0.4, 0.74, 0.16, 0],
  inside: [0.33, 0.53, 0.39, 0.62, 0.3, 0],
  trips: [0.85, 0.23, 0.13, 0.52, 0.2, 0.1],
  next: [0.5, 0.25, 0.1, 1.0, 0.24, 0],
};
const TALL = {
  poster: [0.34, 0.3, 0.25, 1.05, 0.1, -0.3],
  numbers: [0.86, 0.2, 0.42, 0.62, 0.18, 0.06, 1],
  place: [0.5, 0.31, 0.37, 0.74, 0.16, 0, 1],
  inside: [0.5, 0.31, 0.37, 0.62, 0.3, 0, 1],
  trips: [0.8, 0.17, 0.17, 0.52, 0.2, 0.1, 1],
  next: [0.5, 0.3, 0.2, 1.0, 0.24, 0, 1],
};

const axisOf = (b) => {
  b.ax.updateWorldMatrix(true, false);
  return b.ax.getWorldQuaternion(new THREE.Quaternion());
};
function litPh(b, th, open) {
  const n = V3(0, 1, 0).applyQuaternion(axisOf(b)),
    lit = Math.sign(-n.dot(b.pos));
  let best = 9,
    ph = 0.3;
  for (let q = -0.8; q <= 0.8; q += 0.02) {
    const e = Math.abs(n.dot(dirOf(th, q)) * lit - open);
    if (e < best) {
      best = e;
      ph = q;
    }
  }
  return ph;
}
function poseOf(stop) {
  const b = bodies[S.id],
    w = b.w,
    n = narrow(),
    k = stop.type,
    ring = w.ringed === 1;
  let [x, y, r, dth, ph, roll, byW] = (n ? TALL : WIDE)[k];
  const pic = k === 'poster' && PHOTOS[w.id];
  if (pic) {
    const [X, Y, r0] = (n ? pic.tall : pic.wide)(W, H);
    [dth, roll] = pic.light;
    x = X / W;
    y = Y / H;
    r = r0 / H;
  }
  let th = sunward(b) + dth;
  if (ring && pic) ph = litPh(b, th, 0.3);
  else if (ring) {
    r *= { poster: n ? 0.33 : 0.46, trips: 0.8, next: 0.8 }[k] || 0.62;
    if (k === 'poster') {
      x = n ? 0.4 : 0.36;
      y = n ? 0.33 : 0.52;
      roll = -0.3;
    }
    ph = litPh(b, th, k === 'poster' ? 0.3 : 0.36);
  }
  if (k === 'place') {
    const [, la, lo, , flag] = w.feats[stop.n],
      L = la * RAD;
    if (flag !== 'ring') {
      const az = axialAz(b, dirOf(th, 0.1)),
        v = V3(Math.cos(L) * Math.cos(az), Math.sin(L), -Math.cos(L) * Math.sin(az)).applyQuaternion(
          axisOf(b),
        ),
        g = dirOf(th, 0.1).lerp(v, 0.72).normalize();
      stop.spin = az - lo * RAD;
      th = Math.atan2(g.z, g.x);
      ph = clamp(Math.asin(g.y), -1.4, 1.4);
      if (ring) r *= 1.35;
    }
    roll = stop.n % 2 ? 0.1 : -0.1;
  }
  return { x, y, d: fit(b.base, r * (byW ? W : H)), th, ph, roll, open: k === 'inside' ? 1.9 : 0 };
}
const nearAngle = (a, to) => a + TAU * Math.round((to - a) / TAU);
function storyPose() {
  if (!stops.length) return null;
  const y = story.scrollTop;
  let i = 0;
  while (i < stops.length - 1 && stops[i + 1].top <= y + 1) i++;
  const a = stops[i],
    b = stops[i + 1],
    hold = Math.max(0, a.h - H),
    past = y - a.top - hold,
    raw = b ? clamp((past / Math.max(1, b.top - a.top - hold) - 0.08) / 0.84, 0, 1) : 0,
    t = calm.matches ? Math.round(raw) : raw * raw * (3 - 2 * raw);
  const now = t > 0.5 ? b : a;
  if (now !== stopNow) arrive(now);
  const A = poseOf(a),
    B = b && t > 0 ? poseOf(b) : A;
  B.th = nearAngle(B.th, A.th);
  const P = { t: bodies[S.id].g.position };
  for (const k of ['x', 'y', 'th', 'ph', 'roll', 'open']) P[k] = mix(A[k], B[k], t);
  P.d = Math.exp(mix(Math.log(A.d), Math.log(B.d), t));
  return P;
}
function arrive(stop) {
  stopNow = stop;
  const b = bodies[S.id];
  S.st = stop.type;
  S.feat = stop.type === 'place' ? stop.n : -1;
  b.spinGoal = null;
  if (stop.type === 'place') {
    poseOf(stop);
    if (stop.spin !== undefined) b.spinGoal = nearAngle(stop.spin, b.spin);
  }
  for (const c of chapters.querySelectorAll('button')) {
    const on = c.dataset.to === stop.type;
    on ? c.setAttribute('aria-current', 'step') : c.removeAttribute('aria-current');
    if (on && narrow())
      chapters.scrollTo({
        left: c.offsetLeft - W / 2 + c.offsetWidth / 2,
        behavior: calm.matches ? 'auto' : 'smooth',
      });
  }
  labels();
}

const photo = $('#photo'),
  seen = { id: null, show: 0, op: 0 };
photo.onload = () => {
  seen.id = photo.dataset.id;
  story.classList.add('pictured');
};
function hangPhoto(id) {
  const pic = PHOTOS[id];
  story.classList.remove('pictured');
  seen.id = null;
  seen.show = seen.op = 0;
  photo.hidden = !pic;
  photo.style.opacity = 0;
  if (!pic) return photo.removeAttribute('src');
  photo.dataset.id = id;
  photo.width = pic.size[0];
  photo.height = pic.size[1];
  photo.alt = byId[id].name;
  photo.src = pic.src;
}
function stepPhoto(dt) {
  const pic = PHOTOS[S.id];
  if (S.mode !== 'world' || !pic || seen.id !== S.id) {
    seen.op = 0;
    return;
  }
  if (!flight || flight.k > 0.86) seen.show = calm.matches ? 1 : Math.min(1, seen.show + dt / 1.1);
  seen.op = seen.show * clamp(1.18 - (story.scrollTop / H) * 2.9, 0, 1);
  photo.style.opacity = seen.op.toFixed(3);
  photo.style.visibility = seen.op > 0 ? 'visible' : 'hidden';
  if (!seen.op) return;
  const b = bodies[S.id].base,
    r = H / 2 / TAN / Math.sqrt(Math.max(1e-6, (C0.d * C0.d) / b / b - 1)),
    s = r / pic.ball[2];
  photo.style.transform = `translate3d(${(C0.x * W - pic.ball[0] * s).toFixed(1)}px,${(C0.y * H - pic.ball[1] * s).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
}

const CHAPTERS = [
  ['numbers', 'Numbers'],
  ['place', 'Places'],
  ['inside', 'Inside'],
  ['trips', 'Missions'],
];
function tellStory() {
  const w = byId[S.id],
    next = WORLDS[(WORLDS.indexOf(w) + 1) % WORLDS.length],
    pic = PHOTOS[w.id];
  const frames = [0, 1]
    .map(
      (i) =>
        `<canvas width="270" height="450" role="img" aria-label="${w.name}, close view ${i + 1}"></canvas>`,
    )
    .join('');
  document.documentElement.style.setProperty('--tint', w.tint);
  story.innerHTML = `
<section class="poster" data-stop="poster">
  <div class="copy">
    <h2 aria-label="${w.name}">${letters(w.name)}</h2><span lang="ja">${w.ja}</span>
    <p class="tell">${w.text}</p>
    <button id="down">Scroll to look closer<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M1 1 10 10 19 1"/></svg></button>
  </div>
  <figure class="shots"><figcaption>Close views</figcaption><div>${frames}</div></figure>${pic?.note ? `<p class="note">${pic.note}</p>` : ''}
</section>
<section class="numbers" data-stop="numbers"><h3>${words(w.head)}</h3><dl>${w.facts.map(([a, b], i) => `<div style="--i:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${w.feats.map(([n, , , t], i) => `<section class="place" data-stop="place" data-n="${i}"><div><h3>${words(n)}</h3><p>${t}</p>${w.id === 'earth' && geoFailed && !i ? '<p>The coastline file did not load, so this Earth has no land. Reload the page to try again.</p>' : ''}</div></section>`).join('')}
<section class="inside" data-stop="inside" style="--n:${w.layers.length}"><div class="pin"><div><h3>${words('Inside ' + the(w))}</h3><ol>${w.layers.map(([n, , c, t], i) => `<li><button data-layer="${i}"><i style="background:${c}"></i>${n}</button><p>${t}</p></li>`).join('')}</ol><small>Layer edges are approximate, and thin crusts are drawn thicker so you can see them.</small></div></div></section>
<section class="trips" data-stop="trips" style="--n:${w.trips.length}"><div class="pin"><h3>${words(w.id === 'earth' ? 'Seeing it from space' : 'Who has been there')}</h3><div class="track">${w.trips.map(([y, n, t]) => `<article><time>${y}</time><h4>${n}</h4><p>${t}</p></article>`).join('')}</div></div></section>
<section class="next" data-stop="next"><a href="#${next.id}"><span>${next.id === 'sun' ? 'Back to the start' : 'Next world'}</span><b>${next.name}</b></a><p><a href="#orbits">See all orbits</a></p></section>`;
  chapters.innerHTML = CHAPTERS.map(([k, t]) => `<button data-to="${k}">${t}</button>`).join('') + '<i></i>';
  story.scrollTop = 0;
  stopNow = null;
  hangPhoto(w.id);
  measure();
  if (R3) {
    const b = bodies[S.id],
      p = poseOf(stops.find((s) => s.type === 'inside'));
    b.u.az0.value = axialAz(b, dirOf(p.th, p.ph)) - 0.12;
    shotsDue = S.id;
  }
}
function measure() {
  stops = [...story.children]
    .filter((e) => e.dataset.stop)
    .map((e) => ({
      e,
      type: e.dataset.stop,
      n: +e.dataset.n || 0,
      top: e.offsetTop,
      h: e.offsetHeight,
      p: 9,
      track: e.querySelector('.track'),
    }));
}
const toStop = (k, extra = 0) => {
  const s = stops.find((x) => x.type === k);
  if (s) story.scrollTo({ top: s.top + extra, behavior: calm.matches ? 'auto' : 'smooth' });
};

function stepStory() {
  const y = story.scrollTop;
  for (const s of stops) {
    const hold = Math.max(0, s.h - H),
      p = clamp((y - clamp(y, s.top, s.top + hold)) / H, -1, 1),
      u = hold ? clamp((y - s.top) / hold, 0, 1) : 0;
    if (Math.abs(p - s.p) > 0.0005) {
      s.p = p;
      s.e.style.setProperty('--p', p.toFixed(4));
    }
    if (Math.abs(p) >= 1) continue;
    if (s.type === 'inside') {
      const n = byId[S.id].layers.length,
        hi = p < -0.35 ? -1 : Math.min(n - 1, Math.floor(u * n));
      if (hi !== S.hi) {
        S.hi = hi;
        s.e.querySelectorAll('li').forEach((x, i) => {
          x.classList.toggle('on', i === hi);
          x.firstChild.setAttribute('aria-expanded', i === hi);
        });
        labels();
      }
    }
    if (s.track && !calm.matches && getComputedStyle(s.track).display === 'flex')
      s.track.style.transform = `translate3d(${(-u * Math.max(0, s.track.scrollWidth - s.track.clientWidth)).toFixed(1)}px,0,0)`;
  }
  chapters.style.setProperty('--done', (y / Math.max(1, story.scrollHeight - H)).toFixed(4));
}

let shotsDue = null;
function takeShots() {
  const id = shotsDue,
    spots = story.querySelectorAll('.shots canvas');
  shotsDue = null;
  if (!spots.length || S.id !== id) return;
  const b = bodies[id],
    ring = b.w.ringed === 1,
    base = sunward(b),
    eye = new THREE.PerspectiveCamera(30, 0.6, b.base * 0.02, 3000),
    rt = new THREE.WebGLRenderTarget(540, 900, { minFilter: THREE.LinearFilter }),
    px4 = new Uint8Array(540 * 900 * 4);
  const views = ring
    ? [
        [0.5, null, 6.2, 0.5, 0.9],
        [1.25, null, 4.8, -0.55, -0.25],
      ]
    : [
        [0.35, 0.42, 3.0, 0.35, 0.62],
        [1.3, -0.22, 4.4, -0.55, -0.35],
      ];
  if (b.corona) b.corona.visible = false;
  b.g.visible = true;
  spots.forEach((c, i) => {
    const [dth, ph, far, roll, aside] = views[i],
      th = base + dth,
      dir = dirOf(th, ph ?? litPh(b, th, 0.3));
    eye.position.copy(b.g.position).addScaledVector(dir, far * b.base * b.k);
    eye.lookAt(b.g.position);
    eye.translateX(aside * b.base * b.k);
    eye.rotateZ(roll);
    eye.updateMatrixWorld(true);
    eye.updateProjectionMatrix();
    R3.setRenderTarget(rt);
    R3.clear();
    R3.render(scene, eye);
    R3.readRenderTargetPixels(rt, 0, 0, 540, 900, px4);
    R3.setRenderTarget(null);
    const g = c.getContext('2d'),
      im = g.createImageData(540, 900);
    for (let y = 0; y < 900; y++) im.data.set(px4.subarray((899 - y) * 2160, (900 - y) * 2160), y * 2160);
    for (let k = 3; k < im.data.length; k += 4) im.data[k] = 255;
    const t = document.createElement('canvas');
    t.width = 540;
    t.height = 900;
    t.getContext('2d').putImageData(im, 0, 0);
    g.imageSmoothingQuality = 'high';
    g.drawImage(t, 0, 0, 270, 450);
  });
  rt.dispose();
  spots[0].closest('.shots').classList.add('ready');
}

const num = (x, d = 1) =>
  x >= 100 ? Math.round(x).toLocaleString('en') : x >= 10 ? String(+x.toFixed(0)) : String(+x.toFixed(d));

story.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'down') toStop('numbers');
  if (b.dataset.layer) {
    const s = stops.find((x) => x.type === 'inside'),
      n = byId[S.id].layers.length;
    toStop('inside', ((s.h - H) * (+b.dataset.layer + 0.5)) / n);
  }
});
chapters.addEventListener('click', (e) => {
  const k = e.target.dataset?.to;
  if (k) toStop(k);
});
{
  let at = null;
  story.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button,a,input,p,h2,h3,li,dl') || !R3) return;
    at = e.clientX;
    story.setPointerCapture(e.pointerId);
  });
  story.addEventListener('pointermove', (e) => {
    if (at === null) return;
    const b = bodies[S.id],
      dx = e.clientX - at;
    at = e.clientX;
    b.spinGoal = null;
    b.spin += dx * 0.005;
    b.fling = dx * 0.005;
  });
  for (const k of ['pointerup', 'pointercancel']) story.addEventListener(k, () => (at = null));
}

function go(hash) {
  const h = (hash || '').replace('#', ''),
    known = byId[h] ? 'world' : ['orbits', 'sizes'].includes(h) ? h : null;
  if (!known) {
    if (S.mode !== 'cover') location.hash = 'orbits';
    return;
  }
  if ($('#menu').open) $('#menu').close();
  const was = S.mode;
  $('#cover').hidden = true;
  S.mode = known;
  document.body.dataset.mode = known;
  S.pulse = null;
  $('#pulse').hidden = true;
  if (known !== 'orbits') S.mGoal = 0;
  if (known === 'world') {
    S.id = h;
    S.hi = -1;
    S.feat = -1;
    S.st = 'poster';
    refine(h);
  }
  if (known !== 'world') hangPhoto(null);
  for (const [id, m] of [
    ['#orbits', 'orbits'],
    ['#story', 'world'],
    ['#chapters', 'world'],
    ['#sizes', 'sizes'],
  ])
    $(id).hidden = m !== known;
  for (const a of $$('header nav a,#menu a'))
    a.hash === '#' + (known === 'world' ? h : known)
      ? a.setAttribute('aria-current', 'page')
      : a.removeAttribute('aria-current');
  if (known === 'world') tellStory();
  labels();
  if (known === 'orbits') {
    user.th = was === 'world' ? C0.th : user.th;
    user.ph = 0.52;
    user.d = showAll();
    notes();
    drawRuler(true);
  }
  if (known === 'sizes') compare();
  if (known !== 'sizes') fly(was === 'cover' ? 4 : 2.6);
  document.title =
    (known === 'world' ? byId[h].name : { orbits: 'Orbits', sizes: 'Sizes' }[known]) +
    ' | Nyxora solar system explorer';
}

$('#menu ol').innerHTML = WORLDS.map(
  (w, i) =>
    `<li style="--i:${i};--c:${w.tint}"><a href="#${w.id}"><i style="--s:${(6 + 26 * Math.pow(w.mr / 695700, 0.33)).toFixed(1)}px"></i><b>${w.name}</b><span lang="ja">${w.ja}</span></a></li>`,
).join('');
$('#worlds').onclick = () => $('#menu').showModal();
$('#shut').onclick = () => $('#menu').close();
$('#menu').addEventListener('click', (e) => {
  if (e.target.closest('a')) $('#menu').close();
});

const dateBox = $('#date'),
  ruler = $('#ruler'),
  LO = jdOf(new Date(1800, 0, 2)),
  HI = jdOf(new Date(2050, 11, 30)),
  MON = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
const iso = (jd) => {
  const d = dateOf(jd),
    p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(d.getFullYear(), 4)}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
S.speed = 7;
function playing(on) {
  S.play = on;
  $('#play').classList.toggle('on', on);
  $('#play').setAttribute('aria-label', on ? 'Pause time' : 'Play time');
}
const setDay = (jd) => {
  S.jd = clamp(jd, LO, HI);
  playing(false);
};
$('#play').onclick = () => {
  if (!S.play && S.jd >= HI) S.jd = jdOf(new Date());
  playing(!S.play);
};
$('#today').onclick = () => {
  S.glide = jdOf(new Date());
  playing(false);
};
dateBox.onchange = () => {
  const [y, m, d] = dateBox.value.split('-').map(Number);
  if (y >= 1800 && y <= 2050) setDay(jdOf(new Date(y, m - 1, d, 12)));
};
for (const r of $$('[name=speed]'))
  r.onchange = () => {
    S.speed = +r.value;
    playing(true);
  };
for (const r of $$('[name=scale]'))
  r.onchange = () => {
    S.mGoal = +r.value;
    notes();
  };
$('#light').onclick = () => {
  if (S.glide) {
    S.jd = S.glide;
    S.glide = 0;
  }
  S.pulse = { min: 0, next: 0, hits: null };
  $('#pulse').hidden = false;
  $('#pw').textContent = 'Leaving the Sun';
};
function notes() {
  for (const r of $$('[name=scale]')) r.checked = +r.value === S.mGoal;
  $('#note').textContent = S.mGoal
    ? 'True distances. Planets are still drawn far too large: at this scale even the Sun would be too small to see.'
    : 'Real positions for this date. Distances are squeezed and planets enlarged so everything fits.';
}
let ruled = 0;
function drawRuler(force) {
  if (S.mode !== 'orbits') return;
  if (S.glide) {
    S.jd = mix(S.jd, S.glide, 0.12);
    if (Math.abs(S.jd - S.glide) < 0.3) {
      S.jd = S.glide;
      S.glide = 0;
    }
  }
  if (!force && Math.abs(S.jd - ruled) < 0.02) return;
  ruled = S.jd;
  const d = dateOf(S.jd),
    w = ruler.clientWidth,
    h = ruler.clientHeight,
    k = Math.min(2, devicePixelRatio || 1);
  if (ruler.width !== Math.round(w * k)) {
    ruler.width = Math.round(w * k);
    ruler.height = Math.round(h * k);
  }
  const day = $('#day'),
    mon = $('#mon');
  if (day.textContent !== String(d.getDate())) day.textContent = d.getDate();
  const my = `${MON[d.getMonth()]} ${d.getFullYear()}`;
  if (mon.textContent !== my) {
    mon.textContent = my;
    ruler.setAttribute('aria-valuetext', my);
    ruler.setAttribute('aria-valuenow', d.getFullYear());
  }
  if (document.activeElement !== dateBox) dateBox.value = iso(S.jd);
  const g = ruler.getContext('2d');
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  g.font = '400 14px Jost,sans-serif';
  g.textAlign = 'center';
  const n = Math.ceil(w / 34 / 2) + 1,
    y0 = d.getFullYear(),
    m0 = d.getMonth();
  for (let i = -n; i <= n; i++) {
    const t = new Date(y0, m0 + i, 1),
      x = w / 2 + ((jdOf(t) - S.jd) / 30.44) * 34,
      year = t.getMonth() === 0,
      a = Math.pow(Math.max(0, 1 - Math.abs(x - w / 2) / (w / 2)), 0.7);
    g.fillStyle = `rgba(244,242,239,${a * (year ? 1 : 0.5)})`;
    g.fillRect(x, 0, 1, year ? 20 : 10);
    if (year) g.fillText(t.getFullYear(), x, 37);
  }
  g.fillStyle = '#ffb45e';
  g.fillRect(w / 2 - 1, 0, 2, 26);
}
{
  let at = null,
    v = 0;
  ruler.addEventListener('pointerdown', (e) => {
    at = e.clientX;
    v = 0;
    S.drag = true;
    S.glide = 0;
    playing(false);
    ruler.setPointerCapture(e.pointerId);
  });
  ruler.addEventListener('pointermove', (e) => {
    if (at === null) return;
    v = (-(e.clientX - at) / 34) * 30.44;
    at = e.clientX;
    S.jd = clamp(S.jd + v, LO, HI);
  });
  for (const k of ['pointerup', 'pointercancel'])
    ruler.addEventListener(k, () => {
      if (at === null) return;
      at = null;
      S.drag = false;
      if (!calm.matches && Math.abs(v) > 3) S.glide = clamp(S.jd + v * 7, LO, HI);
    });
  ruler.addEventListener('keydown', (e) => {
    const n = { ArrowLeft: -7, ArrowRight: 7, PageDown: -365.25, PageUp: 365.25 }[e.key];
    if (n) {
      e.preventDefault();
      setDay(S.jd + n);
    }
  });
}
function stepPulse(dt) {
  const p = S.pulse;
  if (!p) return;
  if (!p.hits)
    p.hits = WORLDS.filter((w) => w.el)
      .map((w) => [w.name, bodies[w.id].au * 8.3168])
      .sort((a, b) => a[1] - b[1]);
  const end = p.hits[p.hits.length - 1][1];
  p.min += dt * (p.min < 14 ? 2.4 : p.min < 50 ? 9 : 26);
  const f = (m) =>
    m < 60
      ? `${Math.floor(m)} min ${String(Math.floor((m % 1) * 60)).padStart(2, '0')} s`
      : `${Math.floor(m / 60)} h ${String(Math.floor(m % 60)).padStart(2, '0')} min`;
  while (p.hits[p.next] && p.hits[p.next][1] <= p.min) {
    $('#pw').textContent = `Reached ${p.hits[p.next][0]} after ${f(p.hits[p.next][1])}`;
    p.next++;
  }
  $('#pt').textContent = f(Math.min(p.min, end));
  pulseRing.material.opacity = 0.55 * clamp((end * 1.2 - p.min) / (end * 0.2), 0, 1);
  if (p.min > end * 1.2) S.pulse = null;
}

{
  const pts = new Map();
  let gap = 0,
    moved = 0;
  const live = () => R3 && S.mode === 'orbits',
    zoom = (f) => {
      flight = null;
      user.d = clamp(user.d * f, 14, 620);
    },
    turn = (a, b) => {
      if (flight) {
        user.th = C0.th;
        user.ph = C0.ph;
        user.d = C0.d;
        flight = null;
      }
      user.th += a;
      user.ph = clamp(user.ph + b, -1.45, 1.45);
    };
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) moved = 0;
    gap = 0;
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId);
    if (!p || !live()) return;
    const dx = e.clientX - p[0],
      dy = e.clientY - p[1];
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved < 5) return;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()],
        g = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (gap) zoom(gap / g);
      gap = g;
      return;
    }
    turn(dx * 0.006, dy * 0.005);
  });
  const up = (e) => {
    if (pts.delete(e.pointerId) && e.type === 'pointerup' && moved < 5 && S.mode === 'orbits') {
      let hit = null,
        near = 1;
      for (const b of Object.values(bodies)) {
        if (b.w.id === 'moon') continue;
        const q = b.g.position.clone().project(cam),
          d =
            Math.hypot((q.x * 0.5 + 0.5) * W - e.clientX, (0.5 - q.y * 0.5) * H - e.clientY) /
            Math.max(pxR(b) + 4, 20);
        if (q.z < 1 && d < near) {
          near = d;
          hit = b;
        }
      }
      if (hit) location.hash = hit.w.id;
    }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (live()) zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016));
    },
    { passive: false },
  );
  canvas.addEventListener('keydown', (e) => {
    if (!live()) return;
    const t = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[
      e.key
    ];
    if (t) {
      e.preventDefault();
      turn(...t);
    }
    if (e.key === '+' || e.key === '=') zoom(0.85);
    if (e.key === '-') zoom(1.18);
  });
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse') {
        mouse.x = (e.clientX / W) * 2 - 1;
        mouse.y = (e.clientY / H) * 2 - 1;
      }
    },
    { passive: true },
  );
}

for (const [i, s] of ['#wa', '#wb'].entries()) {
  $(s).innerHTML = WORLDS.map((w) => `<option value="${w.id}">${w.name}</option>`).join('');
  $(s).onchange = (e) => {
    S.cmp[i] = e.target.value;
    compare();
  };
}
const span = (d) =>
    d < 2 ? num(d * 24) + ' hours' : d < 1000 ? num(d) + ' days' : num(d / 365.25) + ' years',
  shown = [];
function compare() {
  const [a, b] = S.cmp.map((i) => byId[i]);
  refine(a.id, b.id);
  $('#wa').value = a.id;
  $('#wb').value = b.id;
  const Cap = (s) => s[0].toUpperCase() + s.slice(1),
    [L, s] = a.mr >= b.mr ? [a, b] : [b, a],
    v = Math.pow(L.mr / s.mr, 3),
    kg = (10 * b.g) / a.g;
  const times =
    v < 1.95
      ? num(v, 2)
      : v < 10
        ? num(v)
        : v < 1e6
          ? 'about ' + (+v.toPrecision(v < 1000 ? 2 : 3)).toLocaleString('en')
          : 'about ' + num(v / 1e6) + ' million';
  $('#fit').textContent =
    a === b
      ? 'The same world, folded along the line. Pick another to compare.'
      : `${Cap(the(L))} has room for ${the(s)} ${times} times over.`;
  $('#pull').textContent =
    a === b
      ? ''
      : `What weighs 10 kg on ${the(a)} would weigh ${kg < 0.1 ? num(1000 * kg) + ' g' : num(kg) + ' kg'} on ${the(b)}.`;
  const mass = (w) =>
      (w.mass < 1 ? +w.mass.toPrecision(2) : num(w.mass)) + (w.mass === 1 ? ' Earth' : ' Earths'),
    rows = [
      ['Diameter', (w) => w.km.toLocaleString('en') + ' km'],
      ['Mass', mass],
      ['Gravity', (w) => w.g + ' m/s²'],
      ['Year', (w) => (w.year ? span(w.year) : 'none')],
    ];
  $('#stats').innerHTML = rows
    .map(
      ([n, f]) =>
        `<div><p><span>${n}, ${a.name}</span><b>${f(a)}</b></p><p><b>${f(b)}</b><span>${b.name}</span></p></div>`,
    )
    .join('');
  if (R3)
    for (const id of S.cmp)
      if (!cmpBodies[id]) {
        const c = (cmpBodies[id] = [0, 1].map(() => makeBody(byId[id], true)));
        c.forEach((x) => cmpScene.add(x.g));
      }
}
function drawSizes(dt) {
  const tall = narrow(),
    fold = tall ? H * 0.33 : H / 2,
    [a, b] = S.cmp.map((i) => byId[i]),
    big = Math.max(a.mr, b.mr),
    low = Math.min(a.mr, b.mr),
    ringed = S.cmp.includes('saturn'),
    room = tall ? H * (ringed ? 0.07 : 0.1) : H * (ringed ? 0.15 : 0.205),
    Rb = clamp((4 * big) / low, room, tall ? W * 0.5 : Math.min(H * 0.43, W * 0.22)),
    cx = tall ? W * 0.68 : W * 0.3;
  for (const c of Object.values(cmpBodies)) c.forEach((x) => (x.g.visible = false));
  ortho.left = 0;
  ortho.right = W;
  ortho.top = 0;
  ortho.bottom = -H;
  ortho.updateProjectionMatrix();
  S.cmp.forEach((id, i) => {
    const c = cmpBodies[id][i],
      src = bodies[id],
      to = Math.max((Rb * byId[id].mr) / big, 1.2),
      r = (shown[i] = calm.matches || !shown[i] ? to : mix(shown[i], to, 1 - Math.exp(-dt * 7))),
      u = c.u;
    c.g.visible = true;
    u.map.value = u.map0.value = src.u.map.value;
    u.extra.value = src.u.extra.value;
    u.texel.value.copy(src.u.texel.value);
    u.spin.value = c.mesh.rotation.y = 1.4 + clock.value * 0.03;
    c.g.scale.setScalar(r);
    c.ax.rotation.order = 'XYZ';
    c.ax.rotation.y = 0;
    c.ax.rotation.x = c.w.ringed === 1 ? 0.42 : 0;
    c.g.position.set(cx, -fold + (i ? -1 : 1) * (r * (c.w.obl || 1) + 2), 0);
    u.sun.value.set(0.62, 0.5, 0.62).normalize();
    u.radius.value = r;
    u.center.value.copy(c.g.position);
    c.g.updateMatrixWorld(true);
    u.axis.value.set(0, 1, 0).applyQuaternion(c.ax.getWorldQuaternion(new THREE.Quaternion()));
  });
  const tiny = $('#tiny'),
    rs = (Rb * low) / big,
    k = a.mr < b.mr ? 0 : 1;
  tiny.hidden = rs > 5;
  if (rs <= 5) {
    tiny.textContent = the(k ? b : a) + ', at the same scale';
    tiny.style.transform = `translate(${cx}px,${fold + (k ? 1 : -1) * (Math.max(rs, 1.2) + 2)}px)`;
  }
  shoot(cmpScene, ortho, dt);
}

$('#title').innerHTML = letters('NYXORA');
let next = '#orbits';
function stepCover(dt) {
  const c = $('#cover'),
    to = clamp(c.scrollTop / Math.max(1, c.scrollHeight - H), 0, 1);
  S.rise = calm.matches ? 1 : Math.min(1, S.rise + dt / 5.5);
  if (S.auto) S.prog = Math.min(1, S.prog + dt / 2.8);
  else S.prog += (to - S.prog) * (1 - Math.exp(-dt * 6));
  if (calm.matches && (S.auto || to > 0.5)) S.prog = 1;
  c.style.setProperty('--g', S.prog.toFixed(4));
  c.style.setProperty('--r', S.rise.toFixed(3));
  if (S.prog > 0.975) enterApp();
}
for (const [id, to] of [
  ['#enter', '#sun'],
  ['#skip', '#orbits'],
])
  $(id).onclick = () => {
    next = to;
    S.auto = true;
    if (!R3) enterApp();
  };
function enterApp() {
  if (S.mode !== 'cover') return;
  history.replaceState(null, '', next);
  go(next);
  (next === '#orbits' ? canvas : story).focus({ preventScroll: true });
}

addEventListener('resize', resize);
addEventListener('hashchange', () => go(location.hash));
(async () => {
  playing(S.play);
  notes();
  if (R3) {
    buildLens();
  }
  resize();
  const loop = (t) => {
    requestAnimationFrame(loop);
    tick(t);
  };
  requestAnimationFrame(loop);
  if (R3) {
    await frame();
    await paintAll();
    advance(0);
    dress(0);
  }
  $('#enter').disabled = $('#skip').disabled = false;
  S.ready = S.cut = true;
  document.body.classList.add('ready');
  $('#load').textContent = geoFailed ? 'The coastline file did not load, so Earth has no land today.' : '';
  refine('earth');
  if (location.hash.length > 1) go(location.hash);
})();
