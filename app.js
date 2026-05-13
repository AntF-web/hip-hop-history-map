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
let selectedIndex = 0;
let filteredEvents = [...events];
let map;
let markers = [];
let fullRouteLine;
let animatedRouteLine;
let playTimer = null;
let isPlaying = false;
let animationFrame = null;

const timeline = document.getElementById("timeline");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const visibleCount = document.getElementById("visibleCount");
const mapCount = document.getElementById("mapCount");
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

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getFilteredEvents() {
  const query = normalize(searchInput.value.trim());
  return events.filter(event => {
    const matchesFilter = activeFilter === "All" || event.category === activeFilter;
    const haystack = normalize(`${event.era} ${event.city} ${event.title} ${event.text} ${event.tags.join(" ")}`);
    const matchesSearch = !query || haystack.includes(query);
    return matchesFilter && matchesSearch;
  });
}

function initMap() {
  map = L.map("map", { zoomControl: true, worldCopyJump: true }).setView([27, -30], 3);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap &copy; CARTO",
    subdomains: "abcd",
    maxZoom: 19
  }).addTo(map);
}

function makeIcon(event, index, active = false) {
  return L.divIcon({
    className: "",
    html: `<div class="hh-marker ${active ? "active" : ""}" style="--marker-color:${event.color}">${index + 1}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
}

function popupHTML(event) {
  return `
    <span class="popup-era">${event.era}</span>
    <div class="popup-title">${event.title}</div>
    <div class="popup-city">${event.city} · ${event.category}</div>
  `;
}

function interpolatePoint(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function getAnimatedPath(list, targetIndex, segmentProgress = 1) {
  if (!list.length) return [];
  const path = [];
  for (let i = 0; i <= targetIndex && i < list.length; i++) path.push(list[i].coords);
  if (targetIndex > 0 && segmentProgress < 1) {
    const prev = list[targetIndex - 1].coords;
    const current = list[targetIndex].coords;
    path[path.length - 1] = interpolatePoint(prev, current, segmentProgress);
  }
  return path;
}

function setAnimatedRoute(index, progress = 1) {
  if (!animatedRouteLine) return;
  animatedRouteLine.setLatLngs(getAnimatedPath(filteredEvents, index, progress));
}

function animateRouteTo(index) {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  if (index <= 0) {
    setAnimatedRoute(index, 1);
    return;
  }
  const start = performance.now();
  const duration = 2600;
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    setAnimatedRoute(index, eased);
    if (t < 1) animationFrame = requestAnimationFrame(step);
  }
  setAnimatedRoute(index, 0);
  animationFrame = requestAnimationFrame(step);
}

function renderMap(list) {
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];
  if (fullRouteLine) map.removeLayer(fullRouteLine);
  if (animatedRouteLine) map.removeLayer(animatedRouteLine);

  const points = list.map(event => event.coords);
  if (points.length > 1) {
    fullRouteLine = L.polyline(points, {
      color: "#ffffff",
      weight: 2,
      opacity: .18,
      dashArray: "4 10"
    }).addTo(map);
    animatedRouteLine = L.polyline(getAnimatedPath(list, selectedIndex), {
      color: "#facc15",
      weight: 4,
      opacity: .9,
      lineCap: "round",
      lineJoin: "round"
    }).addTo(map);
  }

  list.forEach((event, index) => {
    const marker = L.marker(event.coords, { icon: makeIcon(event, index, index === selectedIndex) })
      .bindPopup(popupHTML(event))
      .addTo(map);
    marker.on("click", () => {
      stopPlayer();
      selectEvent(index, { fly: false, openPopup: true, scrollCard: true, animateRoute: true });
    });
    markers.push(marker);
  });

  if (list.length) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(.18), { maxZoom: 4 });
  }
}

function renderFilters() {
  filtersEl.innerHTML = filters.map(filter => `
    <button class="${filter === activeFilter ? "active" : ""}" data-filter="${filter}" type="button">${filter}</button>
  `).join("");
  filtersEl.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      selectedIndex = 0;
      stopPlayer();
      render();
    });
  });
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
    note: "External listening reference for this city or movement.",
    query: `${event.city} ${event.title} hip hop audio example`,
    context: "https://en.wikipedia.org/wiki/Hip_hop_music"
  };
}

function youtubeSearchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function updateAudioDetails(event) {
  const audio = getAudioExample(event);
  if (!detailsAudioTitle || !detailsAudioNote || !detailsAudioSearch || !detailsAudioWiki) return;
  detailsAudioTitle.textContent = audio.title;
  detailsAudioNote.textContent = audio.note;
  detailsAudioSearch.href = youtubeSearchUrl(audio.query);
  detailsAudioWiki.href = audio.context;
}

const eventImageQueries = {
  "Sound-system culture and toasting": ["Sound system (Jamaican music)", "Kingston, Jamaica"],
  "Hip-Hop block parties emerge": ["The Bronx", "Hip hop music"],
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
  "Mixtape and blog era transforms distribution": ["Drake (musician)", "Toronto"],
  "Drill emerges": ["Chief Keef", "Chicago"],
  "Trap becomes the dominant global rap sound": ["Future (rapper)", "Atlanta"],
  "Melodic rap and atmospheric R&B dominance": ["Drake (musician)", "Toronto"],
  "European rap becomes dominant youth culture": ["Paris", "Brussels"],
  "Cloud rap, emo rap, and lo-fi internet scenes": ["SoundCloud", "Lil Peep"],
  "Drill goes international": ["Brooklyn", "London"],
  "Hip-Hop becomes fully global": ["Lagos", "São Paulo"]
};

function getCityPrimary(event) {
  return event.city.split('/')[0].split(',')[0].trim();
}

function makeFallbackImage(event) {
  if (fallbackImageCache.has(event.title)) return fallbackImageCache.get(event.title);
  const title = event.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const city = getCityPrimary(event).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#ff3ea5"/>
        <stop offset="50%" stop-color="#19e6ff"/>
        <stop offset="100%" stop-color="#facc15"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="750" fill="#120f26"/>
    <circle cx="170" cy="120" r="120" fill="#ff3ea5" fill-opacity=".42"/>
    <circle cx="1040" cy="140" r="140" fill="#19e6ff" fill-opacity=".35"/>
    <circle cx="930" cy="620" r="180" fill="#facc15" fill-opacity=".24"/>
    <rect x="36" y="36" width="1128" height="678" rx="34" fill="none" stroke="url(#g)" stroke-opacity=".65" stroke-width="6"/>
    <text x="72" y="118" fill="#facc15" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" letter-spacing="3">${event.era}</text>
    <text x="72" y="190" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="900">${title}</text>
    <text x="72" y="260" fill="#ddd6fe" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700">${city}</text>
    <text x="72" y="656" fill="#ffffff" fill-opacity=".18" font-family="Arial, Helvetica, sans-serif" font-size="132" font-weight="900">HIP-HOP</text>
  </svg>`;
  const url = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  fallbackImageCache.set(event.title, url);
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
  const queries = eventImageQueries[event.title] || [getCityPrimary(event), event.title, event.category + ' hip hop'];
  for (const query of queries) {
    try {
      const result = await fetchWikiImage(query);
      imageCache.set(event.title, result);
      return result;
    } catch (err) {
      // continue trying the next query
    }
  }
  const fallback = { src: makeFallbackImage(event), credit: `${getCityPrimary(event)} — stylized fallback artwork` };
  imageCache.set(event.title, fallback);
  return fallback;
}

async function applyImageToElement(imgEl, event, creditEl = null) {
  if (!imgEl || !event) return;
  imgEl.classList.add('loading');
  imgEl.src = makeFallbackImage(event);
  imgEl.alt = `${event.title} image`;
  if (creditEl) creditEl.textContent = 'Loading image…';
  try {
    const result = await resolveEventImage(event);
    imgEl.src = result.src;
    imgEl.alt = `${event.title} — ${result.credit}`;
    if (creditEl) creditEl.textContent = `Image: ${result.credit} (via Wikipedia)`;
  } catch (err) {
    if (creditEl) creditEl.textContent = `${getCityPrimary(event)} — stylized fallback artwork`;
  } finally {
    imgEl.classList.remove('loading');
  }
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
  timeline.innerHTML = list.map((event, index) => {
    const audio = getAudioExample(event);
    return `
      <article class="card ${index === selectedIndex ? "selected" : ""}" data-index="${index}" style="--accent:${event.accent}">
        <div class="card-image-wrap">
          <img class="card-image" loading="lazy" alt="${event.title} image" src="${makeFallbackImage(event)}" />
        </div>
        <div class="card-body">
          <span class="era">${event.era}</span>
          <div class="city">${event.city}</div>
          <h3>${event.title}</h3>
          <p>${event.text}</p>
          <div class="audio-mini">
            <div class="audio-mini-label">Audio example</div>
            <div class="audio-mini-title">${audio.title}</div>
            <a href="${youtubeSearchUrl(audio.query)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Listen / search</a>
          </div>
          <div class="tags">${event.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
        </div>
      </article>
    `;
  }).join("");

  timeline.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      stopPlayer();
      selectEvent(Number(card.dataset.index), { fly: true, openPopup: true, scrollCard: false, animateRoute: true });
    });
  });

  refreshTimelineImages();
}

function updateDetails(event) {
  if (!event) return;
  detailsMeta.textContent = `${event.era} · ${event.city} · ${event.category}`;
  detailsTitle.textContent = event.title;
  detailsText.textContent = event.text;
  playerTitle.textContent = event.title;
  playerMeta.textContent = `${event.era} · ${event.city}`;
  applyImageToElement(detailsImage, event, detailsImageCredit);
  updateAudioDetails(event);
}

function updateCards() {
  timeline.querySelectorAll(".card").forEach((card, index) => {
    card.classList.toggle("selected", index === selectedIndex);
  });
}

function updateMarkers() {
  markers.forEach((marker, index) => {
    marker.setIcon(makeIcon(filteredEvents[index], index, index === selectedIndex));
  });
}

function selectEvent(index, options = {}) {
  if (!filteredEvents.length) return;
  selectedIndex = Math.max(0, Math.min(index, filteredEvents.length - 1));
  const event = filteredEvents[selectedIndex];

  updateDetails(event);
  updateCards();
  updateMarkers();
  timelineRange.value = selectedIndex;

  if (options.animateRoute === false) setAnimatedRoute(selectedIndex, 1);
  else animateRouteTo(selectedIndex);

  if (options.scrollCard) {
    const card = timeline.querySelector(`[data-index="${selectedIndex}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  if (options.fly !== false && map) {
    map.flyTo(event.coords, event.category === "Global" ? 4 : 6, { duration: 1.05 });
  }
  if (options.openPopup && markers[selectedIndex]) markers[selectedIndex].openPopup();
}

function nextEvent() {
  if (!filteredEvents.length) return;
  const next = selectedIndex >= filteredEvents.length - 1 ? 0 : selectedIndex + 1;
  selectEvent(next, { fly: true, openPopup: true, scrollCard: true, animateRoute: true });
}

function prevEvent() {
  if (!filteredEvents.length) return;
  const prev = selectedIndex <= 0 ? filteredEvents.length - 1 : selectedIndex - 1;
  selectEvent(prev, { fly: true, openPopup: true, scrollCard: true, animateRoute: true });
}

function startPlayer() {
  if (isPlaying || filteredEvents.length < 2) return;
  isPlaying = true;
  playBtn.textContent = "❚❚";
  playTimer = setInterval(nextEvent, 7000);
}

function stopPlayer() {
  isPlaying = false;
  playBtn.textContent = "▶";
  if (playTimer) clearInterval(playTimer);
  playTimer = null;
}

function togglePlayer() {
  isPlaying ? stopPlayer() : startPlayer();
}

function renderCityChain() {
  const uniqueCities = [];
  events.forEach(event => {
    event.city.split("/").map(city => city.trim()).forEach(city => {
      if (city && !uniqueCities.includes(city)) uniqueCities.push(city);
    });
  });
  cityChain.innerHTML = uniqueCities.slice(0, 32).map(city => `<span class="city-pill">${city}</span>`).join("");
}

function render() {
  renderFilters();
  filteredEvents = getFilteredEvents();
  if (selectedIndex >= filteredEvents.length) selectedIndex = 0;
  timelineRange.max = Math.max(0, filteredEvents.length - 1);
  timelineRange.value = selectedIndex;
  renderTimeline(filteredEvents);
  renderMap(filteredEvents);
  updateDetails(filteredEvents[selectedIndex]);
  visibleCount.textContent = `${filteredEvents.length} visible`;
  mapCount.textContent = `${filteredEvents.length} mapped moments`;
  emptyState.style.display = filteredEvents.length ? "none" : "block";
  timeline.style.display = filteredEvents.length ? "grid" : "none";
  if (filteredEvents.length) {
    setTimeout(() => selectEvent(selectedIndex, { fly: false, openPopup: false, scrollCard: false, animateRoute: false }), 50);
  }
}

searchInput.addEventListener("input", () => {
  selectedIndex = 0;
  stopPlayer();
  render();
});

playBtn.addEventListener("click", togglePlayer);
nextBtn.addEventListener("click", () => { stopPlayer(); nextEvent(); });
prevBtn.addEventListener("click", () => { stopPlayer(); prevEvent(); });
timelineRange.addEventListener("input", () => {
  stopPlayer();
  selectEvent(Number(timelineRange.value), { fly: true, openPopup: true, scrollCard: true, animateRoute: true });
});

renderCityChain();
initMap();
render();
