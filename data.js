/* face = longitude shown first.
   Facts follow NASA planetary fact sheets. Moon counts and mission dates checked December 2026.
   km = equatorial diameter, mr = mean radius in km, au = average distance from the Sun,
   el = JPL approximate orbital elements [a, e, inclination, L, L per century, perihelion, per century, node, per century].
   layers = [name, outer radius as a fraction, colour, note]; feats = [name, lat, lon east, note]. */

const WORLDS = [
{id:'sun',ja:'太陽',tint:'#ffb45e',face:8,name:'Sun',lean:1,tilt:7.25,km:1391400,mr:695700,mass:333000,g:274,surf:0,soft:0,
 head:'Almost all of the solar system is this one star',
 text:'A star, and the only one in our solar system. It holds about 99.8 percent of all the mass here, and its light takes just over eight minutes to reach you.',
 facts:[['Diameter','1.39 million km'],['Surface','about 5,500 °C'],['Core','about 15 million °C'],['Turns once in','25 days at its equator'],['Age','about 4.6 billion years'],['Planets','8']],
 layers:[['Convective zone',1,'#f59a35','Hot gas rises, cools at the surface and sinks again, like water in a boiling pan.'],['Radiative zone',.7,'#ffc65c','So dense that light is absorbed and re-emitted over and over on its way out.'],['Core',.25,'#fff3cf','The only place fusion happens. About a quarter of the Sun\'s radius, and half its mass.']],
 feats:[['Sunspots',18,22,'Patches where strong magnetic fields hold back rising heat. They are about 2,000 °C cooler than their surroundings, so they look dark. Many are wider than Earth.'],['Granules',-4,-18,'The grainy texture is made of convection cells. Each is roughly 1,000 km across and lasts under 20 minutes.']],
 trips:[['1995','SOHO','Has watched the Sun from space ever since launch.'],['2018','Parker Solar Probe','Passed 6.1 million km from the surface in December 2024, the closest any spacecraft has come.'],['2020','Solar Orbiter','Took the first images of the Sun\'s south pole from outside the plane of the planets.']]},

{id:'mercury',ja:'水星',tint:'#c9b7a4',face:150,name:'Mercury',lean:3,tilt:.03,km:4879,mr:2439.7,mass:.0553,g:3.7,au:.387,surf:1,day:176,year:88,
 el:[.38709927,.20563593,7.00497902,252.2503235,149472.67411175,77.45779628,.16047689,48.33076593,-.12534081],
 head:'One day here lasts two of its years',
 text:'The smallest planet, and the closest to the Sun. One day here, from sunrise to sunrise, lasts 176 Earth days. Noon is hot enough to melt lead, and midnight falls to -180 °C.',
 facts:[['Diameter','4,879 km'],['Sunrise to sunrise','176 Earth days'],['Year','88 Earth days'],['Temperature','-180 to 430 °C'],['Moons','0'],['Sunlight takes','3.2 minutes']],
 layers:[['Crust',1,'#9a8c80','Old, cratered rock a few tens of kilometres thick.'],['Mantle',.97,'#a5562f','A thin rocky shell, only about 400 km deep.'],['Liquid outer core',.83,'#f0913a','Molten iron. The core as a whole reaches 83 percent of the way to the surface.'],['Solid inner core',.41,'#ffd98a','Solid iron, thought to be about 1,000 km in radius.']],
 feats:[['Caloris Basin',30.5,170,'An impact scar about 1,550 km wide. The shock was strong enough to scramble the ground on the opposite side of the planet.'],['Polar craters',85,60,'Some crater floors near the poles never see sunlight. Radar and MESSENGER found water ice in them, on the planet nearest the Sun.']],
 trips:[['1974','Mariner 10','First spacecraft to visit, with three flybys.'],['2011','MESSENGER','First to orbit. Mapped the whole planet over four years.'],['2026','BepiColombo','Entered orbit on 21 November 2026. Science is due to begin in 2027.']]},

{id:'venus',ja:'金星',tint:'#f0cf8e',face:20,name:'Venus',lean:1,tilt:177.4,km:12104,mr:6051.8,mass:.815,g:8.87,au:.723,surf:1,day:116.75,year:224.7,atm:'#f4d9a0',atmS:.55,soft:.22,
 el:[.72333566,.00677672,3.39467605,181.9790995,58517.81538729,131.60246718,.00268329,76.67984255,-.27769418],
 head:'The hottest planet is not the nearest one',
 text:'Almost the same size as Earth, but nothing like home. Thick air traps the Sun\'s heat and keeps the ground near 464 °C, day and night. It also spins backwards, so the Sun rises in the west.',
 facts:[['Diameter','12,104 km'],['Sunrise to sunrise','117 Earth days'],['Year','225 Earth days'],['Temperature','about 464 °C'],['Air pressure','92 times Earth\'s'],['Sunlight takes','6 minutes']],
 layers:[['Crust',1,'#c98a4a','Mostly volcanic basalt.'],['Mantle',.98,'#a8502a','Hot rock that feeds volcanoes. Some appear to be active today.'],['Core',.53,'#ffc15e','Iron. How much of it is liquid is still an open question.']],
 feats:[['Cloud tops',10,20,'Clouds of sulfuric acid circle the planet in about four days, far faster than the ground below turns.'],['Maxwell Montes',65,3,'The highest mountains on Venus, about 11 km tall. Only radar can see them through the clouds.','radar'],['Aphrodite Terra',-8,105,'A highland region roughly the size of Africa, stretched along the equator.','radar']],
 trips:[['1970','Venera 7','First craft to send data from the surface of another planet.'],['1990','Magellan','Mapped 98 percent of the surface by radar.'],['2015','Akatsuki','Studied the fast, high winds from orbit.']]},

{id:'earth',ja:'地球',tint:'#9fd0ff',face:12,name:'Earth',lean:2,tilt:23.4,km:12756,mr:6371,mass:1,g:9.81,au:1,surf:1,day:1,year:365.26,atm:'#7db8ff',atmS:.95,soft:.12,
 el:[1.00000261,.01671123,0,100.46457166,35999.37244981,102.93768193,.32327364,0,0],
 head:'The lean of this axis gives you summer and winter',
 text:'Our home, and the only place known to have life. Its axis leans by 23.4 degrees, and that lean gives us summer and winter. Water covers about 71 percent of the surface.',
 facts:[['Diameter','12,756 km'],['Sunrise to sunrise','24 hours'],['Year','365.26 days'],['Average temperature','about 15 °C'],['Moons','1'],['Sunlight takes','8.3 minutes']],
 layers:[['Crust',1,'#6f7f5a','From about 5 km thick under oceans to 70 km under mountains.'],['Upper mantle',.985,'#8f4326','Solid rock that creeps slowly enough to carry continents along.'],['Lower mantle',.895,'#b95a28','Denser rock, squeezed by the weight above.'],['Outer core',.546,'#f3982f','Liquid iron. Its motion makes Earth\'s magnetic field.'],['Inner core',.191,'#fff0b8','Solid iron, about as hot as the surface of the Sun.']],
 feats:[['Himalaya',29,85,'The highest range on Earth, pushed up as India drives into Asia. Everest still rises by a few millimetres each year.'],['Amazon basin',-4,-62,'The largest rainforest. Its trees return so much water to the air that they help make their own rain.'],['Sahara',23,10,'The largest hot desert. Between about 11,000 and 5,000 years ago it was green, with lakes and grassland.'],['Pacific Ocean',5,-160,'Covers about a third of the planet. From this side, Earth is nearly all water.']],
 trips:[['1968','Apollo 8','The crew photographed Earth rising over the Moon.'],['1972','Landsat','The longest continuous record of Earth\'s land from space.'],['2000','Space Station','People have lived in orbit without a break since November 2000.']]},

{id:'moon',ja:'月',tint:'#d5d6da',face:-4,name:'Moon',lean:1,tilt:6.7,km:3475,mr:1737.4,mass:.0123,g:1.62,au:1,surf:1,day:29.5,year:27.3,yearNote:'around Earth',
 head:'You only ever see one side of it from the ground',
 text:'Our nearest neighbour, about 384,400 km away. It turns once for every trip around Earth, so we always see the same side. Twelve people have walked on it.',
 facts:[['Diameter','3,475 km'],['Sunrise to sunrise','29.5 Earth days'],['Trip around Earth','27.3 days'],['Temperature','-173 to 127 °C'],['Distance from Earth','384,400 km'],['Light to Earth takes','1.3 seconds']],
 layers:[['Crust',1,'#a5a09a','About 40 km thick on average, and thicker on the far side.'],['Mantle',.972,'#7c5a45','Solid rock. Deep moonquakes start in its lower part.'],['Fluid outer core',.19,'#f0913a','Molten iron, about 330 km in radius.'],['Solid inner core',.14,'#ffe0a0','Iron, about 240 km in radius.']],
 feats:[['Sea of Tranquility',8.5,31,'A plain of dark lava, not water. Apollo 11 landed near its south-west edge on 20 July 1969.'],['Tycho',-43.3,-11.2,'A crater 85 km wide and about 108 million years old. Its bright rays reach across the near side.'],['Copernicus',9.6,-20,'A 93 km crater with terraced walls. Binoculars will show it.'],['Sea of Rains',33,-16,'Mare Imbrium, a basin over 1,100 km across, blasted out about 3.9 billion years ago and later filled with lava.']],
 trips:[['1969','Apollo 11','First people on the surface. Twelve walked there by 1972.'],['2024','Chang\'e 6','Brought back the first samples from the far side.'],['2026','Artemis II','Four people flew around the Moon in April, the first crew to go there since 1972.']]},

{id:'mars',ja:'火星',tint:'#f0936a',face:-88,name:'Mars',lean:2,tilt:25.2,km:6792,mr:3389.5,mass:.107,g:3.71,au:1.524,surf:1,day:1.027,year:687,atm:'#e8a27c',atmS:.42,soft:.06,
 el:[1.52371034,.0933941,1.84969142,-4.55343205,19140.30268499,-23.94362959,.44441088,49.55953891,-.29257343],
 head:'Rivers once ran across this cold desert',
 text:'A cold desert, coloured red by rust in its dust. Rivers and lakes covered parts of it more than three billion years ago. Today its water is ice, locked at the poles and under the ground.',
 facts:[['Diameter','6,792 km'],['Sunrise to sunrise','24 h 40 min'],['Year','687 Earth days'],['Temperature','-153 to 20 °C'],['Moons','2'],['Sunlight takes','12.7 minutes']],
 layers:[['Crust',1,'#b5633a','Roughly 50 km thick, measured by listening to marsquakes.'],['Mantle',.983,'#8a3f24','Rock, less stirred than Earth\'s.'],['Liquid core',.53,'#f0913a','Molten iron with lighter elements mixed in.'],['Inner core',.18,'#ffe0a0','A solid centre about 600 km in radius was reported in 2025 from quake data.']],
 feats:[['Olympus Mons',18.6,-133.8,'The tallest volcano known, about 22 km high and 600 km wide. Its slopes are so gentle that you could not see the edge from the top.'],['Valles Marineris',-8,-68,'A canyon system over 4,000 km long and up to 7 km deep. It would stretch across the United States.'],['Jezero Crater',18.4,77.5,'An ancient lake with a river delta. Perseverance landed here in 2021 to look for signs of past life.'],['North polar cap',86,0,'Water ice up to 3 km thick, with a frost of frozen carbon dioxide added each winter.']],
 trips:[['1976','Viking 1','First long-lasting lander on Mars.'],['2012','Curiosity','Found that Gale Crater once held a lake suitable for microbes.'],['2021','Perseverance','Collects rock cores. Its helicopter Ingenuity made the first powered flight on another planet.']]},

{id:'jupiter',ja:'木星',tint:'#eebc8c',face:-46,name:'Jupiter',lean:1,tilt:3.1,obl:.935,km:142984,mr:69911,mass:317.8,g:23.1,au:5.203,surf:0,day:.4135,year:4331,atm:'#f0cfa6',atmS:.35,soft:.05,
 el:[5.202887,.04838624,1.30439695,34.39644051,3034.74612775,14.72847983,.21252668,100.47390909,.20469106],
 head:'Heavier than every other planet put together, twice over',
 text:'The largest planet, about 2.5 times heavier than all the others put together. It has no ground to stand on, only gas that gets thicker as you sink. Its Great Red Spot is a storm wider than Earth.',
 facts:[['Diameter','142,984 km'],['Day','9 h 56 min'],['Year','11.9 Earth years'],['Cloud-top temperature','about -110 °C'],['Known moons','115'],['Sunlight takes','43 minutes']],
 layers:[['Molecular hydrogen',1,'#d9b48c','Clouds on top, then gas that slowly thickens into liquid.'],['Metallic hydrogen',.83,'#7f86a8','Squeezed so hard that hydrogen conducts electricity. This powers a huge magnetic field.'],['Diluted core',.45,'#d9793b','Juno showed that the core is spread out: rock and ice mixed with hydrogen, with no sharp edge.']],
 feats:[['Great Red Spot',-22,-60,'A storm wider than Earth, watched continuously since 1831. It has been shrinking for over a century.'],['White ovals',-33.5,20,'A chain of smaller storms known as the String of Pearls. They spin the opposite way to storms on Earth at the same latitude.'],['North equatorial belt',12,40,'Dark belts are where gas sinks. Bright zones are where it rises and forms ammonia clouds.']],
 trips:[['1979','Voyager 1 and 2','Found active volcanoes on Io and thin rings around Jupiter.'],['1995','Galileo','First to orbit. Dropped a probe into the clouds.'],['2016','Juno','Flies over the poles, where it found clusters of cyclones.'],['2030','Europa Clipper','Launched in 2024, due to arrive in 2030 to study an ocean moon.']],
 moons:[['Io',1.03,2.0,'#e6cf74',1.77],['Europa',.88,2.6,'#d8cdbd',3.55],['Ganymede',1.48,3.3,'#a59a8e',7.15],['Callisto',1.36,4.2,'#80756b',16.7]]},

{id:'saturn',ja:'土星',tint:'#ecd29a',face:0,name:'Saturn',lean:3,tilt:26.7,obl:.902,ringed:1,km:120536,mr:58232,mass:95.2,g:9,au:9.573,surf:0,day:.44,year:10747,atm:'#f1dca8',atmS:.35,soft:.05,
 el:[9.53667594,.05386179,2.48599187,49.95424423,1222.49362201,92.59887831,-.41897216,113.66242448,-.28867794],
 head:'Rings wider than two Earths are thinner than a tower block',
 text:'Famous for its rings, made of countless pieces of ice. Some are as small as sand and some are as big as a house. The main rings are huge across, yet mostly only about ten metres thick.',
 facts:[['Diameter','120,536 km'],['Day','10 h 33 min'],['Year','29.4 Earth years'],['Cloud-top temperature','about -140 °C'],['Known moons','293'],['Sunlight takes','80 minutes']],
 layers:[['Molecular hydrogen',1,'#dcc08a','Hydrogen and helium, gas at the top and liquid below.'],['Metallic hydrogen and fuzzy core',.6,'#8b8aa6','Ripples in the rings suggest a blurred core of rock, ice and metallic hydrogen out to about 60 percent of the radius.'],['Dense centre',.2,'#d9793b','Rock and ice are most concentrated here.']],
 feats:[['The hexagon',78,0,'A six-sided jet stream around the north pole. Each side is longer than Earth is wide.'],['Cassini Division',2,0,'The dark gap in the rings, 4,800 km wide. The pull of the moon Mimas keeps it nearly clear.','ring']],
 trips:[['1980','Voyager 1','Revealed thousands of narrow ringlets.'],['2004','Cassini','Orbited for 13 years and flew through the water plumes of Enceladus.'],['2005','Huygens','Landed on Titan, the most distant landing ever made.']],
 moons:[['Enceladus',.22,2.75,'#eef2f5',1.37],['Titan',1.48,3.7,'#d99a45',15.9]]},

{id:'uranus',ja:'天王星',tint:'#a9e6ea',face:0,name:'Uranus',lean:1,tilt:97.8,obl:.977,ringed:2,km:51118,mr:25362,mass:14.5,g:8.7,au:19.19,surf:0,day:.718,year:30589,atm:'#a9e2e8',atmS:.5,soft:.08,
 el:[19.18916464,.04725744,.77263783,313.23810451,428.48202785,170.9542763,.40805281,74.01692503,.04240589],
 head:'This planet rolls around the Sun on its side',
 text:'The planet that lies on its side, perhaps knocked over by a collision long ago. Each pole gets about 42 years of sunlight, then 42 years of darkness. Methane in its air gives it a pale blue-green colour.',
 facts:[['Diameter','51,118 km'],['Day','17 h 14 min'],['Year','84 Earth years'],['Cloud-top temperature','about -195 °C'],['Known moons','29'],['Sunlight takes','2 h 40 min']],
 layers:[['Hydrogen and helium',1,'#9fd3d8','The atmosphere, with methane clouds.'],['Icy mantle',.8,'#4a86a8','A hot, dense fluid of water, ammonia and methane. Scientists still call it ice.'],['Rocky core',.2,'#c9743a','Smaller than Earth.']],
 feats:[['Polar cap',75,0,'A bright haze that builds up over the pole as summer approaches.']],
 trips:[['1986','Voyager 2','The only spacecraft to visit. It found 10 new moons in one flyby.'],['2023','Webb telescope','Photographed the rings and the bright polar cap in infrared.']],
 moons:[['Titania',.45,3.0,'#b5aca4',8.7],['Miranda',.14,2.4,'#c5c5c8',1.41]]},

{id:'neptune',ja:'海王星',tint:'#93bdf5',face:14,name:'Neptune',lean:4,tilt:28.3,obl:.983,km:49528,mr:24622,mass:17.1,g:11,au:30.07,surf:0,day:.671,year:59800,atm:'#86b6f2',atmS:.6,soft:.08,
 el:[30.06992276,.00859048,1.77004347,-55.12002969,218.45945325,44.96476227,-.32241464,131.78422574,-.00508664],
 head:'Found with a pencil before anyone saw it',
 text:'The farthest planet from the Sun, and the windiest. Storms here blow faster than 2,000 km/h. Astronomers worked out where it had to be before anyone recognised it, and found it in 1846.',
 facts:[['Diameter','49,528 km'],['Day','16 h 7 min'],['Year','164 Earth years'],['Cloud-top temperature','about -200 °C'],['Known moons','16'],['Sunlight takes','4 h 10 min']],
 layers:[['Hydrogen and helium',1,'#7fb0e0','The atmosphere, with thin white clouds of methane ice.'],['Icy mantle',.82,'#3f6fa8','Hot, squeezed water, ammonia and methane. Diamonds may form and sink here.'],['Rocky core',.25,'#c9743a','About as massive as Earth.']],
 feats:[['Dark spot',-20,20,'Voyager 2 saw a storm the size of Earth in 1989. By 1994 it had vanished. Dark spots here come and go within years.'],['Its real colour',30,-30,'Famous photos made Neptune look deep blue because their contrast was raised. A 2024 study showed that it is pale, only slightly bluer than Uranus.']],
 trips:[['1989','Voyager 2','The only visit so far. It found geysers on the moon Triton.']],
 moons:[['Triton',.78,2.9,'#d9c9c4',-5.88]]},

{id:'pluto',ja:'冥王星',tint:'#e2c4a4',face:184,name:'Pluto',lean:1,tilt:119.5,km:2376,mr:1188.3,mass:.0022,g:.62,au:39.48,surf:1,day:6.39,year:90560,atm:'#8fb4e8',atmS:.35,soft:.02,
 el:[39.48211675,.2488273,17.14001206,238.92903833,145.20780515,224.06891629,-.04062942,110.30393684,-.01183482],
 head:'A dwarf planet with a heart of frozen nitrogen',
 text:'A small, icy world beyond Neptune. It was called a planet until 2006, when astronomers renamed it a dwarf planet. Its pale heart is a plain of frozen nitrogen.',
 facts:[['Diameter','2,376 km'],['Sunrise to sunrise','6.4 Earth days'],['Year','248 Earth years'],['Temperature','about -230 °C'],['Moons','5'],['Sunlight takes','5 h 28 min']],
 layers:[['Water ice shell',1,'#cbb9a3','As hard as rock at this temperature, with nitrogen and methane frost on top.'],['Possible ocean',.86,'#3f6f94','Liquid water may survive under the ice. The evidence is indirect.'],['Rocky core',.72,'#8a5a3c','Makes up most of Pluto\'s mass.']],
 feats:[['Sputnik Planitia',24,176,'The left half of the heart: a plain of nitrogen ice about 1,000 km wide. It churns slowly, so no craters survive on it.'],['Belton Regio',-6,128,'A dark, reddish region 3,000 km long, coloured by tar-like material that forms when sunlight breaks down methane.']],
 trips:[['2015','New Horizons','Flew past after a journey of nine and a half years. Everything we know up close comes from this one visit.']],
 moons:[['Charon',.35,4.3,'#a39a94',6.39]]}
];

/* Real city positions [lat, lon], used to place lights on Earth's night side. */
const CITIES = [[40.7,-74],[42.3,-71],[39,-77],[41.9,-87.6],[34,-118],[37.7,-122],[29.8,-95.4],[32.8,-97],[33.7,-84],[25.8,-80],[43.7,-79],[45.5,-73.6],[47.6,-122],[39.7,-105],[33.4,-112],[19.4,-99],[20.7,-103],[23.1,-82],[4.7,-74],[10.5,-67],[-12,-77],[-33.4,-70.7],[-34.6,-58.4],[-23.5,-46.6],[-22.9,-43.2],[-19.9,-44],[-12.9,-38.5],[-8,-35],[51.5,0],[53.5,-2.2],[48.9,2.3],[50.8,4.4],[52.4,4.9],[51.4,7],[52.5,13.4],[48.1,11.6],[45.5,9.2],[41.9,12.5],[40.8,14.3],[41.4,2.2],[40.4,-3.7],[38.7,-9.1],[52.2,21],[50.1,14.4],[47.5,19],[44.4,26.1],[50.4,30.5],[55.7,37.6],[59.9,30.3],[59.3,18],[41,29],[39.9,32.8],[38,23.7],[30,31.2],[31.2,30],[27,31.5],[32,34.8],[33.3,44.4],[35.7,51.4],[24.7,46.7],[25.2,55.3],[36.8,10.2],[33.6,-7.6],[36.7,3],[6.5,3.4],[5.6,-.2],[9,7.5],[-4.3,15.3],[-1.3,36.8],[9,38.7],[-26.2,28],[-33.9,18.4],[-29.9,31],[24.9,67],[31.5,74.3],[28.6,77.2],[26.8,81],[22.6,88.4],[23.8,90.4],[19,72.8],[17.4,78.5],[13,77.6],[13,80.2],[6.9,79.9],[16.8,96],[13.7,100.5],[21,105.8],[10.8,106.7],[3.1,101.7],[1.3,103.8],[-6.2,106.8],[-7.3,112.7],[14.6,121],[22.3,114],[23.1,113.3],[25,121.5],[31.2,121.5],[30.3,120],[32,118.8],[30.6,114.3],[29.6,106.5],[30.7,104],[34.3,109],[39.9,116.4],[39.1,117.2],[36,120],[41.8,123.4],[45.8,126.5],[37.5,127],[35.2,129],[35.7,139.7],[34.7,135.5],[35.2,137],[33.6,130.4],[43,141.3],[-33.9,151.2],[-37.8,145],[-27.5,153],[-32,115.9],[-34.9,138.6],[-36.8,174.8],[55,82.9],[56.8,60.6],[41.3,69.3],[43.2,76.9]];

/* One picture per world opens its story, then dissolves into the 3D world, which sits exactly behind it.
   To add one: put the file in photos/ and give its size, the world's circle inside it [x, y, radius] in picture pixels,
   where that circle sits on wide and tall screens [x, y, radius] in screen pixels, light = [degrees from the Sun line, horizon roll].
   Still to come: sun, moon, neptune, pluto. Those open straight on the 3D world. */
const PHOTOS = {
  mercury: { src: 'photos/mercury.jpg', size: [1200, 1350], ball: [600, 708, 520], wide: (w, h) => [.35 * w, .50 * h, .40 * h], tall: (w, h) => [.50 * w, .32 * h, .205 * h], light: [.2, 0], note: 'Colours strengthened to show rock types. NASA/JHUAPL/CIW' },
  venus: { src: 'photos/venus.jpg', size: [736, 905], ball: [387, 566, 231], wide: (w, h) => [.35 * w, .50 * h, .37 * h], tall: (w, h) => [.50 * w, .32 * h, .195 * h], light: [.6, 0], note: 'Artwork of the ground as radar maps it. By eye you would see only pale cloud.' },
  earth: { src: 'photos/earth.jpg', size: [1080, 1280], ball: [560, 1524, 1229], wide: (w, h) => [.50 * w, .36 * h + 1.40 * w, 1.40 * w], tall: (w, h) => [.45 * w, .24 * h + 1.02 * h, 1.02 * h], light: [1, -1.3], note: 'Artwork, not a photograph.' },
  mars: { src: 'photos/mars.jpg', size: [736, 1308], ball: [-18, 659, 590], wide: (w, h) => [-.07 * w, .52 * h, .98 * h], tall: (w, h) => [-.42 * w, .42 * h, .46 * h], light: [1.1, 0], note: 'Artwork. The real planet is a duller, dustier red.' },
  jupiter: { src: 'photos/jupiter.jpg', size: [736, 1097], ball: [367, 542, 322], wide: (w, h) => [.35 * w, .50 * h, .41 * h], tall: (w, h) => [.50 * w, .32 * h, .205 * h], light: [-.55, 0] },
  saturn: { src: 'photos/saturn.jpg', size: [737, 880], ball: [519, 455, 285], wide: (w, h) => [.44 * w, .50 * h, .47 * h], tall: (w, h) => [.62 * w, .28 * h, .22 * h], light: [-.95, 0] },
  uranus: { src: 'photos/uranus.jpg', size: [750, 694], ball: [565, 340, 290], wide: (w, h) => [.42 * w, .56 * h, .43 * h], tall: (w, h) => [.74 * w, .31 * h, .22 * h], light: [.8, -1.2], note: 'Fantasy artwork. The real Uranus is smooth and pale, and its rings are thin and dark.' }
};
