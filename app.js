const events = [
  { era: "Late 1960s–early 1970s", year: 1969, city: "Kingston, Jamaica", coords: [17.9712, -76.7936], title: "Sound-system culture and toasting", text: "Jamaican sound-system culture, dub engineering, selectors, and toasters helped shape the logic of DJ-led parties, bass pressure, microphone performance, and community dance spaces later echoed in Hip-Hop.", category: "Origins", tags: ["sound systems", "dub", "migration"], accent: "var(--gold)", color: "#facc15" },
  { era: "Early 1970s", year: 1971, city: "Bronx, New York City", coords: [40.8448, -73.8648], title: "Hip-Hop block parties emerge", text: "In the South Bronx, DJs, MCs, dancers, graffiti writers, and local communities created a culture around breakbeats, street parties, electricity from lampposts, and neighborhood creativity under urban neglect.", category: "Origins", tags: ["Bronx", "block parties", "community"], accent: "var(--gold)", color: "#facc15" },
  { era: "1973", year: 1973, city: "Bronx, New York City", coords: [40.8467, -73.9230], title: "DJ Kool Herc’s Back to School Jam", text: "Kool Herc’s party at 1520 Sedgwick Avenue is often used as a symbolic birth moment for Hip-Hop: extended breakbeats, dancers responding to percussion, and the DJ as central architect.", category: "Origins", tags: ["DJ Kool Herc", "breakbeats", "1520 Sedgwick"], accent: "var(--gold)", color: "#facc15" },
  { era: "1974–1976", year: 1975, city: "Bronx / Harlem, New York City", coords: [40.8116, -73.9465], title: "DJ techniques become an art form", text: "Grandmaster Flash, Afrika Bambaataa, Kool Herc, Grand Wizzard Theodore and others developed cutting, mixing, breakbeat looping, scratching, and battle logic that turned records into live instruments.", category: "Origins", tags: ["Grandmaster Flash", "Bambaataa", "scratching"], accent: "var(--gold)", color: "#facc15" },
  { era: "Mid-1970s", year: 1976, city: "Bronx, New York City", coords: [40.8448, -73.8648], title: "Zulu Nation forms", text: "Afrika Bambaataa’s Zulu Nation helped frame Hip-Hop as a culture with elements: DJing, MCing, breaking, graffiti, and knowledge, while promoting peace, unity, and community alternatives to street violence.", category: "Origins", tags: ["Zulu Nation", "culture", "knowledge"], accent: "var(--gold)", color: "#facc15" },
  { era: "1979", year: 1979, city: "Englewood, New Jersey / NYC", coords: [40.8929, -73.9726], title: "‘Rapper’s Delight’ reaches mass audiences", text: "The Sugarhill Gang’s commercial hit brought rap to radio, clubs, and record buyers far beyond the original block party circuit, opening a new industry phase for the form.", category: "Mainstream", tags: ["Sugarhill Gang", "radio", "commercial rap"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1982", year: 1982, city: "New York City", coords: [40.7128, -74.0060], title: "‘The Message’ and social realism", text: "Grandmaster Flash & The Furious Five turned rap toward urban crisis, poverty, surveillance, and psychological pressure, proving Hip-Hop could be documentary, poetic, and political.", category: "Mainstream", tags: ["The Message", "social realism", "politics"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1982–1984", year: 1983, city: "Los Angeles", coords: [34.0522, -118.2437], title: "West Coast electro-hop rises", text: "LA scenes around Uncle Jamm’s Army, The Egyptian Lover, and electro-funk parties built a futuristic West Coast sound rooted in drum machines, dance floors, and car culture.", category: "Regional", tags: ["electro", "LA", "dance"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1983–1984", year: 1984, city: "New York City / Global", coords: [40.7128, -74.0060], title: "Films spread Hip-Hop worldwide", text: "Films and documentaries such as Wild Style, Beat Street, Style Wars, and Breakin’ helped export breaking, graffiti, MCing, and DJing to Europe, Japan, Latin America, and beyond.", category: "Global", tags: ["film", "breaking", "graffiti"], accent: "var(--green)", color: "#6dff7d" },
  { era: "1984–1986", year: 1985, city: "Queens, New York City", coords: [40.7282, -73.7949], title: "Run-DMC changes the mainstream image", text: "Run-DMC stripped rap down to hard drums, Adidas, leather jackets, and rock crossover energy, making Hip-Hop commercially powerful without abandoning street identity.", category: "Mainstream", tags: ["Run-DMC", "Queens", "rap-rock"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1986", year: 1986, city: "Philadelphia", coords: [39.9526, -75.1652], title: "Schoolly D and gangsta rap foundations", text: "Philadelphia’s Schoolly D helped establish a raw street-rap template whose influence would echo strongly through West Coast gangsta rap and later hardcore rap styles.", category: "Regional", tags: ["Schoolly D", "street rap", "Philly"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1986–1988", year: 1987, city: "Long Island / New York City", coords: [40.7891, -73.1350], title: "Public Enemy and political rap", text: "Public Enemy transformed rap into a dense, confrontational media weapon: Black radical history, noise-collage production, anti-racist critique, and mass communication strategy.", category: "Mainstream", tags: ["Public Enemy", "political rap", "Bomb Squad"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1988", year: 1988, city: "Compton / Los Angeles", coords: [33.8958, -118.2201], title: "N.W.A and West Coast gangsta rap", text: "Straight Outta Compton forced global attention onto police violence, racialized containment, street economies, and the aggressive new image of West Coast rap.", category: "Regional", tags: ["N.W.A", "Compton", "police violence"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "Late 1980s", year: 1989, city: "Miami", coords: [25.7617, -80.1918], title: "Miami bass becomes a Southern force", text: "Bass-heavy, club-oriented rap from Miami created a distinct Southern dance identity built around low-end pressure, cars, parties, and regional independence.", category: "Regional", tags: ["Miami bass", "clubs", "Southern rap"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "Late 1980s–early 1990s", year: 1990, city: "Houston", coords: [29.7604, -95.3698], title: "Geto Boys and Southern street rap", text: "Houston became one of the earliest major Southern rap centers, with Geto Boys bringing horror, politics, street storytelling, and psychological darkness into national rap consciousness.", category: "Regional", tags: ["Geto Boys", "Houston", "Southern rap"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1989–1991", year: 1991, city: "NYC / New Jersey", coords: [40.7357, -74.1724], title: "Native Tongues expands rap language", text: "De La Soul, A Tribe Called Quest, Queen Latifah and others pushed jazz rap, Afrocentric style, playfulness, feminism, and alternative Black expression into the center of Hip-Hop debate.", category: "Mainstream", tags: ["Native Tongues", "jazz rap", "Afrocentric"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "Early 1990s", year: 1992, city: "Oakland / Bay Area", coords: [37.8044, -122.2712], title: "Bay Area independence and funk identity", text: "Too $hort, Digital Underground, and Bay Area scenes developed a funk-driven, independent, local-business approach that shaped later West Coast and hyphy culture.", category: "Regional", tags: ["Bay Area", "Too $hort", "independent"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1991–1993", year: 1993, city: "Los Angeles / Long Beach", coords: [33.7701, -118.1937], title: "G-funk becomes dominant", text: "Dr. Dre, Snoop Dogg, and Death Row turned P-Funk samples, smooth synths, heavy drums, and cinematic West Coast imagery into the dominant mainstream rap sound.", category: "Mainstream", tags: ["G-funk", "Dr. Dre", "Snoop Dogg"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1992–1994", year: 1994, city: "Atlanta", coords: [33.7490, -84.3880], title: "Atlanta begins its rise", text: "Organized Noize, OutKast, and Goodie Mob gave Atlanta a poetic, Southern, funk-rooted identity and opened the path for the city to become a future rap capital.", category: "Regional", tags: ["OutKast", "Goodie Mob", "Organized Noize"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1993–1995", year: 1995, city: "Staten Island / New York City", coords: [40.5795, -74.1502], title: "Wu-Tang Clan rewrites group strategy", text: "Wu-Tang mixed kung-fu mythology, street realism, dusty production, group branding, and solo-label deals, changing both rap aesthetics and business models.", category: "Mainstream", tags: ["Wu-Tang", "RZA", "independent strategy"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1994", year: 1995.1, city: "Queensbridge, New York City", coords: [40.7564, -73.9457], title: "Nas releases Illmatic", text: "Illmatic became a landmark of East Coast lyricism, dense urban storytelling, and producer collaboration, often treated as a benchmark for rap albums.", category: "Mainstream", tags: ["Nas", "Illmatic", "Queensbridge"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "1994–1997", year: 1996, city: "New York / Los Angeles", coords: [39.8283, -98.5795], title: "East Coast–West Coast rivalry", text: "A mix of media spectacle, label competition, regional pride, and real street tensions escalated into one of Hip-Hop’s most tragic periods, ending with the deaths of Tupac Shakur and The Notorious B.I.G.", category: "Mainstream", tags: ["Tupac", "Biggie", "media conflict"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "Mid-1990s", year: 1996.1, city: "Memphis", coords: [35.1495, -90.0490], title: "Dark underground tape rap", text: "Memphis artists built a lo-fi, sinister, cassette-driven underground sound that later influenced trap, phonk, horrorcore, and internet rap aesthetics.", category: "Regional", tags: ["Memphis", "tape culture", "phonk"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "Mid-1990s", year: 1996.2, city: "New Orleans", coords: [29.9511, -90.0715], title: "Bounce, No Limit, and Cash Money foundations", text: "New Orleans developed bounce music and powerful independent rap infrastructures through No Limit and Cash Money, blending dance, local slang, and business ambition.", category: "Regional", tags: ["bounce", "No Limit", "Cash Money"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "Late 1990s", year: 1998, city: "Atlanta / Houston / New Orleans / Memphis", coords: [32.5, -90.5], title: "The South becomes unavoidable", text: "Southern rap challenged New York and Los Angeles dominance, building its own labels, sounds, clubs, mixtapes, dances, and regional stars.", category: "Regional", tags: ["The South", "labels", "regional power"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "1998–2003", year: 2000, city: "Detroit", coords: [42.3314, -83.0458], title: "Detroit battle rap goes global", text: "Eminem’s rise brought worldwide attention to Detroit battle rap, while the city’s darker, industrial, and underground scenes continued shaping alternative rap histories.", category: "Mainstream", tags: ["Detroit", "battle rap", "Eminem"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "Early 2000s", year: 2002, city: "Atlanta", coords: [33.7490, -84.3880], title: "Crunk and trap foundations", text: "Lil Jon, T.I., Jeezy, Gucci Mane and others helped define the energy, street economy, synths, 808s, and club aggression that would evolve into global trap.", category: "Regional", tags: ["crunk", "trap", "808s"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "Early 2000s", year: 2003, city: "Houston", coords: [29.7604, -95.3698], title: "Chopped and screwed goes global", text: "DJ Screw’s slowed-down approach became a deep influence on rap, R&B, trap, cloud rap, and experimental music, changing how time, intoxication, and atmosphere sound in Hip-Hop.", category: "Regional", tags: ["DJ Screw", "slowed", "Houston"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "2003–2008", year: 2005, city: "Chicago", coords: [41.8781, -87.6298], title: "Kanye West reshapes mainstream rap", text: "Soul samples, vulnerability, fashion, art-school ambition, and pop maximalism helped shift the image of what a mainstream rapper could sound and look like.", category: "Mainstream", tags: ["Kanye West", "soul samples", "mainstream"], accent: "var(--pink)", color: "#ff3ea5" },
  { era: "Mid-2000s", year: 2006, city: "London", coords: [51.5072, -0.1276], title: "Grime emerges from pirate radio", text: "Built from UK garage, jungle, dancehall, MC clashes, and pirate radio, grime created a distinct British urban music language parallel to, but not identical with, American Hip-Hop.", category: "Global", tags: ["grime", "pirate radio", "UK garage"], accent: "var(--green)", color: "#6dff7d" },
  { era: "Late 2000s", year: 2009, city: "Internet / New Orleans / Toronto", coords: [43.6532, -79.3832], title: "Mixtape and blog era transforms distribution", text: "DatPiff, blogs, YouTube, MySpace, and file-sharing weakened label control and let artists build audiences through mixtapes, visuals, leaks, and online communities.", category: "Global", tags: ["mixtapes", "blogs", "online rap"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2010–2014", year: 2012, city: "Chicago", coords: [41.8781, -87.6298], title: "Drill emerges", text: "Chicago drill, with Chief Keef and many others, created a stark sound and visual language around youth, violence, surveillance, neighborhood conflict, and internet virality.", category: "Regional", tags: ["drill", "Chief Keef", "Chicago"], accent: "var(--cyan)", color: "#19e6ff" },
  { era: "2010s", year: 2015, city: "Atlanta", coords: [33.7490, -84.3880], title: "Trap becomes the dominant global rap sound", text: "Future, Migos, Young Thug, Metro Boomin, 808 Mafia and others made Atlanta the center of global rap production, flow innovation, ad-libs, and melodic street futurism.", category: "Global", tags: ["trap", "Atlanta", "global pop"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2010s", year: 2016, city: "Toronto", coords: [43.6532, -79.3832], title: "Melodic rap and atmospheric R&B dominance", text: "Toronto became a major center for atmospheric, emotionally cool, melodic rap and R&B, with Drake’s success pushing the city into the global Hip-Hop map.", category: "Global", tags: ["Toronto", "Drake", "melodic rap"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2010s", year: 2017, city: "Paris / Marseille / Brussels / London", coords: [48.8566, 2.3522], title: "European rap becomes dominant youth culture", text: "Francophone and European rap scenes grew around migration, suburbs, postcolonial identity, class pressure, local slang, drill, trap, and independent digital ecosystems.", category: "Global", tags: ["France", "Belgium", "Europe"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2012–2018", year: 2018, city: "SoundCloud / Internet scenes", coords: [37.7749, -122.4194], title: "Cloud rap, emo rap, and lo-fi internet scenes", text: "SoundCloud and other platforms created new stars outside traditional city-industry systems, blending punk, trap, anime, emo, lo-fi visuals, and bedroom production.", category: "Global", tags: ["SoundCloud", "cloud rap", "emo rap"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2016–2020s", year: 2020, city: "London / Brooklyn / Paris / Chicago", coords: [40.6782, -73.9442], title: "Drill goes international", text: "UK drill reshaped Chicago’s template with sliding bass, road rap, and local slang; Brooklyn drill then adapted UK sonics, while Paris and other cities made drill a global street-rap language.", category: "Global", tags: ["UK drill", "Brooklyn drill", "Paris drill"], accent: "var(--green)", color: "#6dff7d" },
  { era: "2020s", year: 2024, city: "Lagos / Paris / London / Atlanta / Seoul / São Paulo / Johannesburg", coords: [6.5244, 3.3792], title: "Hip-Hop becomes fully global", text: "Hip-Hop now fuses with Afrobeats, amapiano, reggaeton, baile funk, drill, grime, trap, K-pop, and local street cultures, becoming less one genre than a global method of urban expression.", category: "Global", tags: ["Afrobeats", "amapiano", "global rap"], accent: "var(--green)", color: "#6dff7d" }
];

const filters = ["All", "Origins", "Mainstream", "Regional", "Global"];
let activeFilter = "All";
let filteredEvents = [...events];
let selectedIndex = 0;
let playTimer = null;
let isPlaying = false;
let currentLang = "en";

const ui = {
  "en": {
    "htmlLang": "en",
    "heroKicker": "From block parties to global culture",
    "pageTitlePrefix": "Hip-Hop",
    "pageTitleAccent": "History Timeline",
    "introText": "A city-based interactive journey through Hip-Hop history: sound systems, Bronx block parties, DJ innovation, political rap, gangsta rap, Southern movements, grime, drill, trap, and global mutations.",
    "timelineTitle": "Chronological timeline",
    "timelineHint": "Scroll horizontally or use the player to explore history. Select a card to read more below.",
    "exploreTitle": "Explore",
    "searchPlaceholder": "Search city, artist, movement, sound...",
    "audioBoxTitle": "Audio example",
    "cityChainTitle": "City chain",
    "footerText": "Built as a GitHub Pages-ready chronological timeline. Edit <code>app.js</code> to add moments and audio references.",
    "audioSearch": "Listen / search ↗",
    "audioContext": "Context",
    "audioNoteDefault": "External listening reference appears here.",
    "filters": {
      "All": "All",
      "Origins": "Origins",
      "Mainstream": "Mainstream",
      "Regional": "Regional",
      "Global": "Global"
    },
    "legend": {
      "Origins": "Origins",
      "Mainstream": "Mainstream",
      "Regional": "Regional",
      "Global": "Global"
    },
    "emptyState": "No events match your search/filter.",
    "noResults": "No results",
    "noMatchingTitle": "No matching moments",
    "noMatchingText": "Try another search or category.",
    "loadingTimeline": "Loading timeline...",
    "playerPrev": "Previous moment",
    "playerPlay": "Play timeline",
    "playerPause": "Pause timeline",
    "playerNext": "Next moment",
    "loadingImage": "Loading image…",
    "imageCreditPrefix": "Image:",
    "imageCreditSuffix": "(via Wikipedia)",
    "fallbackSuffix": "stylized fallback artwork",
    "audioCardLabel": "Audio example"
  },
  "fr": {
    "htmlLang": "fr",
    "heroKicker": "Des block parties à une culture mondiale",
    "pageTitlePrefix": "Hip-Hop",
    "pageTitleAccent": "Histoire",
    "introText": "Un voyage interactif, ville par ville, dans l’histoire du Hip-Hop : sound systems, block parties du Bronx, innovation DJ, rap politique, gangsta rap, mouvements du Sud, grime, drill, trap et mutations globales.",
    "timelineTitle": "Chronologie",
    "timelineHint": "Faites défiler horizontalement ou utilisez le lecteur pour explorer l’histoire. Sélectionnez une carte pour lire davantage ci-dessous.",
    "exploreTitle": "Explorer",
    "searchPlaceholder": "Rechercher une ville, un artiste, un mouvement, un son…",
    "audioBoxTitle": "Exemple audio",
    "cityChainTitle": "Chaîne des villes",
    "footerText": "Chronologie prête pour GitHub Pages. Modifiez <code>app.js</code> pour ajouter des moments et des références audio.",
    "audioSearch": "Écouter / chercher ↗",
    "audioContext": "Contexte",
    "audioNoteDefault": "Une référence d’écoute externe apparaîtra ici.",
    "filters": {
      "All": "Tout",
      "Origins": "Origines",
      "Mainstream": "Grand public",
      "Regional": "Régional",
      "Global": "Global"
    },
    "legend": {
      "Origins": "Origines",
      "Mainstream": "Grand public",
      "Regional": "Régional",
      "Global": "Global"
    },
    "emptyState": "Aucun événement ne correspond à votre recherche/filtre.",
    "noResults": "Aucun résultat",
    "noMatchingTitle": "Aucun moment correspondant",
    "noMatchingText": "Essayez une autre recherche ou une autre catégorie.",
    "loadingTimeline": "Chargement de la chronologie…",
    "playerPrev": "Moment précédent",
    "playerPlay": "Lire la chronologie",
    "playerPause": "Mettre en pause la chronologie",
    "playerNext": "Moment suivant",
    "loadingImage": "Chargement de l’image…",
    "imageCreditPrefix": "Image :",
    "imageCreditSuffix": "(via Wikipédia)",
    "fallbackSuffix": "illustration de secours stylisée",
    "audioCardLabel": "Exemple audio"
  },
  "es": {
    "htmlLang": "es",
    "heroKicker": "De las block parties a una cultura global",
    "pageTitlePrefix": "Hip-Hop",
    "pageTitleAccent": "Historia",
    "introText": "Un recorrido interactivo, ciudad por ciudad, por la historia del Hip-Hop: sound systems, block parties del Bronx, innovación DJ, rap político, gangsta rap, movimientos del Sur, grime, drill, trap y mutaciones globales.",
    "timelineTitle": "Cronología",
    "timelineHint": "Desplázate horizontalmente o usa el reproductor para explorar la historia. Selecciona una tarjeta para leer más abajo.",
    "exploreTitle": "Explorar",
    "searchPlaceholder": "Buscar ciudad, artista, movimiento, sonido…",
    "audioBoxTitle": "Ejemplo de audio",
    "cityChainTitle": "Cadena de ciudades",
    "footerText": "Cronología lista para GitHub Pages. Edita <code>app.js</code> para añadir momentos y referencias de audio.",
    "audioSearch": "Escuchar / buscar ↗",
    "audioContext": "Contexto",
    "audioNoteDefault": "Aquí aparecerá una referencia externa de escucha.",
    "filters": {
      "All": "Todo",
      "Origins": "Orígenes",
      "Mainstream": "Mainstream",
      "Regional": "Regional",
      "Global": "Global"
    },
    "legend": {
      "Origins": "Orígenes",
      "Mainstream": "Mainstream",
      "Regional": "Regional",
      "Global": "Global"
    },
    "emptyState": "Ningún evento coincide con tu búsqueda/filtro.",
    "noResults": "Sin resultados",
    "noMatchingTitle": "No hay momentos coincidentes",
    "noMatchingText": "Prueba otra búsqueda o categoría.",
    "loadingTimeline": "Cargando cronología…",
    "playerPrev": "Momento anterior",
    "playerPlay": "Reproducir cronología",
    "playerPause": "Pausar cronología",
    "playerNext": "Siguiente momento",
    "loadingImage": "Cargando imagen…",
    "imageCreditPrefix": "Imagen:",
    "imageCreditSuffix": "(vía Wikipedia)",
    "fallbackSuffix": "ilustración de respaldo estilizada",
    "audioCardLabel": "Ejemplo de audio"
  }
};
const eventTranslations = { fr: {
  "Sound-system culture and toasting": {
    "era": "Fin des années 1960–début 1970",
    "city": "Kingston, Jamaïque",
    "title": "Culture sound system et toasting",
    "text": "La culture jamaïcaine des sound systems, l’ingénierie dub, les selectors et les toasters ont contribué à façonner la logique des soirées menées par les DJs, la pression des basses, la performance au micro et les espaces de danse communautaires qui résonneront plus tard dans le Hip-Hop."
  },
  "Hip-Hop block parties emerge": {
    "era": "Début des années 1970",
    "city": "Bronx, New York",
    "title": "Émergence des block parties Hip-Hop",
    "text": "Dans le South Bronx, DJs, MCs, danseurs, graffeurs et communautés locales créent une culture fondée sur les breakbeats, les fêtes de rue, l’électricité prise sur les lampadaires et la créativité de quartier face au déclin urbain."
  },
  "DJ Kool Herc’s Back to School Jam": {
    "era": "1973",
    "city": "Bronx, New York",
    "title": "La Back to School Jam de DJ Kool Herc",
    "text": "La fête de Kool Herc au 1520 Sedgwick Avenue est souvent considérée comme un moment symbolique de naissance du Hip-Hop : breakbeats prolongés, danseurs portés par la percussion et DJ au centre de l’architecture sonore."
  },
  "DJ techniques become an art form": {
    "era": "1974–1976",
    "city": "Bronx / Harlem, New York",
    "title": "Les techniques de DJ deviennent un art",
    "text": "Grandmaster Flash, Afrika Bambaataa, Kool Herc, Grand Wizzard Theodore et d’autres développent le cutting, le mixing, le looping des breaks, le scratching et la logique des battles, transformant les disques en instruments vivants."
  },
  "Zulu Nation forms": {
    "era": "Milieu des années 1970",
    "city": "Bronx, New York",
    "title": "Formation de la Zulu Nation",
    "text": "La Zulu Nation d’Afrika Bambaataa aide à définir le Hip-Hop comme une culture avec ses éléments — DJing, MCing, breaking, graffiti et connaissance — tout en promouvant paix, unité et alternatives communautaires à la violence."
  },
  "‘Rapper’s Delight’ reaches mass audiences": {
    "era": "1979",
    "city": "Englewood, New Jersey / NYC",
    "title": "« Rapper’s Delight » touche le grand public",
    "text": "Le tube commercial du Sugarhill Gang emmène le rap à la radio, dans les clubs et auprès des acheteurs de disques bien au-delà du circuit initial des block parties, ouvrant une nouvelle phase industrielle pour cette forme musicale."
  },
  "‘The Message’ and social realism": {
    "era": "1982",
    "city": "New York",
    "title": "« The Message » et le réalisme social",
    "text": "Grandmaster Flash & The Furious Five orientent le rap vers la crise urbaine, la pauvreté, la surveillance et la pression psychologique, prouvant que le Hip-Hop peut être documentaire, poétique et politique."
  },
  "West Coast electro-hop rises": {
    "era": "1982–1984",
    "city": "Los Angeles",
    "title": "Montée de l’electro-hop de la côte Ouest",
    "text": "À Los Angeles, des scènes comme Uncle Jamm’s Army ou The Egyptian Lover construisent un son futuriste de côte Ouest ancré dans les boîtes à rythmes, le dancefloor et la culture automobile."
  },
  "Films spread Hip-Hop worldwide": {
    "era": "1983–1984",
    "city": "New York / Monde",
    "title": "Les films diffusent le Hip-Hop dans le monde",
    "text": "Des films et documentaires comme Wild Style, Beat Street, Style Wars et Breakin’ contribuent à exporter le breaking, le graffiti, le MCing et le DJing vers l’Europe, le Japon, l’Amérique latine et au-delà."
  },
  "Run-DMC changes the mainstream image": {
    "era": "1984–1986",
    "city": "Queens, New York",
    "title": "Run-DMC change l’image du rap grand public",
    "text": "Run-DMC dépouille le rap jusqu’à l’os avec des batteries sèches, des Adidas, des blousons en cuir et une énergie de crossover rock, faisant du Hip-Hop une force commerciale sans abandonner son identité de rue."
  },
  "Schoolly D and gangsta rap foundations": {
    "era": "1986",
    "city": "Philadelphie",
    "title": "Schoolly D et les fondations du gangsta rap",
    "text": "Le rap brut de Schoolly D à Philadelphie aide à établir un modèle street-rap qui influencera fortement le gangsta rap de la côte Ouest puis d’autres formes de rap hardcore."
  },
  "Public Enemy and political rap": {
    "era": "1986–1988",
    "city": "Long Island / New York",
    "title": "Public Enemy et le rap politique",
    "text": "Public Enemy transforme le rap en arme médiatique dense et frontale : histoire radicale noire, production en collage sonore, critique antiraciste et stratégie de communication de masse."
  },
  "N.W.A and West Coast gangsta rap": {
    "era": "1988",
    "city": "Compton / Los Angeles",
    "title": "N.W.A et le gangsta rap de la côte Ouest",
    "text": "Straight Outta Compton impose au débat mondial les violences policières, l’enfermement racialisé, les économies de rue et la nouvelle image agressive du rap de la côte Ouest."
  },
  "Miami bass becomes a Southern force": {
    "era": "Fin des années 1980",
    "city": "Miami",
    "title": "La Miami bass devient une force du Sud",
    "text": "Le rap orienté basses et clubs de Miami forge une identité de danse sudiste distincte, construite autour de la puissance des basses, des voitures, de la fête et de l’indépendance régionale."
  },
  "Geto Boys and Southern street rap": {
    "era": "Fin des années 1980–début 1990",
    "city": "Houston",
    "title": "Les Geto Boys et le street rap du Sud",
    "text": "Houston devient l’un des premiers grands centres du rap sudiste, les Geto Boys y apportant horreur, politique, récits de rue et noirceur psychologique dans la conscience nationale du rap."
  },
  "Native Tongues expands rap language": {
    "era": "1989–1991",
    "city": "NYC / New Jersey",
    "title": "Native Tongues élargit le langage du rap",
    "text": "De La Soul, A Tribe Called Quest, Queen Latifah et d’autres ouvrent le rap au jazz, à l’afrocentrisme, au jeu verbal, au féminisme et à des formes alternatives d’expression noire."
  },
  "Bay Area independence and funk identity": {
    "era": "Début des années 1990",
    "city": "Oakland / Bay Area",
    "title": "La Bay Area affirme son indépendance et son identité funk",
    "text": "Too $hort, Digital Underground et les scènes de la Bay Area développent une approche indépendante, locale et très funk qui influencera plus tard d’autres cultures de la côte Ouest."
  },
  "G-funk becomes dominant": {
    "era": "1991–1993",
    "city": "Los Angeles / Long Beach",
    "title": "La G-funk devient dominante",
    "text": "Dr. Dre, Snoop Dogg et Death Row imposent les synthés fluides, les samples P-Funk, les batteries lourdes et une imagerie cinématographique de côte Ouest comme son dominant du rap mainstream."
  },
  "Atlanta begins its rise": {
    "era": "1992–1994",
    "city": "Atlanta",
    "title": "Atlanta entame son ascension",
    "text": "Organized Noize, OutKast et Goodie Mob donnent à Atlanta une identité sudiste poétique et funk, ouvrant la voie à son futur statut de capitale du rap."
  },
  "Wu-Tang Clan rewrites group strategy": {
    "era": "1993–1995",
    "city": "Staten Island / New York",
    "title": "Le Wu-Tang Clan réinvente la stratégie de groupe",
    "text": "Le Wu-Tang mêle mythologie kung-fu, réalisme de rue, production poussiéreuse, branding collectif et accords solos, transformant à la fois l’esthétique et l’économie du rap."
  },
  "Nas releases Illmatic": {
    "era": "1994",
    "city": "Queensbridge, New York",
    "title": "Nas sort Illmatic",
    "text": "Illmatic devient un jalon majeur du lyrisme East Coast, du récit urbain dense et de la collaboration entre producteurs, souvent cité comme référence absolue de l’album de rap."
  },
  "East Coast–West Coast rivalry": {
    "era": "1994–1997",
    "city": "New York / Los Angeles",
    "title": "La rivalité East Coast–West Coast",
    "text": "Le mélange de spectacle médiatique, concurrence entre labels, fierté régionale et tensions réelles de rue mène à l’une des périodes les plus tragiques du Hip-Hop, marquée par les morts de Tupac Shakur et The Notorious B.I.G."
  },
  "Dark underground tape rap": {
    "era": "Milieu des années 1990",
    "city": "Memphis",
    "title": "Le rap underground sombre des cassettes",
    "text": "À Memphis se développe un son underground lo-fi, sombre et fondé sur la circulation en cassette, qui influencera ensuite la trap, la phonk, l’horrocore et l’esthétique du rap internet."
  },
  "Bounce, No Limit, and Cash Money foundations": {
    "era": "Milieu des années 1990",
    "city": "La Nouvelle-Orléans",
    "title": "Les fondations du bounce, de No Limit et de Cash Money",
    "text": "La Nouvelle-Orléans développe la bounce et de puissantes infrastructures indépendantes à travers No Limit et Cash Money, mêlant danse, argot local et ambition entrepreneuriale."
  },
  "The South becomes unavoidable": {
    "era": "Fin des années 1990",
    "city": "Atlanta / Houston / La Nouvelle-Orléans / Memphis",
    "title": "Le Sud devient incontournable",
    "text": "Le rap sudiste conteste la domination de New York et de Los Angeles en construisant ses propres labels, sons, clubs, mixtapes, danses et stars régionales."
  },
  "Detroit battle rap goes global": {
    "era": "1998–2003",
    "city": "Detroit",
    "title": "Le battle rap de Detroit devient mondial",
    "text": "L’ascension d’Eminem donne une visibilité mondiale au battle rap de Detroit, tandis que les scènes locales plus sombres et underground continuent d’enrichir d’autres histoires du rap."
  },
  "Crunk and trap foundations": {
    "era": "Début des années 2000",
    "city": "Atlanta",
    "title": "Fondations de la crunk et de la trap",
    "text": "Lil Jon, T.I., Jeezy, Gucci Mane et d’autres définissent l’énergie, l’économie de rue, les synthés, les 808 et l’agressivité club qui évolueront vers la trap mondiale."
  },
  "Chopped and screwed goes global": {
    "era": "Début des années 2000",
    "city": "Houston",
    "title": "Le chopped and screwed devient global",
    "text": "L’approche ralentie de DJ Screw influence profondément le rap, le R&B, la trap, la cloud rap et la musique expérimentale, transformant la manière de faire sonner le temps et l’atmosphère."
  },
  "Kanye West reshapes mainstream rap": {
    "era": "2003–2008",
    "city": "Chicago",
    "title": "Kanye West redéfinit le rap grand public",
    "text": "Samples soul, vulnérabilité, mode et ambition pop maximale participent à transformer l’image de ce que peut être un rappeur mainstream."
  },
  "Grime emerges from pirate radio": {
    "era": "Milieu des années 2000",
    "city": "Londres",
    "title": "La grime émerge des radios pirates",
    "text": "Née du UK garage, de la jungle, du dancehall, des clashs de MCs et des radios pirates, la grime crée un langage urbain britannique distinct, parallèle mais non identique au rap américain."
  },
  "Mixtape and blog era transforms distribution": {
    "era": "Fin des années 2000",
    "city": "Internet / La Nouvelle-Orléans / Toronto",
    "title": "L’ère des mixtapes et des blogs transforme la distribution",
    "text": "DatPiff, les blogs, YouTube, MySpace et le partage de fichiers affaiblissent le contrôle des labels et permettent aux artistes de construire leur public grâce aux mixtapes, aux visuels, aux fuites et aux communautés en ligne."
  },
  "Drill emerges": {
    "era": "2010–2014",
    "city": "Chicago",
    "title": "Émergence de la drill",
    "text": "La drill de Chicago, portée notamment par Chief Keef, impose un son austère et un imaginaire visuel marqué par la jeunesse, la violence, la surveillance, les conflits de quartier et la viralité internet."
  },
  "Trap becomes the dominant global rap sound": {
    "era": "Années 2010",
    "city": "Atlanta",
    "title": "La trap devient le son mondial dominant du rap",
    "text": "Future, Migos, Young Thug, Metro Boomin, 808 Mafia et d’autres font d’Atlanta le centre mondial de la production rap, de l’innovation dans les flows, des ad-libs et d’un futurisme de rue mélodique."
  },
  "Melodic rap and atmospheric R&B dominance": {
    "era": "Années 2010",
    "city": "Toronto",
    "title": "Domination du rap mélodique et du R&B atmosphérique",
    "text": "Toronto devient un centre majeur pour un rap et un R&B atmosphériques, froids et mélodiques, le succès de Drake inscrivant la ville sur la carte mondiale du Hip-Hop."
  },
  "European rap becomes dominant youth culture": {
    "era": "Années 2010",
    "city": "Paris / Marseille / Bruxelles / Londres",
    "title": "Le rap européen devient une culture de jeunesse dominante",
    "text": "Les scènes rap francophones et européennes se développent autour des migrations, des banlieues, des identités postcoloniales, de la pression de classe, des argots locaux, de la drill, de la trap et des écosystèmes numériques indépendants."
  },
  "Cloud rap, emo rap, and lo-fi internet scenes": {
    "era": "2012–2018",
    "city": "SoundCloud / scènes internet",
    "title": "Cloud rap, emo rap et scènes internet lo-fi",
    "text": "SoundCloud et d’autres plateformes font émerger de nouvelles stars en dehors des circuits industriels classiques, en mêlant punk, trap, anime, emo, imageries lo-fi et production de chambre."
  },
  "Drill goes international": {
    "era": "2016–années 2020",
    "city": "Londres / Brooklyn / Paris / Chicago",
    "title": "La drill devient internationale",
    "text": "La UK drill reconfigure le modèle de Chicago avec des basses glissées, le road rap et des argots locaux ; la Brooklyn drill adapte ensuite des sonorités britanniques, tandis que Paris et d’autres villes font de la drill une langue mondiale du rap de rue."
  },
  "Hip-Hop becomes fully global": {
    "era": "Années 2020",
    "city": "Lagos / Paris / Londres / Atlanta / Séoul / São Paulo / Johannesburg",
    "title": "Le Hip-Hop devient pleinement mondial",
    "text": "Le Hip-Hop fusionne désormais avec l’Afrobeats, l’amapiano, le reggaeton, le baile funk, la drill, la grime, la trap, la K-pop et les cultures de rue locales, devenant moins un seul genre qu’une méthode globale d’expression urbaine."
  }
}, es: {
  "Sound-system culture and toasting": {
    "era": "Finales de los años 1960–principios de los 70",
    "city": "Kingston, Jamaica",
    "title": "Cultura sound system y toasting",
    "text": "La cultura jamaicana de los sound systems, la ingeniería dub, los selectors y los toasters ayudaron a dar forma a la lógica de las fiestas guiadas por DJs, la presión del bajo, la performance al micrófono y los espacios de baile comunitarios que más tarde resonarán en el Hip-Hop."
  },
  "Hip-Hop block parties emerge": {
    "era": "Principios de los años 70",
    "city": "Bronx, Nueva York",
    "title": "Surgen las block parties del Hip-Hop",
    "text": "En el South Bronx, DJs, MCs, bailarines, grafiteros y comunidades locales crean una cultura basada en breakbeats, fiestas callejeras, electricidad tomada de las farolas y creatividad de barrio frente al abandono urbano."
  },
  "DJ Kool Herc’s Back to School Jam": {
    "era": "1973",
    "city": "Bronx, Nueva York",
    "title": "La Back to School Jam de DJ Kool Herc",
    "text": "La fiesta de Kool Herc en 1520 Sedgwick Avenue suele citarse como un momento simbólico del nacimiento del Hip-Hop: breakbeats extendidos, bailarines guiados por la percusión y el DJ en el centro de la arquitectura sonora."
  },
  "DJ techniques become an art form": {
    "era": "1974–1976",
    "city": "Bronx / Harlem, Nueva York",
    "title": "Las técnicas de DJ se convierten en un arte",
    "text": "Grandmaster Flash, Afrika Bambaataa, Kool Herc, Grand Wizzard Theodore y otros desarrollan el cutting, el mixing, el looping de breaks, el scratching y la lógica de batalla, convirtiendo los discos en instrumentos en vivo."
  },
  "Zulu Nation forms": {
    "era": "Mediados de los años 70",
    "city": "Bronx, Nueva York",
    "title": "Se forma la Zulu Nation",
    "text": "La Zulu Nation de Afrika Bambaataa ayuda a definir el Hip-Hop como una cultura con elementos propios — DJing, MCing, breaking, graffiti y conocimiento — mientras promueve paz, unidad y alternativas comunitarias a la violencia."
  },
  "‘Rapper’s Delight’ reaches mass audiences": {
    "era": "1979",
    "city": "Englewood, Nueva Jersey / NYC",
    "title": "«Rapper’s Delight» llega al gran público",
    "text": "El éxito comercial de Sugarhill Gang lleva el rap a la radio, a los clubes y a compradores de discos mucho más allá del circuito original de block parties, abriendo una nueva fase industrial para esta forma musical."
  },
  "‘The Message’ and social realism": {
    "era": "1982",
    "city": "Nueva York",
    "title": "«The Message» y el realismo social",
    "text": "Grandmaster Flash & The Furious Five orientan el rap hacia la crisis urbana, la pobreza, la vigilancia y la presión psicológica, demostrando que el Hip-Hop puede ser documental, poético y político."
  },
  "West Coast electro-hop rises": {
    "era": "1982–1984",
    "city": "Los Ángeles",
    "title": "Asciende el electro-hop de la Costa Oeste",
    "text": "En Los Ángeles, escenas como Uncle Jamm’s Army o The Egyptian Lover construyen un sonido futurista de Costa Oeste basado en cajas de ritmos, pista de baile y cultura automovilística."
  },
  "Films spread Hip-Hop worldwide": {
    "era": "1983–1984",
    "city": "Nueva York / Mundo",
    "title": "Las películas difunden el Hip-Hop por el mundo",
    "text": "Películas y documentales como Wild Style, Beat Street, Style Wars y Breakin’ ayudan a exportar el breaking, el graffiti, el MCing y el DJing a Europa, Japón, América Latina y más allá."
  },
  "Run-DMC changes the mainstream image": {
    "era": "1984–1986",
    "city": "Queens, Nueva York",
    "title": "Run-DMC cambia la imagen mainstream del rap",
    "text": "Run-DMC despoja el rap hasta dejarlo en hueso con baterías secas, Adidas, cazadoras de cuero y energía de cruce con el rock, convirtiendo al Hip-Hop en una fuerza comercial sin abandonar su identidad callejera."
  },
  "Schoolly D and gangsta rap foundations": {
    "era": "1986",
    "city": "Filadelfia",
    "title": "Schoolly D y los cimientos del gangsta rap",
    "text": "El rap crudo de Schoolly D en Filadelfia ayuda a establecer un modelo de street rap que influirá fuertemente en el gangsta rap de la Costa Oeste y luego en otras formas de rap hardcore."
  },
  "Public Enemy and political rap": {
    "era": "1986–1988",
    "city": "Long Island / Nueva York",
    "title": "Public Enemy y el rap político",
    "text": "Public Enemy transforma el rap en un arma mediática densa y frontal: historia radical negra, producción de collage sonoro, crítica antirracista y estrategia de comunicación de masas."
  },
  "N.W.A and West Coast gangsta rap": {
    "era": "1988",
    "city": "Compton / Los Ángeles",
    "title": "N.W.A y el gangsta rap de la Costa Oeste",
    "text": "Straight Outta Compton impone en el debate global la violencia policial, el confinamiento racializado, las economías callejeras y la nueva imagen agresiva del rap de la Costa Oeste."
  },
  "Miami bass becomes a Southern force": {
    "era": "Finales de los años 80",
    "city": "Miami",
    "title": "El Miami bass se convierte en una fuerza del Sur",
    "text": "El rap orientado al bajo y a los clubes de Miami crea una identidad sureña de baile basada en la presión del grave, los coches, la fiesta y la independencia regional."
  },
  "Geto Boys and Southern street rap": {
    "era": "Finales de los años 80–principios de los 90",
    "city": "Houston",
    "title": "Geto Boys y el street rap del Sur",
    "text": "Houston se convierte en uno de los primeros grandes centros del rap sureño, con Geto Boys aportando terror, política, narración callejera y oscuridad psicológica al imaginario nacional del rap."
  },
  "Native Tongues expands rap language": {
    "era": "1989–1991",
    "city": "NYC / Nueva Jersey",
    "title": "Native Tongues amplía el lenguaje del rap",
    "text": "De La Soul, A Tribe Called Quest, Queen Latifah y otros abren el rap al jazz, el afrocentrismo, el juego verbal, el feminismo y otras formas alternativas de expresión negra."
  },
  "Bay Area independence and funk identity": {
    "era": "Principios de los años 90",
    "city": "Oakland / Bay Area",
    "title": "La Bay Area afirma su independencia y su identidad funk",
    "text": "Too $hort, Digital Underground y las escenas de la Bay Area desarrollan un enfoque independiente, local y muy funk que más tarde influirá en otras culturas de la Costa Oeste."
  },
  "G-funk becomes dominant": {
    "era": "1991–1993",
    "city": "Los Ángeles / Long Beach",
    "title": "La G-funk se vuelve dominante",
    "text": "Dr. Dre, Snoop Dogg y Death Row imponen sintetizadores suaves, samples de P-Funk, baterías pesadas e imaginería cinematográfica de Costa Oeste como sonido dominante del rap mainstream."
  },
  "Atlanta begins its rise": {
    "era": "1992–1994",
    "city": "Atlanta",
    "title": "Atlanta inicia su ascenso",
    "text": "Organized Noize, OutKast y Goodie Mob dan a Atlanta una identidad sureña, poética y funk, abriendo el camino para que se convierta en una futura capital del rap."
  },
  "Wu-Tang Clan rewrites group strategy": {
    "era": "1993–1995",
    "city": "Staten Island / Nueva York",
    "title": "Wu-Tang Clan reescribe la estrategia de grupo",
    "text": "Wu-Tang mezcla mitología kung-fu, realismo callejero, producción polvorienta, marca colectiva y acuerdos en solitario, transformando tanto la estética como la economía del rap."
  },
  "Nas releases Illmatic": {
    "era": "1994",
    "city": "Queensbridge, Nueva York",
    "title": "Nas lanza Illmatic",
    "text": "Illmatic se convierte en un hito del lirismo de la Costa Este, la narración urbana densa y la colaboración entre productores, a menudo considerado una referencia absoluta del álbum de rap."
  },
  "East Coast–West Coast rivalry": {
    "era": "1994–1997",
    "city": "Nueva York / Los Ángeles",
    "title": "La rivalidad Costa Este–Costa Oeste",
    "text": "La mezcla de espectáculo mediático, competencia entre sellos, orgullo regional y tensiones reales de la calle conduce a uno de los periodos más trágicos del Hip-Hop, marcado por las muertes de Tupac Shakur y The Notorious B.I.G."
  },
  "Dark underground tape rap": {
    "era": "Mediados de los años 90",
    "city": "Memphis",
    "title": "El rap oscuro underground de casete",
    "text": "En Memphis se desarrolla un sonido underground lo-fi, oscuro y basado en la circulación en casete, que más tarde influirá en la trap, la phonk, el horrorcore y la estética del rap de internet."
  },
  "Bounce, No Limit, and Cash Money foundations": {
    "era": "Mediados de los años 90",
    "city": "Nueva Orleans",
    "title": "Los cimientos del bounce, No Limit y Cash Money",
    "text": "Nueva Orleans desarrolla el bounce y poderosas infraestructuras independientes a través de No Limit y Cash Money, mezclando baile, jerga local y ambición empresarial."
  },
  "The South becomes unavoidable": {
    "era": "Finales de los años 90",
    "city": "Atlanta / Houston / Nueva Orleans / Memphis",
    "title": "El Sur se vuelve ineludible",
    "text": "El rap sureño desafía el dominio de Nueva York y Los Ángeles construyendo sus propios sellos, sonidos, clubes, mixtapes, bailes y estrellas regionales."
  },
  "Detroit battle rap goes global": {
    "era": "1998–2003",
    "city": "Detroit",
    "title": "El battle rap de Detroit se vuelve global",
    "text": "El ascenso de Eminem da visibilidad mundial al battle rap de Detroit, mientras las escenas locales más oscuras y underground siguen enriqueciendo otras historias del rap."
  },
  "Crunk and trap foundations": {
    "era": "Principios de los años 2000",
    "city": "Atlanta",
    "title": "Fundamentos del crunk y la trap",
    "text": "Lil Jon, T.I., Jeezy, Gucci Mane y otros definen la energía, la economía callejera, los sintetizadores, los 808 y la agresividad de club que evolucionarán hacia la trap global."
  },
  "Chopped and screwed goes global": {
    "era": "Principios de los años 2000",
    "city": "Houston",
    "title": "El chopped and screwed se vuelve global",
    "text": "El enfoque ralentizado de DJ Screw influye profundamente en el rap, el R&B, la trap, el cloud rap y la música experimental, transformando la manera de hacer sonar el tiempo y la atmósfera."
  },
  "Kanye West reshapes mainstream rap": {
    "era": "2003–2008",
    "city": "Chicago",
    "title": "Kanye West redefine el rap mainstream",
    "text": "Samples soul, vulnerabilidad, moda y ambición pop máxima ayudan a transformar la imagen de lo que puede ser un rapero mainstream."
  },
  "Grime emerges from pirate radio": {
    "era": "Mediados de los años 2000",
    "city": "Londres",
    "title": "El grime surge de la radio pirata",
    "text": "Nacido del UK garage, el jungle, el dancehall, los clashes de MCs y la radio pirata, el grime crea un lenguaje urbano británico distintivo, paralelo pero no idéntico al rap estadounidense."
  },
  "Mixtape and blog era transforms distribution": {
    "era": "Finales de los años 2000",
    "city": "Internet / Nueva Orleans / Toronto",
    "title": "La era de los mixtapes y los blogs transforma la distribución",
    "text": "DatPiff, los blogs, YouTube, MySpace y el intercambio de archivos debilitan el control de los sellos y permiten a los artistas construir su público mediante mixtapes, visuales, filtraciones y comunidades online."
  },
  "Drill emerges": {
    "era": "2010–2014",
    "city": "Chicago",
    "title": "Surge la drill",
    "text": "La drill de Chicago, encabezada entre otros por Chief Keef, impone un sonido austero y un imaginario visual marcado por la juventud, la violencia, la vigilancia, los conflictos de barrio y la viralidad de internet."
  },
  "Trap becomes the dominant global rap sound": {
    "era": "Años 2010",
    "city": "Atlanta",
    "title": "La trap se convierte en el sonido global dominante del rap",
    "text": "Future, Migos, Young Thug, Metro Boomin, 808 Mafia y otros convierten a Atlanta en el centro mundial de la producción rap, la innovación de flows, los ad-libs y un futurismo callejero melódico."
  },
  "Melodic rap and atmospheric R&B dominance": {
    "era": "Años 2010",
    "city": "Toronto",
    "title": "Dominio del rap melódico y el R&B atmosférico",
    "text": "Toronto se convierte en un gran centro de rap y R&B atmosféricos, fríos y melódicos, y el éxito de Drake sitúa a la ciudad en el mapa global del Hip-Hop."
  },
  "European rap becomes dominant youth culture": {
    "era": "Años 2010",
    "city": "París / Marsella / Bruselas / Londres",
    "title": "El rap europeo se convierte en cultura juvenil dominante",
    "text": "Las escenas del rap francófono y europeo crecen alrededor de la migración, las periferias urbanas, las identidades poscoloniales, la presión de clase, las jergas locales, la drill, la trap y los ecosistemas digitales independientes."
  },
  "Cloud rap, emo rap, and lo-fi internet scenes": {
    "era": "2012–2018",
    "city": "SoundCloud / escenas de internet",
    "title": "Cloud rap, emo rap y escenas de internet lo-fi",
    "text": "SoundCloud y otras plataformas hacen surgir nuevas estrellas fuera de los circuitos industriales tradicionales, mezclando punk, trap, anime, emo, imaginarios lo-fi y producción de dormitorio."
  },
  "Drill goes international": {
    "era": "2016–años 2020",
    "city": "Londres / Brooklyn / París / Chicago",
    "title": "La drill se internacionaliza",
    "text": "La UK drill reconfigura el modelo de Chicago con bajos deslizantes, road rap y jergas locales; la Brooklyn drill adapta luego sonoridades británicas, mientras París y otras ciudades convierten la drill en un lenguaje global del rap callejero."
  },
  "Hip-Hop becomes fully global": {
    "era": "Años 2020",
    "city": "Lagos / París / Londres / Atlanta / Seúl / São Paulo / Johannesburgo",
    "title": "El Hip-Hop se vuelve plenamente global",
    "text": "El Hip-Hop se fusiona ahora con el Afrobeats, el amapiano, el reggaetón, el baile funk, la drill, el grime, la trap, el K-pop y las culturas callejeras locales, convirtiéndose menos en un solo género y más en un método global de expresión urbana."
  }
} };

const timeline = document.getElementById("timeline");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const visibleCount = document.getElementById("visibleCount");
const emptyState = document.getElementById("emptyState");
const detailsMeta = document.getElementById("detailsMeta");
const detailsTitle = document.getElementById("detailsTitle");
const detailsText = document.getElementById("detailsText");
const cityChain = document.getElementById("cityChain");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const timelineRange = document.getElementById("timelineRange");
const playerTitle = document.getElementById("playerTitle");
const playerMeta = document.getElementById("playerMeta");
const detailsImage = document.getElementById("detailsImage");
const detailsImageCredit = document.getElementById("detailsImageCredit");
const detailsAudioTitle = document.getElementById("detailsAudioTitle");
const detailsAudioNote = document.getElementById("detailsAudioNote");
const detailsAudioSearch = document.getElementById("detailsAudioSearch");
const detailsAudioWiki = document.getElementById("detailsAudioWiki");
const imageCache = new Map();
const fallbackImageCache = new Map();
const langButtons = document.querySelectorAll('.lang-btn');
const heroKicker = document.getElementById('heroKicker');
const pageTitlePrefix = document.getElementById('pageTitlePrefix');
const pageTitleAccent = document.getElementById('pageTitleAccent');
const introText = document.getElementById('introText');
const timelineTitleEl = document.getElementById('timeline-title');
const timelineHint = document.getElementById('timelineHint');
const exploreTitle = document.getElementById('exploreTitle');
const legendOrigins = document.getElementById('legendOrigins');
const legendMainstream = document.getElementById('legendMainstream');
const legendRegional = document.getElementById('legendRegional');
const legendGlobal = document.getElementById('legendGlobal');
const audioBoxTitle = document.getElementById('audioBoxTitle');
const cityChainTitle = document.getElementById('cityChainTitle');
const footerText = document.getElementById('footerText');
const detailsAudioSearchLabel = document.getElementById('detailsAudioSearchLabel');
const detailsAudioWikiLabel = document.getElementById('detailsAudioWikiLabel');

function t() { return ui[currentLang] || ui.en; }
function formatVisibleCount(n) { return currentLang === 'es' ? `${n} momentos` : `${n} moments`; }
function normalize(value) { return (value || '').toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function getLocalizedEvent(event) {
  const translation = eventTranslations[currentLang]?.[event.title];
  return translation ? { ...event, ...translation } : event;
}
function getLocalizedCategory(category) { return t().filters[category] || category; }
function getLocalizedEvents(list) { return list.map(getLocalizedEvent); }

function renderStaticUI() {
  const copy = t();
  document.documentElement.lang = copy.htmlLang || currentLang;
  document.title = `${copy.pageTitlePrefix} ${copy.pageTitleAccent}`;
  heroKicker.textContent = copy.heroKicker;
  pageTitlePrefix.textContent = copy.pageTitlePrefix;
  pageTitleAccent.textContent = copy.pageTitleAccent;
  introText.textContent = copy.introText;
  timelineTitleEl.textContent = copy.timelineTitle;
  timelineHint.textContent = copy.timelineHint;
  exploreTitle.textContent = copy.exploreTitle;
  searchInput.placeholder = copy.searchPlaceholder;
  legendOrigins.innerHTML = `<i class="dot origins"></i> ${copy.legend.Origins}`;
  legendMainstream.innerHTML = `<i class="dot mainstream"></i> ${copy.legend.Mainstream}`;
  legendRegional.innerHTML = `<i class="dot regional"></i> ${copy.legend.Regional}`;
  legendGlobal.innerHTML = `<i class="dot global"></i> ${copy.legend.Global}`;
  audioBoxTitle.textContent = copy.audioBoxTitle;
  cityChainTitle.textContent = copy.cityChainTitle;
  detailsAudioSearch.textContent = copy.audioSearch;
  detailsAudioWiki.textContent = copy.audioContext;
  footerText.innerHTML = copy.footerText;
  prevBtn.title = copy.playerPrev; prevBtn.setAttribute('aria-label', copy.playerPrev);
  nextBtn.title = copy.playerNext; nextBtn.setAttribute('aria-label', copy.playerNext);
  playBtn.title = isPlaying ? copy.playerPause : copy.playerPlay;
  playBtn.setAttribute('aria-label', isPlaying ? copy.playerPause : copy.playerPlay);
  playerTitle.textContent = filteredEvents.length ? playerTitle.textContent : copy.loadingTimeline;
  if (!detailsAudioNote.textContent) detailsAudioNote.textContent = copy.audioNoteDefault;
  emptyState.textContent = copy.emptyState;
  langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));
}

function getFilteredEvents() {
  const query = normalize(searchInput.value.trim());
  return events.filter(event => {
    const localized = getLocalizedEvent(event);
    const matchesFilter = activeFilter === "All" || event.category === activeFilter;
    const haystack = normalize(`${localized.era} ${localized.city} ${localized.title} ${localized.text} ${event.tags.join(" ")}`);
    return matchesFilter && (!query || haystack.includes(query));
  });
}

function renderFilters() {
  const copy = t();
  filtersEl.innerHTML = filters.map(filter => `<button type="button" class="${filter === activeFilter ? "active" : ""}" data-filter="${filter}">${copy.filters[filter] || filter}</button>`).join("");
  filtersEl.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    stopPlayer(); activeFilter = button.dataset.filter; selectedIndex = 0; render();
  }));
}

const audioExamples = {
  "Sound-system culture and toasting": { title: "U-Roy — Wake the Town", note: "Jamaican toasting and sound-system MC culture; useful pre-history for Hip-Hop mic style.", query: "U-Roy Wake the Town Jamaican toasting", context: "https://en.wikipedia.org/wiki/U-Roy" },
  "Hip-Hop block parties emerge": { title: "Incredible Bongo Band — Apache", note: "A classic breakbeat used by early Bronx DJs and b-boys.", query: "Incredible Bongo Band Apache breakbeat", context: "https://en.wikipedia.org/wiki/Apache_(instrumental)" },
  "DJ Kool Herc’s Back to School Jam": { title: "The Jimmy Castor Bunch — It’s Just Begun", note: "One of the break records associated with early Hip-Hop dance culture.", query: "Jimmy Castor Bunch It's Just Begun breakbeat", context: "https://en.wikipedia.org/wiki/It%27s_Just_Begun" },
  "DJ techniques become an art form": { title: "Grandmaster Flash — The Adventures of Grandmaster Flash on the Wheels of Steel", note: "Early landmark of turntablism, cutting, mixing, and live DJ collage.", query: "Grandmaster Flash Adventures on the Wheels of Steel", context: "https://en.wikipedia.org/wiki/The_Adventures_of_Grandmaster_Flash_on_the_Wheels_of_Steel" },
  "Zulu Nation forms": { title: "Afrika Bambaataa & Soulsonic Force — Planet Rock", note: "Electro-funk, futurism, and Zulu Nation-era Hip-Hop culture crossing into clubs.", query: "Afrika Bambaataa Planet Rock", context: "https://en.wikipedia.org/wiki/Planet_Rock_(song)" },
  "‘Rapper’s Delight’ reaches mass audiences": { title: "The Sugarhill Gang — Rapper’s Delight", note: "The first rap record to become a major commercial hit.", query: "Sugarhill Gang Rapper's Delight", context: "https://en.wikipedia.org/wiki/Rapper%27s_Delight" },
  "‘The Message’ and social realism": { title: "Grandmaster Flash & The Furious Five — The Message", note: "A defining record for social realism and urban crisis in rap.", query: "Grandmaster Flash The Message", context: "https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song)" },
  "West Coast electro-hop rises": { title: "The Egyptian Lover — Egypt, Egypt", note: "LA electro-hop, drum machines, dance floors, and futuristic West Coast sound.", query: "Egyptian Lover Egypt Egypt", context: "https://en.wikipedia.org/wiki/The_Egyptian_Lover" },
  "Films spread Hip-Hop worldwide": { title: "Grandmaster Melle Mel — Beat Street Breakdown", note: "Film-era Hip-Hop spreading breaking, graffiti, MCing, and DJing globally.", query: "Beat Street Breakdown Melle Mel", context: "https://en.wikipedia.org/wiki/Beat_Street" },
  "Run-DMC changes the mainstream image": { title: "Run-DMC — Sucker M.C.’s", note: "Sparse drums, hard delivery, and the new street-minimal rap image.", query: "Run DMC Sucker MCs", context: "https://en.wikipedia.org/wiki/Sucker_M.C.%27s" },
  "Schoolly D and gangsta rap foundations": { title: "Schoolly D — P.S.K. What Does It Mean?", note: "A crucial early street-rap/gangsta-rap foundation from Philadelphia.", query: "Schoolly D PSK What Does It Mean", context: "https://en.wikipedia.org/wiki/P.S.K._What_Does_It_Mean%3F" },
  "Public Enemy and political rap": { title: "Public Enemy — Rebel Without a Pause", note: "Dense noise-collage production and confrontational Black political rap.", query: "Public Enemy Rebel Without a Pause", context: "https://en.wikipedia.org/wiki/Rebel_Without_a_Pause" },
  "N.W.A and West Coast gangsta rap": { title: "N.W.A — Straight Outta Compton", note: "A defining West Coast gangsta rap record from Compton.", query: "NWA Straight Outta Compton", context: "https://en.wikipedia.org/wiki/Straight_Outta_Compton_(song)" },
  "Miami bass becomes a Southern force": { title: "2 Live Crew — We Want Some Pussy", note: "Miami bass: loud low-end, club pressure, and Southern dance provocation.", query: "2 Live Crew Miami bass", context: "https://en.wikipedia.org/wiki/Miami_bass" },
  "Geto Boys and Southern street rap": { title: "Geto Boys — Mind Playing Tricks on Me", note: "Houston street realism, paranoia, and psychological storytelling.", query: "Geto Boys Mind Playing Tricks on Me", context: "https://en.wikipedia.org/wiki/Mind_Playing_Tricks_on_Me" },
  "Native Tongues expands rap language": { title: "A Tribe Called Quest — Can I Kick It?", note: "Jazz rap, playful language, Afrocentric style, and alternative Black expression.", query: "A Tribe Called Quest Can I Kick It", context: "https://en.wikipedia.org/wiki/Can_I_Kick_It%3F" },
  "Bay Area independence and funk identity": { title: "Too $hort — Life Is... Too Short", note: "Bay Area funk identity and independent street-business rap.", query: "Too Short Life Is Too Short", context: "https://en.wikipedia.org/wiki/Life_Is...Too_Short" },
  "G-funk becomes dominant": { title: "Dr. Dre feat. Snoop Dogg — Nuthin’ but a ‘G’ Thang", note: "The smooth synths and P-Funk sampling of mainstream G-funk.", query: "Dr Dre Snoop Dogg Nuthin but a G Thang", context: "https://en.wikipedia.org/wiki/Nuthin%27_but_a_%22G%22_Thang" },
  "Atlanta begins its rise": { title: "OutKast — Player’s Ball", note: "Atlanta’s poetic Southern funk identity enters the national map.", query: "OutKast Player's Ball", context: "https://en.wikipedia.org/wiki/Player%27s_Ball" },
  "Wu-Tang Clan rewrites group strategy": { title: "Wu-Tang Clan — C.R.E.A.M.", note: "Dusty production, group mythology, and a new business/aesthetic model.", query: "Wu Tang Clan CREAM", context: "https://en.wikipedia.org/wiki/C.R.E.A.M." },
  "Nas releases Illmatic": { title: "Nas — N.Y. State of Mind", note: "A benchmark of East Coast lyricism and Queensbridge storytelling.", query: "Nas NY State of Mind", context: "https://en.wikipedia.org/wiki/N.Y._State_of_Mind" },
  "East Coast–West Coast rivalry": { title: "2Pac — California Love / The Notorious B.I.G. — Juicy", note: "Two iconic records from opposing poles of the 1990s mainstream rap map.", query: "2Pac California Love Biggie Juicy", context: "https://en.wikipedia.org/wiki/East_Coast%E2%80%93West_Coast_hip_hop_rivalry" },
  "Dark underground tape rap": { title: "Three 6 Mafia — Tear da Club Up", note: "Memphis darkness, lo-fi aggression, and underground tape energy.", query: "Three 6 Mafia Tear Da Club Up", context: "https://en.wikipedia.org/wiki/Three_6_Mafia" },
  "Bounce, No Limit, and Cash Money foundations": { title: "DJ Jubilee — Do the Jubilee All", note: "New Orleans bounce: call-and-response, local dance, and party movement.", query: "DJ Jubilee Do the Jubilee All", context: "https://en.wikipedia.org/wiki/Bounce_music" },
  "The South becomes unavoidable": { title: "Master P — Make ’Em Say Uhh!", note: "Southern independent label power entering the national mainstream.", query: "Master P Make Em Say Uhh", context: "https://en.wikipedia.org/wiki/Make_%27Em_Say_Uhh!" },
  "Detroit battle rap goes global": { title: "Eminem — Lose Yourself", note: "Detroit battle-rap visibility and mainstream breakthrough energy.", query: "Eminem Lose Yourself", context: "https://en.wikipedia.org/wiki/Lose_Yourself" },
  "Crunk and trap foundations": { title: "Lil Jon & The East Side Boyz — Get Low", note: "Crunk’s club energy and Atlanta’s early-2000s dominance.", query: "Lil Jon Get Low", context: "https://en.wikipedia.org/wiki/Get_Low_(Lil_Jon_%26_the_East_Side_Boyz_song)" },
  "Chopped and screwed goes global": { title: "DJ Screw — June 27th Freestyle", note: "A legendary example of Houston’s slowed, stretched, hypnotic sound.", query: "DJ Screw June 27th Freestyle", context: "https://en.wikipedia.org/wiki/DJ_Screw" },
  "Kanye West reshapes mainstream rap": { title: "Kanye West — Through the Wire", note: "Soul samples, vulnerability, and a new mainstream rap persona.", query: "Kanye West Through the Wire", context: "https://en.wikipedia.org/wiki/Through_the_Wire" },
  "Grime emerges from pirate radio": { title: "Wiley — Wot Do U Call It?", note: "A key grime manifesto from London’s pirate-radio ecosystem.", query: "Wiley Wot Do U Call It", context: "https://en.wikipedia.org/wiki/Wot_Do_U_Call_It%3F" },
  "Mixtape and blog era transforms distribution": { title: "Lil Wayne — Da Drought 3 / Drake — So Far Gone", note: "Mixtape and blog-era circulation changing rap distribution.", query: "Lil Wayne Da Drought 3 Drake So Far Gone", context: "https://en.wikipedia.org/wiki/Da_Drought_3" },
  "Drill emerges": { title: "Chief Keef — I Don’t Like", note: "Chicago drill’s stark sound and viral visual language.", query: "Chief Keef I Don't Like", context: "https://en.wikipedia.org/wiki/I_Don%27t_Like" },
  "Trap becomes the dominant global rap sound": { title: "Future — March Madness", note: "Melodic street futurism and Atlanta trap’s global grammar.", query: "Future March Madness", context: "https://en.wikipedia.org/wiki/Future_(rapper)" },
  "Melodic rap and atmospheric R&B dominance": { title: "Drake — Know Yourself", note: "Toronto atmosphere, melodic rap, and crossover dominance.", query: "Drake Know Yourself", context: "https://en.wikipedia.org/wiki/Know_Yourself" },
  "European rap becomes dominant youth culture": { title: "PNL — Naha / Damso — BruxellesVie", note: "Francophone rap’s atmospheric, post-suburban, and diasporic language.", query: "PNL Naha Damso BruxellesVie", context: "https://en.wikipedia.org/wiki/French_hip_hop" },
  "Cloud rap, emo rap, and lo-fi internet scenes": { title: "Lil Peep — Star Shopping", note: "Emo rap and platform-native bedroom melancholy.", query: "Lil Peep Star Shopping", context: "https://en.wikipedia.org/wiki/Lil_Peep" },
  "Drill goes international": { title: "Pop Smoke — Dior / Headie One — Know Better", note: "Brooklyn and UK drill showing the global circulation of drill sonics.", query: "Pop Smoke Dior Headie One Know Better", context: "https://en.wikipedia.org/wiki/Drill_music" },
  "Hip-Hop becomes fully global": { title: "Ninho / Burna Boy / Travis Scott / Central Cee — global rap crossover", note: "Hip-Hop now merges with Afrobeats, amapiano, grime, trap, drill, and local street cultures.", query: "global hip hop afrobeats amapiano drill rap crossover", context: "https://en.wikipedia.org/wiki/Hip_hop_music" }
};

function getAudioExample(event) {
  return audioExamples[event.title] || {
    title: `${event.city} — Hip-Hop example`,
    note: t().audioNoteDefault,
    query: `${event.city} ${event.title} hip hop audio example`,
    context: "https://en.wikipedia.org/wiki/Hip_hop_music"
  };
}
function youtubeSearchUrl(query) { return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`; }
function updateAudioDetails(event) {
  const audio = getAudioExample(event);
  if (!detailsAudioTitle || !detailsAudioNote || !detailsAudioSearch || !detailsAudioWiki) return;
  detailsAudioTitle.textContent = audio.title;
  detailsAudioNote.textContent = audio.note;
  detailsAudioSearch.href = youtubeSearchUrl(audio.query);
  detailsAudioWiki.href = audio.context;
}

const specificEventImages = {
  "Sound-system culture and toasting": {
    src: "assets/images/user-sound-system.png",
    credit: "User-provided sound system photo"
  },
  "Hip-Hop block parties emerge": {
    src: "assets/images/user-block-party.jpg",
    credit: "User-provided block party photo"
  }
};

const eventImageQueries = {
  "Sound-system culture and toasting": ["Sound system (Jamaican music)", "Jamaican sound system", "Kingston, Jamaica"],
  "Hip-Hop block parties emerge": ["Block party", "The Bronx", "Hip hop music"],
  "DJ Kool Herc’s Back to School Jam": ["DJ Kool Herc", "The Bronx"],
  "DJ techniques become an art form": ["Grandmaster Flash", "Afrika Bambaataa"],
  "Zulu Nation forms": ["Universal Zulu Nation", "Afrika Bambaataa"],
  "‘Rapper’s Delight’ reaches mass audiences": ["Rapper's Delight", "The Sugarhill Gang"],
  "‘The Message’ and social realism": ["The Message (Grandmaster Flash and the Furious Five song)", "Grandmaster Flash and the Furious Five"],
  "West Coast electro-hop rises": ["Egyptian Lover", "Los Angeles"],
  "Films spread Hip-Hop worldwide": ["Wild Style", "Beat Street"],
  "Run-DMC changes the mainstream image": ["Run-D.M.C.", "Queens"],
  "Schoolly D and gangsta rap foundations": ["Schoolly D", "Philadelphia"],
  "Public Enemy and political rap": ["Public Enemy (group)", "Long Island"],
  "N.W.A and West Coast gangsta rap": ["N.W.A", "Compton, California"],
  "Miami bass becomes a Southern force": ["Miami bass", "Miami"],
  "Geto Boys and Southern street rap": ["Geto Boys", "Houston"],
  "Native Tongues expands rap language": ["A Tribe Called Quest", "Native Tongues (group)"],
  "Bay Area independence and funk identity": ["Too Short", "Oakland, California"],
  "G-funk becomes dominant": ["Dr. Dre", "Snoop Dogg"],
  "Atlanta begins its rise": ["Outkast", "Atlanta"],
  "Wu-Tang Clan rewrites group strategy": ["Wu-Tang Clan", "Staten Island"],
  "Nas releases Illmatic": ["Nas", "Illmatic"],
  "East Coast–West Coast rivalry": ["Tupac Shakur", "The Notorious B.I.G."],
  "Dark underground tape rap": ["Three 6 Mafia", "Memphis, Tennessee"],
  "Bounce, No Limit, and Cash Money foundations": ["Cash Money Records", "New Orleans"],
  "The South becomes unavoidable": ["Southern hip hop", "Atlanta"],
  "Detroit battle rap goes global": ["Eminem", "Detroit"],
  "Crunk and trap foundations": ["T.I.", "Atlanta"],
  "Chopped and screwed goes global": ["DJ Screw", "Houston"],
  "Kanye West reshapes mainstream rap": ["Kanye West", "Chicago"],
  "Grime emerges from pirate radio": ["Grime (music genre)", "London"],
  "Mixtape and blog era transforms distribution": ["Lil Wayne", "Da Drought 3", "Mixtape"],
  "Drill emerges": ["Chief Keef", "Chicago"],
  "Trap becomes the dominant global rap sound": ["Future (rapper)", "Atlanta"],
  "Melodic rap and atmospheric R&B dominance": ["Drake (musician)", "Toronto"],
  "European rap becomes dominant youth culture": ["Paris", "Brussels"],
  "Cloud rap, emo rap, and lo-fi internet scenes": ["SoundCloud", "Lil Peep"],
  "Drill goes international": ["Brooklyn", "London"],
  "Hip-Hop becomes fully global": ["Lagos", "São Paulo"]
};

function getCityPrimary(event) { return getLocalizedEvent(event).city.split('/')[0].split(',')[0].trim(); }
function makeFallbackImage(event) {
  if (fallbackImageCache.has(event.title + currentLang)) return fallbackImageCache.get(event.title + currentLang);
  const loc = getLocalizedEvent(event);
  const title = loc.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const city = loc.city.split('/')[0].split(',')[0].trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const era = loc.era.replace(/&/g, '&amp;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stop-color="#ff3ea5"/><stop offset="50%" stop-color="#19e6ff"/><stop offset="100%" stop-color="#facc15"/></linearGradient></defs><rect width="1200" height="750" fill="#120f26"/><circle cx="170" cy="120" r="120" fill="#ff3ea5" fill-opacity=".42"/><circle cx="1040" cy="140" r="140" fill="#19e6ff" fill-opacity=".35"/><circle cx="930" cy="620" r="180" fill="#facc15" fill-opacity=".24"/><rect x="36" y="36" width="1128" height="678" rx="34" fill="none" stroke="url(#g)" stroke-opacity=".65" stroke-width="6"/><text x="72" y="118" fill="#facc15" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" letter-spacing="3">${era}</text><text x="72" y="190" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="900">${title}</text><text x="72" y="260" fill="#ddd6fe" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700">${city}</text><text x="72" y="656" fill="#ffffff" fill-opacity=".18" font-family="Arial, Helvetica, sans-serif" font-size="132" font-weight="900">HIP-HOP</text></svg>`;
  const url = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  fallbackImageCache.set(event.title + currentLang, url);
  return url;
}
async function fetchWikiImage(query) {
  const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
  const res = await fetch(endpoint, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`No image for ${query}`);
  const data = await res.json();
  const src = data.thumbnail?.source || data.originalimage?.source || null;
  if (!src) throw new Error(`No thumbnail for ${query}`);
  return { src, credit: data.title || query };
}
async function resolveEventImage(event) {
  if (imageCache.has(event.title)) return imageCache.get(event.title);
  if (specificEventImages[event.title]) {
    const result = specificEventImages[event.title];
    imageCache.set(event.title, result);
    return result;
  }
  const queries = eventImageQueries[event.title] || [getCityPrimary(event), event.title, event.category + ' hip hop'];
  for (const query of queries) {
    try {
      const result = await fetchWikiImage(query);
      imageCache.set(event.title, result);
      return result;
    } catch (err) {}
  }
  const fallback = { src: makeFallbackImage(event), credit: `${getCityPrimary(event)} — ${t().fallbackSuffix}` };
  imageCache.set(event.title, fallback);
  return fallback;
}
async function applyImageToElement(imgEl, event, creditEl = null) {
  if (!imgEl || !event) return;
  imgEl.classList.add('loading');
  imgEl.src = makeFallbackImage(event);
  imgEl.alt = `${getLocalizedEvent(event).title} image`;
  if (creditEl) creditEl.textContent = t().loadingImage;
  try {
    const result = await resolveEventImage(event);
    imgEl.src = result.src;
    imgEl.alt = `${getLocalizedEvent(event).title} — ${result.credit}`;
    if (creditEl) creditEl.textContent = `${t().imageCreditPrefix} ${result.credit} ${t().imageCreditSuffix}`;
  } catch (err) {
    if (creditEl) creditEl.textContent = `${getCityPrimary(event)} — ${t().fallbackSuffix}`;
  } finally { imgEl.classList.remove('loading'); }
}
function refreshTimelineImages() {
  const cards = timeline.querySelectorAll('.card');
  cards.forEach((card, index) => {
    const img = card.querySelector('.card-image');
    const event = filteredEvents[index];
    applyImageToElement(img, event);
  });
}

function renderTimeline(list) {
  const copy = t();
  timeline.innerHTML = list.map((event, index) => {
    const audio = getAudioExample(event);
    const loc = getLocalizedEvent(event);
    return `<article class="card ${index === selectedIndex ? "selected" : ""}" data-index="${index}" style="--accent:${event.accent}"><div class="card-image-wrap"><img class="card-image" loading="lazy" alt="${loc.title} image" src="${makeFallbackImage(event)}" /></div><div class="card-body"><span class="era">${loc.era}</span><div class="city">${loc.city}</div><h3>${loc.title}</h3><p>${loc.text}</p><div class="audio-mini"><div class="audio-mini-label">${copy.audioCardLabel}</div><div class="audio-mini-title">${audio.title}</div><a href="${youtubeSearchUrl(audio.query)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${copy.audioSearch}</a></div><div class="tags">${event.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div></div></article>`;
  }).join("");
  timeline.querySelectorAll(".card").forEach(card => card.addEventListener("click", () => { stopPlayer(); selectEvent(Number(card.dataset.index), true); }));
  refreshTimelineImages();
}
function updateDetails(event) {
  const copy = t();
  if (!event) {
    detailsMeta.textContent = copy.noResults; detailsTitle.textContent = copy.noMatchingTitle;
    detailsText.textContent = copy.noMatchingText; playerTitle.textContent = copy.noResults; playerMeta.textContent = "";
    detailsImage.removeAttribute('src'); detailsImageCredit.textContent = copy.loadingImage;
    detailsAudioTitle.textContent = ""; detailsAudioNote.textContent = copy.audioNoteDefault;
    detailsAudioSearch.style.display = 'none'; detailsAudioWiki.style.display = 'none';
    return;
  }
  const loc = getLocalizedEvent(event);
  detailsAudioSearch.style.display = ''; detailsAudioWiki.style.display = '';
  detailsMeta.textContent = `${loc.era} · ${loc.city} · ${getLocalizedCategory(event.category)}`;
  detailsTitle.textContent = loc.title; detailsText.textContent = loc.text;
  playerTitle.textContent = loc.title; playerMeta.textContent = `${loc.era} · ${loc.city}`;
  applyImageToElement(detailsImage, event, detailsImageCredit); updateAudioDetails(event);
}
function selectEvent(index, scrollCard = true) {
  if (!filteredEvents.length) return;
  selectedIndex = Math.max(0, Math.min(index, filteredEvents.length - 1));
  updateDetails(filteredEvents[selectedIndex]); timelineRange.value = selectedIndex;
  timeline.querySelectorAll('.card').forEach((card, i) => card.classList.toggle('selected', i === selectedIndex));
  if (scrollCard) { const card = timeline.querySelector(`[data-index="${selectedIndex}"]`); if (card) card.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'}); }
}
function nextEvent() { if (!filteredEvents.length) return; if (selectedIndex === filteredEvents.length - 1) { stopPlayer(); return; } selectEvent(selectedIndex + 1, true); }
function prevEvent() { if (filteredEvents.length) selectEvent(Math.max(0, selectedIndex - 1), true); }
function startPlayer() { if (isPlaying || filteredEvents.length < 2) return; if (selectedIndex === filteredEvents.length - 1) selectEvent(0, true); isPlaying = true; playBtn.textContent = "❚❚"; renderStaticUI(); playTimer = setInterval(nextEvent, 15000); }
function stopPlayer() { isPlaying = false; playBtn.textContent = "▶"; renderStaticUI(); if (playTimer) clearInterval(playTimer); playTimer = null; }
function renderCityChain() {
  const uniqueCities = [];
  getLocalizedEvents(events).forEach(event => event.city.split('/').map(city => city.trim()).forEach(city => { if (city && !uniqueCities.includes(city)) uniqueCities.push(city); }));
  cityChain.innerHTML = uniqueCities.slice(0,32).map(city => `<span class="city-pill">${city}</span>`).join('');
}
function setLanguage(lang) { currentLang = lang; stopPlayer(); renderStaticUI(); renderCityChain(); render(); }
function render() {
  filteredEvents = getFilteredEvents(); if (selectedIndex >= filteredEvents.length) selectedIndex = 0;
  renderFilters(); renderTimeline(filteredEvents);
  timelineRange.max = Math.max(0, filteredEvents.length - 1); timelineRange.value = selectedIndex;
  visibleCount.textContent = formatVisibleCount(filteredEvents.length);
  emptyState.textContent = t().emptyState;
  emptyState.style.display = filteredEvents.length ? 'none' : 'block';
  timeline.style.display = filteredEvents.length ? 'grid' : 'none';
  updateDetails(filteredEvents[selectedIndex]);
}
searchInput.addEventListener('input', () => { stopPlayer(); selectedIndex = 0; render(); });
playBtn.addEventListener('click', () => isPlaying ? stopPlayer() : startPlayer());
nextBtn.addEventListener('click', () => { stopPlayer(); nextEvent(); });
prevBtn.addEventListener('click', () => { stopPlayer(); prevEvent(); });
timelineRange.addEventListener('input', () => { stopPlayer(); selectEvent(Number(timelineRange.value), true); });
langButtons.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
renderStaticUI(); renderCityChain(); render();
