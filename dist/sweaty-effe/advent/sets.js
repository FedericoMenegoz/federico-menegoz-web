// Add each day's SoundCloud link here, then publish dist/ again.
// Each day supports image and imageAlt fields; leave image empty until artwork is ready.
// Optional tracks: [{ artist, title, bandcamp }], in playlist order.
// Dates open at midnight in Europe/Rome. Future links stay locked in the UI.
(() => {
const finale = {
  url: "https://on.soundcloud.com/5P1pHmOdLo8VFv6BSq", title: "Transmission 22–24",
  tags: ["Dreamy", "Weird", "Psytech", "Raw Techno"]
};
window.ADVENT_CONFIG = {
  startDate: "2026-12-01",
  endDate: "2026-12-24",
  timeZone: "Europe/Rome",
  sets: {
    "2026-12-01": {
      tags: ["Hardgroove", "Groovy", "Driving", "Euphoric"],
      url: "https://on.soundcloud.com/fPo7c92HyuIy5wChZ9", title: "Transmission 01",
      image: "./images/day-01-crystal-rings.png", imageAlt: "Two silver rings with rough rock crystals on glossy black",
      tracks: [
        { artist: "Danny Wabbit", title: "An Homage To House", bandcamp: "https://rawppl.bandcamp.com/track/an-homage-to-house" },
        { artist: "DJ Fuckoff", title: "imma freak", bandcamp: "https://ec2a.bandcamp.com/track/imma-freak" },
        { artist: "DJ HEARTSTRING & BAUGRUPPE90", title: "What Music Felt Like In 2007", bandcamp: "https://djheartstring.bandcamp.com/track/what-music-felt-like-in-2007" },
        { artist: "Burden", title: "B001 (Original Mix)", bandcamp: "https://burdenbandcamp.bandcamp.com/track/b001-original-mix" },
        { artist: "Linus Villa", title: "Rain", bandcamp: "https://linusvilla.bandcamp.com/track/rain" },
        { artist: "Aarayáh", title: "Hide", bandcamp: "https://prtlwrx.bandcamp.com/track/hide" },
        { artist: "Daphni", title: "Shifty", bandcamp: "https://caribouband.bandcamp.com/track/shifty" },
        { artist: "Glaskin feat. Malwina", title: "Reverb", bandcamp: "https://kysh.bandcamp.com/track/glaskin-reverb-feat-malwina" },
        { artist: "BASHKKA", title: "DeFol (Nene H Remix)", bandcamp: "https://umay.bandcamp.com/track/defol-nene-h-remix" },
        { artist: "Kenji Hina", title: "The City Rulez", bandcamp: "https://molekul.bandcamp.com/track/the-city-rulez" }
      ]
    },
    "2026-12-02": {
      tags: ["Raw Techno", "Dark", "Driving"],
      url: "https://on.soundcloud.com/5xxP1VgvHOnhbCalrb", title: "Transmission 02",
      image: "./images/day-02-earrings.png", imageAlt: "Two miniature toilet-paper earrings in the lower-left corner on black",
      tracks: [
        { artist: "DJ これからの緊急災害", title: "Detroit Remain", bandcamp: "https://carouse.bandcamp.com/track/detroit-remain" },
        { artist: "Skodde", title: "Ditto Walk", bandcamp: "https://skodde.bandcamp.com/track/ditto-walk" },
        { artist: "VOICEX", title: "Frequency is a Law", bandcamp: "https://boisha.bandcamp.com/track/frequency-is-a-law" },
        { artist: "Peachlyfe", title: "Fly Boi (CAIVA Remix)", bandcamp: "https://boisha.bandcamp.com/track/fly-boi-caiva-remix" },
        { artist: "Nene H", title: "Intoxicated With Love (Original Mix)", bandcamp: "https://intrepidskin.bandcamp.com/track/intoxicated-with-love" },
        { artist: "Roll Dann", title: "Laboratory (Original Mix)", bandcamp: "https://mord.bandcamp.com/track/laboratory" },
        { artist: "Mark Broom", title: "Raw", bandcamp: "https://markbroom.bandcamp.com/track/raw" },
        { artist: "Ansome", title: "The Smell Of Rabble (Original Mix)", bandcamp: "https://perctrax.bandcamp.com/track/the-smell-of-rabble" },
        { artist: "JoeFarr", title: "Dedicate", bandcamp: "https://artsrecordings.bandcamp.com/track/dedicate" },
        { artist: "Merino", title: "Those Days (Verraco Remix)", bandcamp: "https://herrensauna.bandcamp.com/track/merino-those-days-verraco-remix" }
      ]
    },
    "2026-12-03": {
      tags: ["Electronica", "Bass / Breaks", "Dreamy", "Weird"],
      url: "https://on.soundcloud.com/cpTP0MemSeGPJdwDtA", title: "Transmission 03",
      image: "./images/day-03-marble-cat-v2.png", imageAlt: "White marble beckoning cat on a glossy black background",
      tracks: [
        { artist: "Glenn Astro", title: "Round Three", bandcamp: "https://glennastro.bandcamp.com/track/round-three-2" },
        { artist: "AYA", title: "a fflash gun for a ffiver", bandcamp: "https://physicallysick3.bandcamp.com/track/a-fflash-gun-for-a-ffiver" },
        { artist: "ABSL & Simo Cell", title: "Put Less", bandcamp: "https://voitax.bandcamp.com/track/put-less" },
        { artist: "Daisuke Tanabe", title: "for the twin", bandcamp: "https://daisuketanabe.bandcamp.com/track/for-the-twin" },
        { artist: "TSVI", title: "Sospiro Sospirando", bandcamp: "https://tsvi.bandcamp.com/track/tsvi-sospiro-sospirando" },
        { artist: "Drawbridge", title: "Mama, am I dreaming ?", bandcamp: "https://electricshapes.bandcamp.com/track/mama-am-i-dreaming" },
        { artist: "Dream Sequence", title: "Changement", bandcamp: "https://dreamsequence3000.bandcamp.com/track/changement" },
        { artist: "Morelia, WILDERÍCH", title: "Show My Ass (VIP)", bandcamp: "https://morelia.bandcamp.com/track/show-my-ass-vip" },
        { artist: "Daisuke Tanabe", title: "hard off haul", bandcamp: "https://daisuketanabe.bandcamp.com/track/hard-off-haul" },
        { artist: "Steamboi", title: "Scary but cute", bandcamp: "https://steamboi.bandcamp.com/album/honey-are-you-here" },
        { artist: "Sound System Automatic", title: "Asherah's Love (Ambient Mix)", bandcamp: "https://ssamusic.bandcamp.com/track/asherahs-love-ambient-mix" }
      ]
    },
    "2026-12-04": {
      tags: ["Hardgroove", "Raw Techno", "Groovy", "Driving"],
      url: "https://on.soundcloud.com/vqQ3FUyvAOJYqlnMHx", title: "Transmission 04",
      image: "./images/day-04-black-nails-hand.png", imageAlt: "A hand with glossy black nail polish pointing down to the right on reflective black",
      tracks: [
        { artist: "6 SENSE", title: "planetary defence system", bandcamp: "https://transitionofc.bandcamp.com/track/6-sense-planetary-defence-system" },
        { artist: "Franco Rossi", title: "Eonia (Vilchezz Remix)", bandcamp: "https://fastadanzarecords.bandcamp.com/track/eonia-vilchezz-remix" },
        { artist: "lacchesi", title: "the side quest", bandcamp: "https://maisoncloserecords.bandcamp.com/track/lacchesi-the-side-quest" },
        { artist: "Vinicius Honorio", title: "Gunz Blazin", bandcamp: "https://viniciushonorio.bandcamp.com/track/gunz-blazin" },
        { artist: "Yanamaste", title: "Ohohoi", bandcamp: "https://mutual-rytm.bandcamp.com/track/ohohoi" },
        { artist: "Sicion", title: "Collide", bandcamp: "https://rawppl.bandcamp.com/track/collide" },
        { artist: "Danny Wabbit", title: "Cash Or Credit (Original Mix)", bandcamp: "https://onirecordings.bandcamp.com/track/cash-or-credit-original-mix" },
        { artist: "Nørbak", title: "Lobo", bandcamp: "https://biterecords.bandcamp.com/track/lobo" },
        { artist: "Dog on Acid", title: "I Used to Dream", bandcamp: "https://casualtreatment.bandcamp.com/track/i-used-to-dream" },
        { artist: "Len Faki", title: "Sexuality (My Reality)", bandcamp: "https://lenfaki.bandcamp.com/track/sexuality-my-reality" }
      ]
    },
    "2026-12-05": {
      tags: ["House", "Electronica", "Bass / Breaks", "Dreamy"],
      url: "https://soundcloud.com/sweaty-effe/f-5/s-z7UC05PgoXk", title: "Transmission 05",
      image: "./images/day-05-embers.png", imageAlt: "A small cluster of glowing wood embers covered in white ash on reflective black",
      tracks: [
        { artist: "Ballet Mechanique", title: "Echo Catcher", bandcamp: "https://epmmusic.bandcamp.com/track/echo-catcher-2" },
        { artist: "LDLDN", title: "General Principle", bandcamp: "https://naturalfrequencyrecords.bandcamp.com/track/general-principle" },
        { artist: "Call Super", title: "All We Have Is Glue", bandcamp: "https://callsuper.bandcamp.com/track/all-we-have-is-glue" },
        { artist: "Make A Dance", title: "Young Man", bandcamp: "https://makeadance.bandcamp.com/track/young-man" },
        { artist: "Dauwd", title: "Idris (Original Mix)", bandcamp: "https://psssh.bandcamp.com/track/idris" },
        { artist: "Dawn Razor", title: "Cutz Kids", bandcamp: "https://holdinghandsrecords.bandcamp.com/track/cutz-kids" },
        { artist: "Efdemin", title: "Signal to Noise", bandcamp: "https://ostgut.bandcamp.com/track/signal-to-noise" },
        { artist: "Overmono", title: "If U Ever (Original Mix)", bandcamp: "https://overmono.bandcamp.com/track/if-u-ever" }
      ]
    },
    "2026-12-06": {
      tags: ["Hardgroove", "Groovy", "Driving"],
      url: "https://on.soundcloud.com/JcsDMBqnu94A6FLvkK", title: "Transmission 06",
      image: "./images/day-06-red-fiat-panda.png", imageAlt: "A classic red first-generation Fiat Panda in three-quarter view on reflective black",
      tracks: [
        {"artist": "Bours?", "title": "Salsita", "bandcamp": "https://rawppl.bandcamp.com/track/salsita"},
        {"artist": "Danny Wabbit", "title": "The Man With The Sauce (Original Mix)", "bandcamp": "https://onirecordings.bandcamp.com/track/the-man-with-the-sauce-original-mix"},
        {"artist": "swooh & BXTR", "title": "Say You Will (BXTR Remix)", "bandcamp": "https://rawppl.bandcamp.com/track/say-you-will-bxtr-remix"},
        {"artist": "Sicion & Maris Shilton", "title": "The Outset", "bandcamp": "https://rawppl.bandcamp.com/track/the-outset"},
        {"artist": "Vixen", "title": "Maladaptive Daydreamer (Schacke's Swedish Forest Mix)", "bandcamp": ""},
        {"artist": "Glok", "title": "I Miss Getting Drunk", "bandcamp": "https://valor-series.bandcamp.com/track/i-miss-getting-drunk"},
        {"artist": "Rizla Ops", "title": "Physiker", "bandcamp": "https://voitax.bandcamp.com/track/physiker"},
        {"artist": "Klaps", "title": "Se Cura", "bandcamp": "https://deadlinerec.bandcamp.com/track/se-cura"},
        {"artist": "PŌNKY", "title": "PENTHOUSE SIDEQUEST", "bandcamp": "https://bcco.bandcamp.com/track/penthouse-sidequest"},
        {"artist": "Nathan Alexander", "title": "Breakdown", "bandcamp": "https://hardlinesounds.bandcamp.com/track/breakdown"}
      ]
    },
    "2026-12-07": {
      tags: ["House", "Electronica", "Bass / Breaks", "Groovy", "Weird"],
      url: "https://on.soundcloud.com/25zaC6ryMG7EtXsack", title: "Transmission 07",
      image: "./images/day-07-floating-cherub-v2.png", imageAlt: "A tiny plump curly-haired cherub with white feathered wings and an ivory drape floating in a large black space",
      tracks: [
        { artist: "Rhyw", title: "Engine Track", bandcamp: "https://rhyw.bandcamp.com/track/engine-track" },
        { artist: "Midland", title: "Drift Into The Algorithm", bandcamp: "https://midlandsound.bandcamp.com/track/drift-into-the-algorithm" },
        { artist: "Outsider", title: "Stick Shift", bandcamp: "https://outsiderspeaks.bandcamp.com/track/stick-shift" },
        { artist: "Boulderhead", title: "I Need Space (ft. Overnite Oates)", bandcamp: "https://boulderhead.bandcamp.com/track/i-need-space-ft-overnite-oates" },
        { artist: "Cloudsteppers (Ciel & Dan Only)", title: "Diva Loops", bandcamp: "https://x-kalay.bandcamp.com/track/diva-loops" },
        { artist: "Dream Sequence", title: "Gary Rave", bandcamp: "https://dreamsequence3000.bandcamp.com/track/gary-rave" },
        { artist: "Dog on Acid", title: "No Exceptions", bandcamp: "https://casualtreatment.bandcamp.com/track/no-exceptions" },
        { artist: "Aarayáh", title: "Hide", bandcamp: "https://prtlwrx.bandcamp.com/track/hide" },
        { artist: "Antigone & AWB", title: "Lost In Translation", bandcamp: "https://maisoncloserecords.bandcamp.com/track/antigone-lost-in-translation" }
      ]
    },
    "2026-12-08": {
      tags: ["Hardgroove", "Trance", "Euphoric"],
      url: "https://on.soundcloud.com/QZLgzxPu6DEHH9IGwA", title: "Transmission 08 — TheJCiana",
      image: "./images/day-08-mary-belt-massager.png", imageAlt: "A ceramic Virgin Mary in ivory and blue robes using a vintage vibrating belt massager with wooden rollers on reflective black",
      tracks: []
    },
    "2026-12-09": {
      tags: ["Hardgroove", "Hypnotic Techno", "Groovy", "Sexy"],
      url: "https://on.soundcloud.com/5TxKhJFQ9wsfoW7UYj", title: "Transmission 09",
      image: "./images/day-09-rotary-phone.png", imageAlt: "An ivory vintage rotary-dial telephone with a coiled cord on reflective black",
      tracks: [
        { artist: "Steffi", title: "Soul Slapper", bandcamp: "https://ostgut.bandcamp.com/track/soul-slapper" },
        { artist: "AK1", title: "Headhunter", bandcamp: "https://molekul.bandcamp.com/track/headhunter" },
        { artist: "Chlär", title: "Internet Soulmate", bandcamp: "https://primalinstinctrec.bandcamp.com/track/internet-soulmate" },
        { artist: "ZARY", title: "Hollow Soul", bandcamp: "" },
        { artist: "b.mod", title: "Phone Lines (Original Mix)", bandcamp: "https://artsrecordings.bandcamp.com/track/phone-lines" },
        { artist: "Alexander Johansson & Mattias Fridell", title: "TWK", bandcamp: "https://truncate.bandcamp.com/track/twk" },
        { artist: "Ellen Allien", title: "Free Society (EA Edit 2)", bandcamp: "https://ellenallien.bandcamp.com/track/free-society-ea-edit-2" },
        { artist: "RAYO", title: "Now (Original Mix)", bandcamp: "https://prospectrec.bandcamp.com/track/rayo-ita-now-original-mix" },
        { artist: "Ken Ishii", title: "Liver Blow (SUDO Remix)", bandcamp: "https://kenishii.bandcamp.com/track/liver-blow-sudo-remix" },
        { artist: "Mario Montero", title: "Red Umhlaba (Original Mix)", bandcamp: "" }
      ]
    },
    "2026-12-10": {
      tags: ["Psytech", "Dreamy", "Dark"],
      url: "https://on.soundcloud.com/H89BAi87MGOCTfGNRl", title: "Transmission 10",
      image: "./images/day-10-moon-earthshine-v3.png", imageAlt: "A small realistic crescent Moon floating above a distant faint reflection, with earthshine revealing its darker Earth-facing surface",
      tracks: [
        { artist: "Luis M", title: "Enchanted valley (Stortebeker Remix)", bandcamp: "https://anarkickrecs.bandcamp.com/track/luis-m-enchanted-valley-stortebeker-remix" },
        { artist: "Munstrous", title: "Trentemönster", bandcamp: "https://hypnoticinstincts.bandcamp.com/album/hi003-moonlight-makeout" },
        { artist: "Egomorph", title: "Brain Eaters", bandcamp: "https://anarkickrecs.bandcamp.com/track/egomorph-brain-eaters" },
        { artist: "Munstrous", title: "Monstresque", bandcamp: "https://hypnoticinstincts.bandcamp.com/album/hi003-moonlight-makeout" },
        { artist: "Sonopictorial", title: "Authentic", bandcamp: "https://spandarecords.bandcamp.com/track/authentic" },
        { artist: "Lmx", title: "Wagyu", bandcamp: "https://anarkickrecs.bandcamp.com/track/lmx-wagyu-2" },
        { artist: "Sonopictorial", title: "Unit", bandcamp: "https://spandarecords.bandcamp.com/track/unit" },
        { artist: "Sonopictorial", title: "Hybrid", bandcamp: "https://zenonrecords.bandcamp.com/track/hybrid-2" }
      ]
    },
    "2026-12-11": {
      tags: ["House", "Groovy", "Sexy"],
      url: "https://on.soundcloud.com/XunpiAqOcWkexMZSBx", title: "Transmission 11",
      image: "./images/day-11-cracked-bottle-clay-garden-v2.png", imageAlt: "A cracked glass bottle filled with tiny hand-sculpted green modelling-clay plants, ferns and moss on reflective black",
      tracks: [
        {"artist": "Osmosis Jones", "title": "Hellraiser", "bandcamp": "https://ec2a.bandcamp.com/track/hellraiser"},
        {"artist": "Format:B, Roy Rosenfeld", "title": "Human Dynamo (Original Mix)", "bandcamp": ""},
        {"artist": "Smalltown DJs", "title": "Juice  - Smalltown DJs & Proper Villains", "bandcamp": "https://smalltown-djs.bandcamp.com/track/juice-smalltown-djs-proper-villains"},
        {"artist": "Antss", "title": "Rocca (Original Mix)", "bandcamp": "https://hottrax1.bandcamp.com/track/rocca-1"},
        {"artist": "Nick Hoeppner", "title": "Isp", "bandcamp": "https://ostgut.bandcamp.com/track/isp"},
        {"artist": "Arnold & Lane, Ocean Roulette", "title": "Groove (Original Mix)", "bandcamp": ""},
        {"artist": "Jaden Thompson, Archie Hamilton", "title": "Thirsty Eyes", "bandcamp": "https://pivrecords.bandcamp.com/track/thirsty-eyes"},
        {"artist": "Arnold & Lane", "title": "Snooooo", "bandcamp": "https://dirtybirdrecords.bandcamp.com/track/snooooo"},
        {"artist": "Alfred Czital & Ayu", "title": "Talk To Me", "bandcamp": "https://kalaharioystercult.bandcamp.com/track/talk-to-me"},
        {"artist": "David Grimmer", "title": "The XX - Intro (David Grimmer Remix)", "bandcamp": ""}
      ]
    },
    "2026-12-12": {
      tags: ["Electronica", "Raw Techno", "Weird"],
      url: "https://on.soundcloud.com/2zmZmBcW6UvcOhU1fg", title: "Transmission 12",
      image: "./images/day-12-floating-cloud.png", imageAlt: "A realistic white cumulus cloud floating at the centre of a pure black background",
      tracks: [
        {"artist": "Pariah", "title": "Caterpillar", "bandcamp": "https://pariahuk.bandcamp.com/track/caterpillar"},
        {"artist": "frankydrama", "title": "And One", "bandcamp": "https://frankydrama.bandcamp.com/track/and-one"},
        {"artist": "Leo Pol", "title": "All I Got In Me", "bandcamp": "https://iile.bandcamp.com/track/all-i-got-in-me"},
        {"artist": "Phase Fatale & P.E.A.R.L.", "title": "Broken Nail", "bandcamp": "https://biterecords.bandcamp.com/track/broken-nail"},
        {"artist": "KiNK", "title": "Pocket Piano", "bandcamp": "https://kink-sofia.bandcamp.com/track/pocket-piano"},
        {"artist": "Quelza", "title": "Afternoon Calcium", "bandcamp": "https://ostgut.bandcamp.com/track/afternoon-calcium"},
        {"artist": "Oliver Way", "title": "The Fabulous Mr. Baker", "bandcamp": "https://epmmusic.bandcamp.com/track/the-fabulous-mr-baker"},
        {"artist": "Di.Capa", "title": "Lyden Av Indre", "bandcamp": "https://koslif.bandcamp.com/track/lyden-av-indre"},
        {"artist": "Dj Alex M", "title": "Automize Reality (Original Mix)", "bandcamp": ""},
        {"artist": "DEFTR", "title": "A Glimpse", "bandcamp": "https://npmlabel.bandcamp.com/album/run-away"}
      ]
    },
    "2026-12-13": {
      tags: ["Hardgroove", "Hypnotic Techno", "Groovy"],
      url: "https://on.soundcloud.com/lSdRBFaHFMAKtWxB9A", title: "Transmission 13",
      image: "./images/day-13-lavender-eye-floating.png", imageAlt: "A lavender eye with a hazel iris floating above its soft reflection on black",
      tracks: [
        { artist: "DHÆÜR", title: "No Time", bandcamp: "https://movingpressure.bandcamp.com/track/no-time" },
        { artist: "Fresko", title: "Tragica", bandcamp: "https://hayescollective.bandcamp.com/album/hayes-mixtape-05-by-cravo" },
        { artist: "DJ Swisherman", title: "Kie", bandcamp: "https://transitionofc.bandcamp.com/track/dj-swisherman-kie" },
        { artist: "Jannik Aßfalg", title: "Unaware", bandcamp: "https://bcco.bandcamp.com/album/bccova05" },
        { artist: "Lobster", title: "Silver Sally", bandcamp: "" },
        { artist: "Adam Rajab", title: "Kudi", bandcamp: "https://adamrajab.bandcamp.com/album/dealer" },
        { artist: "Beau Didier", title: "Take 1", bandcamp: "https://molekul.bandcamp.com/track/take-1" },
        { artist: "Conntex", title: "A Space (Original Mix)", bandcamp: "https://binarycells.bandcamp.com/album/bcsdgtl017-selected-cells-04" },
        { artist: "Rhyw", title: "Sharknado", bandcamp: "https://rhyw.bandcamp.com/track/sharknado" },
        { artist: "Chlär", title: "Vital Force", bandcamp: "https://nixxx.bandcamp.com/track/vital-force" }
      ]
    },
    "2026-12-14": {
      tags: ["Bass / Breaks", "Raw Techno", "Weird"],
      url: "https://on.soundcloud.com/695bp8DxqARXM1f0LB", title: "Transmission 14",
      image: "./images/day-14-ear-hoop-v3.png", imageAlt: "An ear with a thick silver hoop and one tiny bead of blood inside the ear canal on glossy black",
      tracks: [
        { artist: "Low End Activist", title: "Wave 03", bandcamp: "https://lowendactivist.bandcamp.com/track/wave-03" },
        { artist: "Trois-Quarts Taxi System", title: "Rat", bandcamp: "https://typelessrecords.bandcamp.com/album/rat" },
        { artist: "Ketch & Hertz Collision", title: "Shift", bandcamp: "https://ketchmusik.bandcamp.com/album/shadows" },
        { artist: "Randomer", title: "Nar (Original Mix)", bandcamp: "https://hemlockrecordings.bandcamp.com/track/nar" },
        { artist: "Jinjé", title: "Idiome feat. Yolanda Wyns", bandcamp: "https://ostgut.bandcamp.com/track/idiome-feat-yolanda-wyns" },
        { artist: "Lucas Boston", title: "Silent Confessions", bandcamp: "https://molekul.bandcamp.com/album/at-m-05" },
        { artist: "Murat Tuncay", title: "SHE (Danny Wabbit Remix)", bandcamp: "https://onirecordings.bandcamp.com/album/she-ep" },
        { artist: "Sweaty Effe", title: "uncomfy_05", bandcamp: "" },
        { artist: "ValaV", title: "Infinite Beats", bandcamp: "https://houseofspunk.bandcamp.com/album/valav-dancing-memories-ep" }
      ]
    },
    "2026-12-15": {
      tags: ["Hypnotic Techno", "Weird", "Dark"],
      url: "https://on.soundcloud.com/HhK5ixx3DNXqx2AVdk", title: "Transmission 15",
      image: "./images/day-15-stink-bug.png", imageAlt: "A crushed green stink bug with a cracked shell on glossy black",
      tracks: [
        { artist: "JoeFarr", title: "In Focus", bandcamp: "https://leisuresystem.bandcamp.com/track/in-focus" },
        { artist: "Klein Zage", title: "Womanhood (Dark Mix)", bandcamp: "https://orphanrecordsradio.bandcamp.com/album/or-va1" },
        { artist: "Verraco", title: "How is this even possible?", bandcamp: "https://verraco.bandcamp.com/track/how-is-this-even-possible" },
        { artist: "Mikrotakt", title: "Dystopian Future (Original Mix)", bandcamp: "https://boisha.bandcamp.com/track/dystopian-future" },
        { artist: "Sol Caballero", title: "Flow Killer", bandcamp: "https://maisoncloserecords.bandcamp.com/track/sol-caballero-flow-killer" },
        { artist: "MAURER", title: "What Time Left", bandcamp: "" },
        { artist: "DJ Smithee & T_st", title: "Daroshki", bandcamp: "https://loopdevilleevn.bandcamp.com/album/ldv01" },
        { artist: "Regent", title: "Encoder", bandcamp: "https://mutual-rytm.bandcamp.com/track/encoder" },
        { artist: "Sweaty Effe", title: "bolle", bandcamp: "" }
      ]
    },
    "2026-12-16": {
      tags: ["Raw Techno", "Trance", "Euphoric", "Driving"],
      url: "https://on.soundcloud.com/c6Evq4XfUrA2va1A2I", title: "Transmission 16",
      image: "./images/day-16-pink-marble-motorcycle.png", imageAlt: "A vintage motorcycle carved from polished pink marble on reflective black",
      tracks: [
        { artist: "Shawn Cartier", title: "IN2 UR CORTEX", bandcamp: "" },
        { artist: "Morelia", title: "Tunnelvision", bandcamp: "https://ravealert.bandcamp.com/track/tunnelvision" },
        { artist: "Maara & Amor Satyr", title: "Off the Wagon", bandcamp: "https://wajang.bandcamp.com/album/spiritual-ambush" },
        { artist: "Funk Tribu", title: "ICE", bandcamp: "https://funktribu.bandcamp.com/track/ice" },
        { artist: "DJ HEARTSTRING", title: "In Your Arms", bandcamp: "https://djheartstring.bandcamp.com/track/in-your-arms" },
        { artist: "Blaame", title: "Dash It (Original Mix)", bandcamp: "" },
        { artist: "Bad Boombox", title: "in berlin we milly rock", bandcamp: "https://badboombox.bandcamp.com/track/in-berlin-we-milly-rock" },
        { artist: "JKS", title: "The Tribe", bandcamp: "https://bcco.bandcamp.com/track/the-tribe-2" },
        { artist: "Alt8", title: "Body Beat", bandcamp: "" },
        { artist: "Marlon Hoffstadt", title: "Stomp Your Feet", bandcamp: "" }
      ]
    },
    "2026-12-17": {
      tags: ["House", "Groovy", "Sexy"],
      url: "https://on.soundcloud.com/9jJmEZkMqbdzN1gt3E", title: "Transmission 17",
      image: "./images/day-17-black-satin-v2.png", imageAlt: "Soft folds of black satin fill the entire frame",
      tracks: [
        { artist: "Adam Swim", title: "Learn To Forget (Fardust Remix)", bandcamp: "https://cascaderecords.bandcamp.com/track/learn-to-forget-fardust-remix" },
        { artist: "Danny McLove", title: "AI No Corrida (Quincy Jones)", bandcamp: "" },
        { artist: "Delay Grounds", title: "Rock Pooling", bandcamp: "https://delaygrounds.bandcamp.com/track/rock-pooling" },
        { artist: "Leo Pol", title: "Bamster", bandcamp: "https://iile.bandcamp.com/track/bamster" },
        { artist: "Pangaea", title: "Installation", bandcamp: "https://pangaeauk.bandcamp.com/track/installation" },
        { artist: "Miss Kittin & The Hacker", title: "Frank Sinatra 2001", bandcamp: "" },
        { artist: "Huggotron", title: "Superboy (Original Mix)", bandcamp: "" },
        { artist: "Shaded", title: "Naughty Mofo", bandcamp: "https://shaded-offical.bandcamp.com/album/naughty-mofo" },
        { artist: "Murat Tuncay", title: "SHE (Answer Code Request Remix)", bandcamp: "https://onirecordings.bandcamp.com/track/she-answer-code-request-remix" },
        { artist: "Ben Hemsley", title: "I Feel Love (Original Mix)", bandcamp: "" }
      ]
    },
    "2026-12-18": {
      tags: ["Hardgroove", "Hypnotic Techno", "Groovy"],
      url: "https://on.soundcloud.com/5tPPO24OXjHD07kb7c", title: "Transmission 18",
      image: "./images/day-18-steak-slides-v2.png", imageAlt: "A thin miniature raw steak holding two clear microscope slides slightly apart against black",
      tracks: [
        { artist: "Eman", title: "Shepha", bandcamp: "https://skeleven.bandcamp.com/album/kapara" },
        { artist: "Gannein", title: "Wukka (Original Mix)", bandcamp: "https://binarycells.bandcamp.com/album/bcsdgtl017-selected-cells-04" },
        { artist: "AgainstMe", title: "Vibe With This", bandcamp: "https://hayescollective.bandcamp.com/album/hayes-mixtape-05-by-cravo" },
        { artist: "Cravo", title: "Lambada", bandcamp: "https://hayescollective.bandcamp.com/album/hayes-mixtape-05-by-cravo" },
        { artist: "The Hacktivist", title: "Reticent", bandcamp: "https://beasoneimprint.bandcamp.com/album/drah-groove" },
        { artist: "Rare Mamba", title: "Rapid Rinse", bandcamp: "https://molekul.bandcamp.com/album/at-m-05" },
        { artist: "bw", title: "Q", bandcamp: "https://floatrecords.bandcamp.com/track/q" },
        { artist: "Patrick Bolton", title: "Prognosis (Damien Schneider Remix)", bandcamp: "https://onnset.bandcamp.com/album/onnst006-patrick-botlon-prognosis-ep" },
        { artist: "Alberto Tolo", title: "Older", bandcamp: "https://albertotololive.bandcamp.com/album/sleepwalker-ep" },
        { artist: "Hanubis", title: "Full Moon", bandcamp: "https://planetrhythm.bandcamp.com/album/full-moon-ep" },
        { artist: "Anika Kunst", title: "Brain Wreck", bandcamp: "https://rodhad.bandcamp.com/album/r-dh-d-presents-solara-melfera-wsnwgbtz011" }
      ]
    },
    "2026-12-19": {
      tags: ["Hypnotic Techno", "Dark"],
      url: "https://on.soundcloud.com/uroHQLapbTCa5SBuIS", title: "Transmission 19",
      illustrationInstagram: "giuma.visualdesign",
      image: "./images/day-19-curved-print.png", imageAlt: "A wind-curled red print of a DJ among planets and stars",
      tracks: [
        { artist: "DisX3", title: "Oscillating Matter", bandcamp: "https://mord.bandcamp.com/album/resonance-studies-ep" },
        { artist: "Cristofeu", title: "Hit", bandcamp: "https://discotecarecords.bandcamp.com/track/hit" },
        { artist: "Ketch & Hertz Collision", title: "Shadows", bandcamp: "https://ketchmusik.bandcamp.com/album/shadows" },
        { artist: "DisX3", title: "Binary Structures", bandcamp: "https://mord.bandcamp.com/album/resonance-studies-ep" },
        { artist: "Arnaud Le Texier", title: "Mormule (Original Mix)", bandcamp: "https://beasoneimprint.bandcamp.com/album/bcsdgtl017-selected-cells-04" },
        { artist: "A.Static", title: "Atlas", bandcamp: "https://beasoneimprint.bandcamp.com/album/prozac" },
        { artist: "Conntex", title: "Jacana", bandcamp: "https://maloer-records.bandcamp.com/album/silent-desire-ep-mlrtrx024" },
        { artist: "Pierce", title: "Vairoc", bandcamp: "https://rodhad.bandcamp.com/album/r-dh-d-presents-solara-melfera-wsnwgbtz011" },
        { artist: "Conntex", title: "Jacana", bandcamp: "https://maloer-records.bandcamp.com/album/silent-desire-ep-mlrtrx024" },
        { artist: "Metapattern", title: "Street Sweeper", bandcamp: "https://hayescollective.bandcamp.com/album/hayes-mixtape-05-by-cravo" },
        { artist: "Pierce", title: "Vairoc", bandcamp: "https://rodhad.bandcamp.com/album/r-dh-d-presents-solara-melfera-wsnwgbtz011" },
        { artist: "Eman", title: "Midnight Bath", bandcamp: "https://skeleven.bandcamp.com/album/kapara" }
      ]
    },
    "2026-12-20": {
      tags: ["Hypnotic Techno", "Dark"],
      url: "https://on.soundcloud.com/gKmhBin8EADiS63gmm", title: "Transmission 20",
      image: "./images/day-20-box-lamp-v2.png", imageAlt: "A glowing Edison bulb in a black-lined orange and yellow box with neon edges and a red lid reflected on glossy black",
      tracks: [
        { artist: "Judy", title: "Paprika" },
        { artist: "Ma Haiping", title: "Light Flare [MOLST01D]", bandcamp: "https://moleculartechno.bandcamp.com/track/light-flare-molst01d" },
        { artist: "Mabel", title: "Wolf Bat", bandcamp: "https://nehzarecords.bandcamp.com/album/hybrid" },
        { artist: "Marcal", title: "The Elk In The Woods", bandcamp: "https://spaziodisponibile.bandcamp.com/track/the-elk-in-the-woods" },
        { artist: "Mabel", title: "Wolf Bat", bandcamp: "https://nehzarecords.bandcamp.com/album/hybrid" },
        { artist: "Phara", title: "The Andromeda Manoeuvre", bandcamp: "https://soma-records.bandcamp.com/track/the-andromeda-manoeuvre" },
        { artist: "Rhythme", title: "Vortex", bandcamp: "https://overbalance.bandcamp.com/album/viii" },
        { artist: "Slam", title: "Lost Pattern", bandcamp: "https://slam-djs.bandcamp.com/track/lost-pattern" },
        { artist: "Tymotica", title: "Sleep Mechanism", bandcamp: "https://tymotica.bandcamp.com/album/neural-dynamics" },
        { artist: "Unknown artist", title: "Whispers" },
        { artist: "Alberto Tolo", title: "Born To See", bandcamp: "https://albertotololive.bandcamp.com/album/sleepwalker-ep" },
        { artist: "Unknown artist", title: "Whispers" },
        { artist: "Faulter", title: "Perspectives", bandcamp: "https://faulteruk.bandcamp.com/album/obstinacy" }
      ]
    },
    "2026-12-21": {
      tags: ["Hardgroove", "Raw Techno", "Groovy", "Driving"],
      url: "https://on.soundcloud.com/Y2RpvHNK2GdEt3rDo4", title: "Transmission 21",
      image: "./images/day-21-floating-walnut.png", imageAlt: "A golden walnut-coloured brain nestled in half a walnut shell, floating above its reflection on black glass",
      tracks: [
        { artist: "Bjarki", title: "pano party (dressless)" },
        { artist: "burden", title: "perpetual-dub", bandcamp: "https://burdenbandcamp.bandcamp.com/track/perpetual-dub-original-mix" },
        { artist: "Gockel", title: "Jawbreaker (Original Mix)", bandcamp: "https://binarycells.bandcamp.com/album/bcsdgtl017-selected-cells-04" },
        { artist: "jorvv", title: "Lost in Perception" },
        { artist: "Conntex", title: "Kokopelli", bandcamp: "https://conntex.bandcamp.com/album/cnntx002" },
        { artist: "baugruppe90", title: "Torx", bandcamp: "https://molekul.bandcamp.com/track/torx" },
        { artist: "jorvv", title: "Ataraxia" },
        { artist: "baugruppe90", title: "Torx", bandcamp: "https://molekul.bandcamp.com/track/torx" },
        { artist: "GCOD, 13enkei", title: "Strawberry Ice", bandcamp: "https://zimarecords.bandcamp.com/album/gcod-return-of-the-groove-zima001" },
        { artist: "Plug.in", title: "Chau Jacaranda", bandcamp: "https://fastadanzarecords.bandcamp.com/track/chau-jacaranda" }
      ]
    },
    "2026-12-22": {
      ...finale, ribbon: "start",
      image: "./images/day-22-cake.png", imageAlt: "A fresh red velvet Santa hat cake with a whipped cream brim"
    },
    "2026-12-23": {
      ...finale, ribbon: "bow",
      image: "./images/day-23-cake.png", imageAlt: "The Santa hat cake with patches of blue-green mould"
    },
    "2026-12-24": {
      ...finale, ribbon: "end",
      image: "./images/day-24-cake.png", imageAlt: "The Santa hat cake almost entirely covered in fuzzy mould"
    }
  }
};

})();

// Open calendars poll this file. Keep their artwork rules in sync with new images.
(() => {
  const style = window.document?.querySelector('link[rel="stylesheet"][href^="./advent.css"]');
  const href = "./advent.css?v=20261225-3";
  if (style && style.getAttribute("href") !== href) style.setAttribute("href", href);
})();
