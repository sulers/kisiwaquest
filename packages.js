(() => {
  const U = (id) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
  const SAF = [
    "photo-1516426122078-c23e76319801",
    "photo-1547471080-7cc2caa01a7e",
    "photo-1523805009345-7448845a9e53",
    "photo-1535338454770-8be927b5a00b",
    "photo-1489392191049-fc10c97e64b6",
    "photo-1551009175-8a68da93d5f9",
  ].map(U);
  const ZAN = [
    "photo-1507525428034-b723cf961d3e",
    "photo-1473116763249-2faaef81ccda",
    "photo-1519046904884-53103b34b206",
    "photo-1506929562872-bb421503ef21",
    "photo-1544551763-46a013bb70d5",
  ].map(U);

  let n = 0;
  const D = (pool, title, shortDesc, longDesc) => {
    const i = n++;
    return {
      title,
      shortDesc,
      longDesc,
      mainImage: pool[i % pool.length],
      extraImages: [pool[(i + 1) % pool.length], pool[(i + 2) % pool.length]],
    };
  };
  const ord = {};
  const L = (
    id,
    type,
    group,
    title,
    amount,
    basis,
    days,
    included = [],
    notIncluded = [],
    from = false,
  ) => ({
    id,
    type,
    group,
    order: (ord[group] = (ord[group] || 0) + 1),
    title,
    pricing: { amount, basis, from },
    days,
    included,
    notIncluded,
  });

  const COMMON = [
    "Private 4x4 Land Cruiser with pop-up roof",
    "Professional English-speaking safari guide",
    "All meals during the safari",
    "Drinking water during game drives",
    "All game drives in the itinerary",
    "Government taxes where applicable",
  ];
  const EXC = [
    "International flights",
    "Travel insurance",
    "Tanzania visa fees",
    "Tips and gratuities",
    "Alcoholic and extra drinks",
    "Personal expenses and souvenirs",
    "Optional activities such as a hot-air balloon safari",
  ];

  const listings = [
    /* ---------- Zanzibar tours (price for 2 people) ---------- */
    L(
      "z-prison-nakupenda",
      "tour",
      "zanzibar-tours",
      "Prison Island and Nakupenda Sandbank",
      280,
      2,
      [
        D(
          ZAN,
          "Prison Island and Nakupenda Sandbank",
          "Giant tortoises, then a sandbank in the middle of the sea.",
          "Take a boat to Prison Island to meet its giant tortoises and see the old quarantine ruins, then continue to Nakupenda sandbank for swimming and sun on a strip of white sand surrounded by open sea.",
        ),
      ],
    ),
    L("z-mnemba", "tour", "zanzibar-tours", "Mnemba Island", 260, 2, [
      D(
        ZAN,
        "Mnemba Island",
        "Snorkel the clear, reef-filled water around Mnemba.",
        "Sail out to Mnemba Island and snorkel in the clear water around it, known for colourful fish and, with luck, dolphins.",
      ),
    ]),
    L(
      "z-jozani-salamu",
      "tour",
      "zanzibar-tours",
      "Jozani and Salamu Cave",
      124,
      2,
      [
        D(
          ZAN,
          "Jozani and Salamu Cave",
          "Red colobus monkeys in the forest, then Salamu Cave.",
          "Walk through Jozani Forest, home of the rare Zanzibar red colobus monkey, then continue to Salamu Cave.",
        ),
      ],
    ),
    L(
      "z-spice-stonetown",
      "tour",
      "zanzibar-tours",
      "Spice Farm and Stone Town",
      220,
      2,
      [
        D(
          ZAN,
          "Spice Farm and Stone Town",
          "Taste Zanzibar’s spices, then wander the old town.",
          "Tour a spice farm to see, smell and taste the spices the island is famous for, then explore Stone Town’s narrow lanes, markets and historic buildings with your guide.",
        ),
      ],
    ),
    L("z-safari-blue", "tour", "zanzibar-tours", "Safari Blue", 290, 2, [
      D(
        ZAN,
        "Safari Blue",
        "A full day of sailing, snorkelling and swimming by dhow.",
        "Spend the day on a traditional dhow around Menai Bay, with sandbanks, snorkelling and swimming along the way.",
      ),
    ]),
    L(
      "z-sunset-shared",
      "tour",
      "zanzibar-tours",
      "Sunset Dhow Cruise (shared)",
      170,
      2,
      [
        D(
          ZAN,
          "Sunset Dhow Cruise (shared)",
          "Watch the sun go down from a traditional dhow.",
          "Sail along the coast on a traditional dhow as the sun sets. This price is for a shared boat. A private cruise is listed separately.",
        ),
      ],
    ),
    L(
      "z-sunset-private",
      "tour",
      "zanzibar-tours",
      "Sunset Dhow Cruise (private)",
      290,
      2,
      [
        D(
          ZAN,
          "Sunset Dhow Cruise (private)",
          "The sunset cruise with the dhow to yourselves.",
          "Sail along the coast on a traditional dhow at sunset on a boat just for you. A shared cruise is listed separately at a lower price.",
        ),
      ],
    ),
    L(
      "z-prison-stonetown",
      "tour",
      "zanzibar-tours",
      "Prison Island and Stone Town",
      220,
      2,
      [
        D(
          ZAN,
          "Prison Island and Stone Town",
          "Tortoises in the morning, the old town after.",
          "Visit Prison Island and its giant tortoises, then explore Stone Town’s lanes, markets and historic buildings with your guide.",
        ),
      ],
    ),
    L(
      "z-nakupenda-stonetown",
      "tour",
      "zanzibar-tours",
      "Nakupenda Sandbank and Stone Town",
      220,
      2,
      [
        D(
          ZAN,
          "Nakupenda Sandbank and Stone Town",
          "Sandbank swimming, then a walk through the old town.",
          "Swim and relax on Nakupenda sandbank, then explore Stone Town’s lanes, markets and historic buildings with your guide.",
        ),
      ],
    ),
    L(
      "z-jetski",
      "tour",
      "zanzibar-tours",
      "Jet Ski Riding",
      50,
      1,
      [
        D(
          ZAN,
          "Jet Ski Riding",
          "Ride across the open water, with or without drone footage.",
          "Prices are per rider. Without drone: 15 minutes $50, 30 minutes $70. With drone footage: 15 minutes $80, 30 minutes $90.",
        ),
      ],
      [],
      [],
      true,
    ),
    L(
      "z-jetcar",
      "tour",
      "zanzibar-tours",
      "Jet Car",
      100,
      1,
      [
        D(
          ZAN,
          "Jet Car",
          "Fast jet-car rides on the water, with a drone option.",
          "Prices are per rider. Without drone: 15 minutes $100, 30 minutes $165. With drone footage: 15 minutes $120, 30 minutes $195.",
        ),
      ],
      [],
      [],
      true,
    ),

    /* ---------- Safari tours (per person) ---------- */
    L("s-mikumi", "tour", "safari-tours", "Mikumi Day Trip Safari", 450, 1, [
      D(
        SAF,
        "Mikumi Day Trip Safari",
        "A full day of game viewing in Mikumi National Park.",
        "Enjoy a game drive in Mikumi National Park with the chance to see elephants, lions, giraffes, zebras and buffaloes, all in one day.",
      ),
    ]),

    /* ---------- Safari packages (per person) ---------- */
    L(
      "sp-serengeti-ngorongoro",
      "package",
      "safari-packages",
      "3 Days Serengeti and Ngorongoro Fly-In Safari",
      2800,
      1,
      [
        D(
          SAF,
          "Zanzibar to Serengeti",
          "Fly from Zanzibar into the Serengeti and start with an afternoon game drive.",
          "Early pick-up from your hotel and a transfer to Zanzibar Airport for the flight to the Serengeti. Meet your guide and set out on an afternoon game drive, then enjoy dinner and the night at a safari lodge or tented camp.",
        ),
        D(
          SAF,
          "Serengeti to Ngorongoro",
          "A morning game drive, a picnic lunch, then the road to Ngorongoro.",
          "After an early breakfast, spend the morning on another game drive across the Serengeti plains. Enjoy a picnic lunch, then drive toward the Ngorongoro Conservation Area for dinner and the night at a nearby lodge.",
        ),
        D(
          SAF,
          "Ngorongoro Crater and home",
          "Descend into the crater, then fly back to Zanzibar.",
          "After an early breakfast, descend into Ngorongoro Crater for a game drive with elephants, lions, zebras, buffaloes and, with luck, the rare black rhino. After a picnic lunch, transfer to Arusha Airport for the flight to Zanzibar and a drop-off at your hotel.",
        ),
      ],
      [
        "Return domestic flights (Zanzibar to Serengeti, Arusha to Zanzibar)",
        "Hotel pick-up and drop-off in Zanzibar",
        "Airport transfers",
        "All park entrance fees and the Ngorongoro Crater service fee",
        "Two nights’ accommodation",
        ...COMMON,
      ],
      [...EXC, "Extra luggage charges"],
    ),
    L(
      "sp-tarangire-serengeti-ngorongoro",
      "package",
      "safari-packages",
      "3 Days Tarangire, Serengeti and Ngorongoro Safari",
      2000,
      1,
      [
        D(
          SAF,
          "Zanzibar to Tarangire and Karatu",
          "Fly to Arusha, then a game drive in Tarangire.",
          "Early hotel pick-up and a flight to Arusha, where you meet your guide. Drive to Tarangire National Park for a game drive among elephants, lions, giraffes and zebras, with a picnic lunch in the park, then dinner and the night in Karatu.",
        ),
        D(
          SAF,
          "Karatu to Serengeti",
          "Cross Ngorongoro and reach the Serengeti plains.",
          "After an early breakfast, drive through the Ngorongoro Conservation Area toward the Serengeti, enjoying the landscape along the way. Game drives on the plains with a picnic lunch, then dinner and the night at a lodge or tented camp.",
        ),
        D(
          SAF,
          "Serengeti, Ngorongoro and home",
          "A crater game drive, then the flight back to Zanzibar.",
          "Drive to the Ngorongoro Conservation Area and descend into the crater to search for the Big Five, including the rare black rhino. After a picnic lunch, drive to Arusha Airport and fly to Zanzibar, with a transfer to your hotel.",
        ),
      ],
      [
        "Return domestic flights (Zanzibar to Arusha and back)",
        "Hotel pick-up and drop-off in Zanzibar",
        "Airport transfers",
        "Tarangire, Serengeti and Ngorongoro park and crater fees",
        "Two nights’ accommodation",
        ...COMMON,
      ],
      [...EXC, "Extra luggage charges"],
    ),
    L(
      "sp-classic-northern",
      "package",
      "safari-packages",
      "4 Days Classic Northern Tanzania Safari",
      2200,
      1,
      [
        D(
          SAF,
          "Arrival in Arusha",
          "Meet your guide and settle in at your Arusha hotel.",
          "Pick-up from Kilimanjaro International or Arusha Airport and a transfer to your hotel. Meet your safari guide, relax, and enjoy dinner and the night in Arusha.",
        ),
        D(
          SAF,
          "Ngorongoro Crater",
          "A full game drive inside the crater, then Karatu for the night.",
          "Drive to the Ngorongoro Conservation Area and descend into the crater for a game drive in search of the Big Five. Picnic lunch inside the crater, then on to Karatu for dinner and the night.",
        ),
        D(
          SAF,
          "Tarangire National Park",
          "A full day among elephants, baobabs and the Tarangire River.",
          "A full-day game drive through Tarangire, known for large herds of elephants, giraffes, zebras, wildebeest and lions, with its baobab trees and river. Picnic lunch in the park, then dinner and the night in Karatu or a nearby lodge.",
        ),
        D(
          SAF,
          "Lake Manyara and Arusha",
          "A forest and lakeshore game drive, then back to Arusha.",
          "Game drive through Lake Manyara’s forest and lakeshore, watching for elephants, baboons, giraffes, hippos, flamingos and the famous tree-climbing lions. After a picnic lunch, drive back to Arusha for a drop-off at your hotel or the airport.",
        ),
      ],
      [
        "Airport pick-up and drop-off",
        "All park entrance fees and Ngorongoro Crater service fees",
        "Three nights’ accommodation",
        ...COMMON,
      ],
      EXC,
    ),
  ];

  /* Transport: add items as { title, desc, price } (price is shown as written, e.g. "$40 per car").
     The Transport section stays hidden while this list is empty. */
  const transport = [];

  const hero = [SAF[0], ZAN[0], SAF[1]].map((u) =>
    u.replace("w=900", "w=1600"),
  );

  window.KQ = { listings, transport, hero };
})();
