const books = [
  {
    "id": "dune",
    "title": "Dune",
    "year": 1965,
    "series": "The Dune Chronicles",
    "order": 14,
    "tag": "The desert chooses its own.",
    "story": "House Atreides trades the oceans of Caladan for the most valuable desert in the universe. When his father’s enemies close in, young Paul must learn the ways of the people who call that desert home.",
    "path": "dune"
  },
  {
    "id": "messiah",
    "title": "Dune Messiah",
    "year": 1969,
    "series": "The Dune Chronicles",
    "order": 16,
    "tag": "An emperor is a prisoner of tomorrow.",
    "story": "Paul Atreides can see the future, but his visions offer little comfort. As a conspiracy takes shape around the throne, the most dangerous gift he receives is a familiar face.",
    "path": "dune-messiah"
  },
  {
    "id": "children",
    "title": "Children of Dune",
    "year": 1976,
    "series": "The Dune Chronicles",
    "order": 18,
    "tag": "Two heirs. A thousand lives within.",
    "story": "The Atreides twins are nine years old and remember lives that ended centuries ago. While their aunt Alia rules in their name, Leto and Ghanima plan a dangerous escape into the last wild reaches of the desert.",
    "path": "children-of-dune"
  },
  {
    "id": "emperor",
    "title": "God Emperor of Dune",
    "year": 1981,
    "series": "The Dune Chronicles",
    "order": 19,
    "tag": "Immortality has a price.",
    "story": "For 3,500 years, Leto II has held humanity in a ruthless peace. His body is becoming a sandworm. His empire is becoming a garden. And somewhere in that garden, a young rebel named Siona has escaped his sight.",
    "path": "god-emperor-of-dune"
  },
  {
    "id": "heretics",
    "title": "Heretics of Dune",
    "year": 1984,
    "series": "The Dune Chronicles",
    "order": 20,
    "tag": "The lost have come home.",
    "story": "The descendants of the Scattering are returning with weapons the old empire has never seen. On Rakis, a girl steps into the path of a sandworm and gives it an order. The Sisterhood wants to know why it obeys.",
    "path": "heretics-of-dune"
  },
  {
    "id": "chapterhouse",
    "title": "Chapterhouse: Dune",
    "year": 1985,
    "series": "The Dune Chronicles",
    "order": 21,
    "tag": "To save a world, make a desert.",
    "story": "The Bene Gesserit are running out of places to hide. As the Honored Matres hunt them from planet to planet, Mother Superior Odrade sacrifices the orchards of her last sanctuary to raise something beneath the sand.",
    "path": "chapterhouse-dune"
  },
  {
    "id": "atreides",
    "title": "House Atreides",
    "year": 1999,
    "series": "Prelude to Dune",
    "order": 7,
    "tag": "Before the son, the father.",
    "story": "Young Leto leaves Caladan to study on the machine world of Ix. When an invasion tears his new home apart, the future duke must decide what he is prepared to risk for a family that is not his own.",
    "path": "house-atreides"
  },
  {
    "id": "harkonnen",
    "title": "House Harkonnen",
    "year": 2000,
    "series": "Prelude to Dune",
    "order": 8,
    "tag": "A grudge can outlive a dynasty.",
    "story": "The Baron tightens his grip on Arrakis as Duke Leto shelters the displaced heirs of Ix. On Giedi Prime, a child named Gurney Halleck learns what a Harkonnen debt costs.",
    "path": "house-harkonnen"
  },
  {
    "id": "corrino",
    "title": "House Corrino",
    "year": 2001,
    "series": "Prelude to Dune",
    "order": 9,
    "tag": "The throne has a secret.",
    "story": "Emperor Shaddam believes he can break the desert’s hold on his empire. While his scientists race to make spice in secret, Lady Jessica faces an order that would determine the future of House Atreides.",
    "path": "house-corrino"
  },
  {
    "id": "jihad",
    "title": "The Butlerian Jihad",
    "year": 2002,
    "series": "Legends of Dune",
    "order": 1,
    "tag": "A machine cannot measure grief.",
    "story": "Across a thousand worlds, thinking machines have reduced humanity to a resource. One act of cruelty on Earth turns Serena Butler’s private loss into a call to arms that no machine can silence.",
    "path": "the-butlerian-jihad"
  },
  {
    "id": "crusade",
    "title": "The Machine Crusade",
    "year": 2003,
    "series": "Legends of Dune",
    "order": 2,
    "tag": "The war has learned our names.",
    "story": "A generation into the war, the machines know how humanity fights. On a distant research world, Norma Cenva pursues a discovery that could bring the stars close enough to change the battlefield forever.",
    "path": "the-machine-crusade"
  },
  {
    "id": "corrin",
    "title": "The Battle of Corrin",
    "year": 2004,
    "series": "Legends of Dune",
    "order": 3,
    "tag": "Victory will divide us.",
    "story": "The last great machine stronghold is within reach. Between the human fleet and its target lie ships full of captives. Two commanders disagree on the cost of victory, and two families will remember the decision for millennia.",
    "path": "the-battle-of-corin"
  },
  {
    "id": "hunters",
    "title": "Hunters of Dune",
    "year": 2006,
    "series": "Dune 7",
    "order": 22,
    "tag": "Even the void has eyes.",
    "story": "Duncan Idaho pilots a stolen no-ship beyond the reach of the old empire. A strange net tightens around the fugitives. To find out who is hunting them, the passengers begin bringing the dead back to life.",
    "path": "hunters-of-dune-2"
  },
  {
    "id": "sandworms",
    "title": "Sandworms of Dune",
    "year": 2007,
    "series": "Dune 7",
    "order": 23,
    "tag": "The last road leads to sand.",
    "story": "The enemy that drove humanity back from the Scattering has found the wandering no-ship. As old rivals awaken in new bodies, the survivors carry a living piece of Arrakis into the final confrontation.",
    "path": "sandworms-of-dune-3"
  },
  {
    "id": "paul",
    "title": "Paul of Dune",
    "year": 2008,
    "series": "Heroes of Dune",
    "order": 15,
    "tag": "The boy behind the banner.",
    "story": "The fighting spreads far beyond Arrakis as Paul takes the imperial throne. Between reports from the front, the new emperor remembers the first war he ever fought, at his father’s side on Caladan.",
    "path": "paul-of-dune-2"
  },
  {
    "id": "winds",
    "title": "The Winds of Dune",
    "year": 2009,
    "series": "Heroes of Dune",
    "order": 17,
    "tag": "He walked away. The storm stayed.",
    "story": "Word reaches Caladan that Paul has vanished into the desert. Lady Jessica returns to Arrakis to find a daughter holding an empire together and an old friend of her son facing execution.",
    "path": "winds-of-dune-2"
  },
  {
    "id": "sisterhood",
    "title": "Sisterhood of Dune",
    "year": 2012,
    "series": "The Great Schools of Dune",
    "order": 4,
    "tag": "Power begins in a whisper.",
    "story": "With thinking machines outlawed, a school on Rossak teaches women to master every nerve in their bodies. A young Valya Harkonnen sees a way to turn that discipline into a weapon against her family’s oldest enemy.",
    "path": "sisterhood-of-dune-2"
  },
  {
    "id": "mentats",
    "title": "Mentats of Dune",
    "year": 2014,
    "series": "The Great Schools of Dune",
    "order": 5,
    "tag": "Trust no mind but your own.",
    "story": "On Lampadas, Gilbertus Albans teaches students to think like the machines humanity destroyed. Outside the gates, a movement against technology is gathering strength. Inside, the headmaster is hiding his first teacher.",
    "path": "mentats-of-dune-2"
  },
  {
    "id": "navigators",
    "title": "Navigators of Dune",
    "year": 2016,
    "series": "The Great Schools of Dune",
    "order": 6,
    "tag": "The stars demand a sacrifice.",
    "story": "The shipping empire of Venport depends on pilots changed forever by spice. As a fanatic threatens the routes between worlds, Norma Cenva must look beyond the next jump and see what will become of her Navigators.",
    "path": "navigators-of-dune-2"
  },
  {
    "id": "duke",
    "title": "The Duke of Caladan",
    "year": 2020,
    "series": "The Caladan Trilogy",
    "order": 11,
    "tag": "An ocean away from war.",
    "story": "Duke Leto is a guest at an imperial celebration when an attack turns the gathering into a battlefield. To protect the world that raised him, he must enter the confidence of the man behind it.",
    "path": "the-duke-of-caladan"
  },
  {
    "id": "lady",
    "title": "The Lady of Caladan",
    "year": 2021,
    "series": "The Caladan Trilogy",
    "order": 12,
    "tag": "Her first betrayal was love.",
    "story": "Years after she defied the Sisterhood to give Leto a son, Jessica is summoned away from Caladan. A new assignment forces her to live the life the Bene Gesserit intended, far from the family she chose.",
    "path": "the-lady-of-caladan-2"
  },
  {
    "id": "heir",
    "title": "The Heir of Caladan",
    "year": 2022,
    "series": "The Caladan Trilogy",
    "order": 13,
    "tag": "The sea is all he knows.",
    "story": "With his father deep undercover and his mother gone, Paul must stand for House Atreides. The young heir’s first test of command comes on the rain-soaked world he is about to leave forever.",
    "path": "the-heir-of-caladan"
  },
  {
    "id": "princess",
    "title": "Princess of Dune",
    "year": 2023,
    "series": "Heroes of Dune",
    "order": 10,
    "tag": "Two daughters. One horizon.",
    "story": "Irulan studies the rules of succession in the imperial court. Chani tests the limits of her freedom in the open desert. Two years before the Atreides arrive, both young women are already rewriting the futures their fathers imagined.",
    "path": "princess-of-dune"
  }
];
const films = [
  {
    "id": "dune-1984",
    "title": "Dune",
    "year": 1984,
    "kind": "Film",
    "who": "David Lynch",
    "books": [
      "dune"
    ],
    "trailer": "hzUlXEyvJeA",
    "cast": "Kyle MacLachlan, Francesca Annis, Max von Sydow",
    "story": "An imperial decree delivers Arrakis to House Atreides. It also sets a trap for the duke and his son, Paul. David Lynch’s adaptation compresses the whole first novel into one film, complete with whispered thoughts, baroque machinery and a navigator suspended in spice gas.",
    "url": "https://www.uphe.com/movies/dune",
    "img": "f0"
  },
  {
    "id": "part-one",
    "title": "Dune",
    "year": 2021,
    "kind": "Film",
    "who": "Denis Villeneuve",
    "books": [
      "dune"
    ],
    "trailer": "8g18jFHCLXk",
    "cast": "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac",
    "story": "A boy dreams of a stranger on a planet he has never seen. When House Atreides takes charge of the spice harvest, Paul’s dreams begin to come true. The first film of Villeneuve’s trilogy follows the family from the cold coast of Caladan into the heat of Arrakis.",
    "url": "https://www.warnerbros.com/movies/dune",
    "img": "f1"
  },
  {
    "id": "part-two",
    "title": "Dune: Part Two",
    "year": 2024,
    "kind": "Film",
    "who": "Denis Villeneuve",
    "books": [
      "dune"
    ],
    "trailer": "Way9Dexny3w",
    "cast": "Timothée Chalamet, Zendaya, Austin Butler",
    "story": "Paul learns to cross the open sand with Chani and the Fremen. As their raids bring the spice harvest to a halt, the young fighter faces a terrible choice: remain one of them, or become the prophet so many believe him to be.",
    "url": "https://www.warnerbros.com/movies/dune-part-two",
    "img": "f2"
  },
  {
    "id": "part-three",
    "title": "Dune: Part Three",
    "year": 2026,
    "kind": "Film",
    "who": "Denis Villeneuve",
    "books": [
      "messiah"
    ],
    "trailer": "NdvqHc56lE0",
    "cast": "Timothée Chalamet, Zendaya, Robert Pattinson",
    "story": "Nearly two decades after taking the throne, Paul Atreides faces a conspiracy that reaches into his own household. Old friends return in unfamiliar forms, and every path through the coming storm seems to lead to Chani. Villeneuve closes his trilogy with a reckoning for the emperor.",
    "url": "https://www.warnerbros.com/movies/dune-part-three",
    "img": "f3"
  },
  {
    "id": "miniseries",
    "title": "Frank Herbert’s Dune",
    "year": 2000,
    "kind": "Miniseries",
    "who": "John Harrison",
    "books": [
      "dune"
    ],
    "trailer": "",
    "cast": "Alec Newman, William Hurt, Saskia Reeves",
    "story": "Three nights on the Sci Fi Channel gave the first novel room to breathe. Alongside Paul’s journey into the desert, the series follows Princess Irulan as she begins to piece together what her father has done.",
    "url": "https://www.syfy.com/syfy-wire/remembering-syfys-children-of-dune-miniseries",
    "img": "f4"
  },
  {
    "id": "children-2003",
    "title": "Frank Herbert’s Children of Dune",
    "year": 2003,
    "kind": "Miniseries",
    "who": "Greg Yaitanes",
    "books": [
      "messiah",
      "children"
    ],
    "trailer": "",
    "cast": "Alec Newman, James McAvoy, Susan Sarandon",
    "story": "The first episode takes on Dune Messiah and the plots against Paul. The next two turn to Children of Dune, where the twins Leto and Ghanima face a struggle for succession and a danger hidden in their own memories.",
    "url": "https://www.syfy.com/syfy-wire/remembering-syfys-children-of-dune-miniseries",
    "img": "f5"
  },
  {
    "id": "prophecy",
    "title": "Dune: Prophecy",
    "year": 2024,
    "kind": "TV series",
    "who": "Alison Schapker",
    "books": [
      "sisterhood"
    ],
    "trailer": "",
    "cast": "Emily Watson, Olivia Williams, Travis Fimmel",
    "story": "Ten thousand years before Paul, Valya and Tula Harkonnen seek influence over the imperial bloodline. HBO’s series draws inspiration from Sisterhood of Dune, telling its own story about the rise of the Bene Gesserit.",
    "url": "https://press.wbd.com/us/property/dune-prophecy",
    "img": "f6"
  },
  {
    "id": "jodorowsky",
    "title": "Jodorowsky’s Dune",
    "year": 2013,
    "kind": "Documentary",
    "who": "Frank Pavich",
    "books": [],
    "trailer": "",
    "cast": "Alejandro Jodorowsky, Michel Seydoux, H. R. Giger",
    "story": "In the 1970s, Alejandro Jodorowsky assembled artists, actors and an enormous book of storyboards for a Dune that never reached production. Frank Pavich’s documentary opens that book and meets the people who tried to film it.",
    "url": "https://www.sonyclassics.com/jodorowskysdune/",
    "img": "f7"
  }
];
