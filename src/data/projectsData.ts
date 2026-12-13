export interface ProjectSpec {
  labelEn: string;
  labelSq: string;
  valueEn: string;
  valueSq: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: "residential" | "commercial" | "interior" | "product" | "restoration";
  categoryLabelEn: string;
  categoryLabelSq: string;
  year: string;
  locationEn: string;
  locationSq: string;
  area: string;
  clientEn: string;
  clientSq: string;
  photographer: string;
  summaryEn: string;
  summarySq: string;
  descriptionEn: string[];
  descriptionSq: string[];
  heroImage: string;
  heroImageAlt: string;
  gallery: {
    src: string;
    alt: string;
    captionEn?: string;
    captionSq?: string;
    aspect?: "square" | "landscape" | "portrait" | "wide";
  }[];
  specs: ProjectSpec[];
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "kulla-e-gurit",
    slug: "kulla-e-gurit",
    title: "Kulla e Gurit Residence",
    category: "residential",
    categoryLabelEn: "Residential Architecture",
    categoryLabelSq: "Arkitekturë Banim",
    year: "2025",
    locationEn: "Rugova Valley, Kosovo",
    locationSq: "Lugina e Rugovës, Kosovë",
    area: "680 m²",
    clientEn: "Private Residence",
    clientSq: "Residencë Private",
    photographer: "Kosovo Arch Photo",
    summaryEn: "A monolithic alpine dwelling reinterpreting traditional mountain stone towers through pure minimalist geometry.",
    summarySq: "Një shtëpi alpine monolitike që riinterpreton kullat e tradicionales së gurit përmes gjeometrisë me me minimalizëm të pastër.",
    descriptionEn: [
      "Nestled into the rugged slope of the Rugova Mountains, Kulla e Gurit stands as an inquiry into permanence and shelter. Drawing inspiration from historical vernacular stone towers (Kulla), the building utilizes hand-chiselled local basalt stone layered over insulated exposed concrete structures.",
      "Internal spaces unfold in a continuous spatial sequence centered around a double-height fireplace hearth. Large frameless glass apertures frame panoramic vistas of alpine pine ridges while shielding the interior from harsh winter winds.",
      "Every detail—from the smoked oak joinery to the raw textured plaster—was crafted by local Kosovo artisans working in close dialogue with DISENO STUDIO's architectural draughtsmen."
    ],
    descriptionSq: [
      "Vendosur në shpatin e thyer të Malit të Rugovës, Kulla e Gurit qëndron si një kërkim mbi qëndrueshmërinë dhe strehën. Duke u frymëzuar nga kullat historike të gurit, ndërtesa përdor gur bazalti lokal të punuar me dorë mbi strukturë betoni të ekspozuar.",
      "Hapësirat e brendshme zhvillohen në një sekuencë të vazhdueshme hapësinore rreth oxhakut me lartësi të dyfishtë. Dritaret e mëdha pa kornizë kornizojnë pamjet panoramike të kreshtave të pishtave alpine.",
      "Çdo detaj—nga mobiljet me lis të tymosur te suvaja me teksturë me dorë—është punuar nga zejtarë lokalë të Kosovës në dialog të ngushtë me arkitektët e DISENO STUDIO."
    ],
    heroImage: "photo://minimalist stone alpine villa architecture monolithic concrete facade rugova mountain dusk",
    heroImageAlt: "Kulla e Gurit stone alpine villa exterior facade dusk",
    gallery: [
      {
        src: "photo://minimalist architecture concrete stone exterior rugova valley",
        alt: "Exterior facade view of Kulla e Gurit stone residence",
        captionEn: "Monolithic stone exterior integrated into mountain topography",
        captionSq: "Eksterier monolitik i gurit i integruar në topografinë e malit",
        aspect: "wide"
      },
      {
        src: "photo://minimalist interior living room raw concrete walls fireplace smoked oak floor",
        alt: "Living room with raw concrete walls and central fireplace",
        captionEn: "Central hearth with raw concrete and warm timber joinery",
        captionSq: "Oxhaku qendror me beton të ekspozuar dhe drurë të ngrohtë",
        aspect: "landscape"
      },
      {
        src: "photo://minimalist interior bedroom large window mountain view muted linen bedding",
        alt: "Master bedroom facing mountain vistas",
        captionEn: "Master bedroom overlooking pine forests",
        captionSq: "Doma kryesore e gjumit me pamje nga pyjet e pishtave",
        aspect: "portrait"
      },
      {
        src: "photo://minimalist bathroom honed basalt stone tub natural light skylight",
        alt: "Basalt stone bathroom with natural light",
        captionEn: "Honed basalt tub with overhead sunlight shadow detail",
        captionSq: "Vaskë nga gur bazalti me lojë dritë-hije natyrore",
        aspect: "square"
      }
    ],
    specs: [
      { labelEn: "Structure", labelSq: "Struktura", valueEn: "Exposed Basalt Stone & Reinforced Concrete", valueSq: "Gur Bazalti & Beton i Përforcuar" },
      { labelEn: "Woodwork", labelSq: "Punimet e Drurit", valueEn: "Custom Smoked Solid Oak Joinery", valueSq: "Mobilje me Lis të Tymosur Masiv" },
      { labelEn: "Glazing", labelSq: "Xhamat", valueEn: "Triple-Glazed Frameless Architectural Glass", valueSq: "Xham Arkitektonik Triple Pa Kornizë" },
      { labelEn: "Lighting", labelSq: "Ndriçimi", valueEn: "Integrated Architectural Linear Profiles", valueSq: "Profile Lineare Ndriçuese Arkitektonike" }
    ],
    featured: true
  },
  {
    id: "luan-haradinaj-loft",
    slug: "luan-haradinaj-loft",
    title: "Luan Haradinaj Atelier Loft",
    category: "interior",
    categoryLabelEn: "Interior Architecture",
    categoryLabelSq: "Arkitekturë Interieri",
    year: "2024",
    locationEn: "Prishtina, Kosovo",
    locationSq: "Prishtinë, Kosovë",
    area: "320 m²",
    clientEn: "Private Art Collector",
    clientSq: "Shtetas Koleksionist Arti",
    photographer: "Arbër Rexha",
    summaryEn: "A serene urban penthouse in central Prishtina defining spatial essentialism through raw plaster and custom bronze accents.",
    summarySq: "Një penthouse urban sereni në qendër të Prishtinës që përcakton esencializmin hapësinor përmes suvasë me dorë dhe detajeve prej bronzi.",
    descriptionEn: [
      "Located on the upper stories of a brutalist-era residential complex in central Prishtina, this 320-square-meter penthouse was entirely stripped to its core structure to create an unencumbered gallery-like refuge.",
      "A series of full-height sliding wall planes crafted from patinated dark bronze allow the layout to transform fluidly between private residential quarters and an open exhibition salon for contemporary Kosovar art.",
      "The material palette is strictly monochromatic: micro-cement flooring in graphite tones, lime-plastered walls, brushed dark aluminum fixtures, and linen textiles."
    ],
    descriptionSq: [
      "Me lokacion në katet e sipërme të një kompleksi rezidencial me arkitekturë brutaliste në qendër të Prishtinës, ky penthouse prej 320 metrash katrorë u zhvesh tërësisht te struktura për të krijuar një strehë me karakter galerie.",
      "Një seri panelesh rrëshqitëse në lartësi të plotë prej bronzi të patinuar mundësojnë transformimin e hapësirës nga zona private e banimit në një salon ekspozues arti.",
      "Paleta e materialeve është strikt monokromatike: dysheme mikro-sementi në tone grafiti, mure me suva gëlqereje, pajisje alumini të errët dhe tekstile liri."
    ],
    heroImage: "photo://minimalist architecture penthouse interior living room art gallery lighting low key monochrome",
    heroImageAlt: "Luan Haradinaj Loft interior living space with minimalist furniture",
    gallery: [
      {
        src: "photo://minimalist interior gallery lounge custom sofa travertine table minimalist art",
        alt: "Gallery lounge with bespoke sofa and raw travertine table",
        captionEn: "Exhibition lounge with custom low seating and travertine block table",
        captionSq: "Sallon ekspozimi me ulëse të ulëta dhe tryezë prej travertini",
        aspect: "wide"
      },
      {
        src: "photo://minimalist kitchen dark matte black oak kitchen island minimalist architectural line",
        alt: "Minimalist dark oak kitchen island with seamless joinery",
        captionEn: "Monolithic kitchen island in dark smoked oak and steel",
        captionSq: "Ishull kuzhine monolitik në lis të tymosur të errët dhe çelik",
        aspect: "landscape"
      },
      {
        src: "photo://minimalist dining space dark oak table linen curtains subtle architectural light",
        alt: "Dining area with custom smoked oak dining table",
        captionEn: "Dining room framed by sheer linen drapes and low ambient lighting",
        captionSq: "Zonë ngrënieje e kornizuar nga perde liri dhe ndriçim i ulët ambientues",
        aspect: "portrait"
      }
    ],
    specs: [
      { labelEn: "Flooring", labelSq: "Dyshemeja", valueEn: "Seamless Graphite Micro-Cement", valueSq: "Mikro-Sement Grafiti Pa Lidhje" },
      { labelEn: "Partitioning", labelSq: "Ndarrjet", valueEn: "Custom Patinated Bronze Sliding Walls", valueSq: "Mure Rrëshqitëse nga Bronz i Patinuar" },
      { labelEn: "Furnishings", labelSq: "Mobilimi", valueEn: "Bespoke DISENO STUDIO Furniture Edition 01", valueSq: "Mobilje me Porosi DISENO STUDIO Edicioni 01" }
    ],
    featured: true
  },
  {
    id: "prishtina-atelier-gallery",
    slug: "prishtina-atelier-gallery",
    title: "Minimalist Atelier & Practice Space",
    category: "commercial",
    categoryLabelEn: "Commercial Architecture",
    categoryLabelSq: "Arkitekturë Komerciale",
    year: "2024",
    locationEn: "Prishtina, Kosovo",
    locationSq: "Prishtinë, Kosovë",
    area: "450 m²",
    clientEn: "DISENO STUDIO Practice",
    clientSq: "Studio & Galeri DISENO STUDIO",
    photographer: "Kosovo Arch Photo",
    summaryEn: "The headquarters and material laboratory for DISENO STUDIO in Prishtina, featuring expansive lime-wash walls and stone workbenches.",
    summarySq: "Shtabi kryesor dhe laboratori i materialeve për DISENO STUDIO në Prishtinë, me mure suvaje gëlqereje dhe tryeza pune nga guri.",
    descriptionEn: [
      "Designed as a permanent physical manifesto for DISENO STUDIO's philosophy, the Prishtina Atelier occupies a restored mid-century industrial building.",
      "The space is divided into three distinct zones: a public architectural exhibition gallery, a material reference library featuring raw stone, metal and timber samples, and an quiet draughting studio for the practice's architects.",
      "Natural daylight penetrates through floor-to-ceiling frosted glass panels, casting soft geometric shadows across large oak collaboration tables."
    ],
    descriptionSq: [
      "Projektuar si një manifest fizik i përhershëm për filozofinë e DISENO STUDIO, Atelier i Prishtinës zë një ndërtesë industriale të restored nga mesi i shekullit të 20-të.",
      "Hapësira ndahet në tre zona të veçanta: një galeri publike ekspozuese arkitekture, një bibliotekë materialesh me gurë të papërpunuar dhe drurë, si dhe një studio me qetësi punë për arkitektët.",
      "Drita natyrale hyn përmes paneleve të xhamit me mat, duke krijuar hije gjeometrike mbi tryezat e bashkëpunimit prej lisi."
    ],
    heroImage: "photo://minimalist interior architecture office study studio desk raw stone wall architectural library",
    heroImageAlt: "DISENO STUDIO main workspace and material archive in Prishtina",
    gallery: [
      {
        src: "photo://minimalist architecture office design desk natural light oak table",
        alt: "Architectural studio draughting tables and study zone",
        captionEn: "Architectural draughting station with solid oak work surfaces",
        captionSq: "Zona e projektimit arkitekonik me sipërfaqe pune nga lisi masiv",
        aspect: "wide"
      },
      {
        src: "photo://minimalist material sample library architectural stone wood metals display",
        alt: "Material sample archive wall with stone and timber samples",
        captionEn: "Material library featuring local Kosovo stones, metals and textiles",
        captionSq: "Biblioteka e materialeve me gurë lokalë të Kosovës, metale dhe tekstile",
        aspect: "landscape"
      }
    ],
    specs: [
      { labelEn: "Type", labelSq: "Lloji", valueEn: "Architectural Atelier & Exhibition Space", valueSq: "Atelier Arkitekture & Hapësirë Ekspozuese" },
      { labelEn: "Walls", labelSq: "Muret", valueEn: "Natural Mineral Lime Wash Plaster", valueSq: "Suva Me Baza Minerali Gëlqereje Natyrale" },
      { labelEn: "Tables", labelSq: "Tryezat", valueEn: "Custom Basalt & Smoked Oak Draughting Desks", valueSq: "Tryeza Pune nga Bazalti dhe Lisi i Tymosur" }
    ],
    featured: true
  },
  {
    id: "house-in-brezovica",
    slug: "house-in-brezovica",
    title: "Brezovica Sanctuary Villa",
    category: "residential",
    categoryLabelEn: "Residential Architecture",
    categoryLabelSq: "Arkitekturë Banim",
    year: "2024",
    locationEn: "Brezovica, Kosovo",
    locationSq: "Brezovicë, Kosovë",
    area: "520 m²",
    clientEn: "Private Estate",
    clientSq: "Pronë Private",
    photographer: "Valon Shala",
    summaryEn: "A winter sanctuary of blackened timber and board-formed concrete overlooking the Sharri Mountain peaks.",
    summarySq: "Një strehë dimërore me drurë të djegur dhe beton të ekspozuar me pamje nga kreshtat e Maleve të Sharrit.",
    descriptionEn: [
      "Situated high in the alpine landscape of Brezovica, this residence sits discreetly against snowy slopes. The exterior clad in char-treated Yakisugi larch wood develops a weather-resistant protective skin that harmonizes with mountain bark.",
      "The internal atmosphere focuses on tactile warmth: low-slung linen furniture, dark volcanic basalt stone fireplaces, and floor-to-ceiling triple glazed walls looking out towards white pine forests.",
      "Spatial transitions are understated and quiet, allowing natural mountain light to define morning and evening hours."
    ],
    descriptionSq: [
      "E pozicionuar në lartësitë alpine të Brezovicës, kjo rezidencë qëndron me diskrecion pranë shpatit të mbuluar me borë. Eksterieri me drurë larix të djegur zhvillon një mbrojtje natyrore që harmonizohet me natyrën.",
      "Atmoshfera e brendshme përqendrohet në ngrohtësinë taktile: mobilje liri të ulëta, oxhak prej gurit bazalt dhe dritare në lartësi të plotë me pamje nga pyjet e pishtave.",
      "Tranzicionet hapësinore janë të qeta, duke lënë dritën e malit të përcaktojë ritmin e ditës."
    ],
    heroImage: "photo://minimalist blackened wood architecture villa snow mountain timber chalet dusk",
    heroImageAlt: "Brezovica mountain villa exterior in winter landscape",
    gallery: [
      {
        src: "photo://minimalist chalet interior fireplace dark wood walls glass window snow view",
        alt: "Living area with dark timber walls and floor glass facing snowy pine trees",
        captionEn: "Living room with board-formed concrete fireplace and snowy forest backdrop",
        captionSq: "Dhoma e ditës me oxhak betoni dhe pamje nga pylli me borë",
        aspect: "wide"
      },
      {
        src: "photo://minimalist bedroom low wood bed frame mountain snow light minimal",
        alt: "Minimalist master bedroom with panoramic mountain frame",
        captionEn: "Master sanctuary framed by continuous glass walls",
        captionSq: "Zona e gjumit kornizuar nga dritare te vazhdueshme xhami",
        aspect: "portrait"
      }
    ],
    specs: [
      { labelEn: "Cladding", labelSq: "Veshja", valueEn: "Charred Shou Sugi Ban Larch Timber", valueSq: "Drurë Larix i Djegur Shou Sugi Ban" },
      { labelEn: "Heating", labelSq: "Nxehja", valueEn: "Geothermal Radiant Floor Systems", valueSq: "Sistem Gjeotermik me Nën-Dysheme" }
    ],
    featured: true
  },
  {
    id: "prizren-heritage-pavilion",
    slug: "prizren-heritage-pavilion",
    title: "Prizren Cultural Restoration & Pavilion",
    category: "restoration",
    categoryLabelEn: "Heritage & Restoration",
    categoryLabelSq: "Trashëgimi & Restaurim",
    year: "2023",
    locationEn: "Prizren, Kosovo",
    locationSq: "Prizren, Kosovë",
    area: "750 m²",
    clientEn: "Ministry of Culture / Municipality of Prizren",
    clientSq: "Ministria e Kulturës / Komuna e Prizrenit",
    photographer: "Kosovo Arch Photo",
    summaryEn: "Sensitive intervention within a 19th-century stone courtyard structure transformed into a public cultural center.",
    summarySq: "Intervenim delikat brenda një oborri me gurë të shekullit të 19-të i transformuar në qendër kulturore publike.",
    descriptionEn: [
      "In the historical heart of Prizren, along the Bistrica riverbed, DISENO STUDIO completed the sensitive restoration and extension of a historic Ottoman-era stone complex.",
      "Existing river stone masonry was carefully consolidated using traditional lime mortars, while a contemporary minimalist glass and oxidized steel pavilion was inserted into the courtyard to house artistic performances and community lectures.",
      "The project received national architectural honors for its respectful balance between historical memory and contemporary restraint."
    ],
    descriptionSq: [
      "Në zemrën historike të Prizrenit, përgjatë shtratit të Bistricës, DISENO STUDIO përfundoi restaurimin delikat dhe zgjerimin e një kompleksi historik gurësh.",
      "Struktura e vjetër e gurit u konsolidua me mortaja gëlqereje me metoda tradicionale, ndërsa një pavilion minimalist prej xhami dhe çeliku të oksiduar u vendos në oborr.",
      "Projekti u nderua me çmime kombëtare arkitekture për balancën mes memories historike dhe minimalizmit bashkëkohor."
    ],
    heroImage: "photo://minimalist historical stone courtyard architecture glass pavilion steel restoration prizren",
    heroImageAlt: "Prizren Cultural Pavilion courtyard with restored stone masonry and steel glass intervention",
    gallery: [
      {
        src: "photo://minimalist stone wall restoration steel staircase glass roof exhibition",
        alt: "Restored stone wall with modern steel staircase gallery inside Prizren complex",
        captionEn: "Interplay between 19th-century river stone masonry and slender steel stairs",
        captionSq: "Ndërlidhja mes gurit të shekullit XIX dhe shkallëve minimale prej çeliku",
        aspect: "wide"
      }
    ],
    specs: [
      { labelEn: "Restoration", labelSq: "Restaurimi", valueEn: "Traditional Natural Lime Mortar Consolidation", valueSq: "Konsolidim me Mortajë Gëlqereje Natyrore" },
      { labelEn: "Intervention", labelSq: "Intervenimi", valueEn: "Structural Glass & Weathered Corten Steel", valueSq: "Xham Struktural & Çelik Corten i Oksiduar" }
    ],
    featured: false
  },
  {
    id: "elemental-objects-collection",
    slug: "elemental-objects-collection",
    title: "Elemental Spatial Objects (Edition 01)",
    category: "product",
    categoryLabelEn: "Furniture & Spatial Objects",
    categoryLabelSq: "Mobilje & Objekte Hapësinore",
    year: "2024",
    locationEn: "Prishtina / Milan Design Week",
    locationSq: "Prishtinë / Java e Dizajnit në Milano",
    area: "N/A",
    clientEn: "DISENO STUDIO Editions",
    clientSq: "Botimet DISENO STUDIO",
    photographer: "Arbër Rexha",
    summaryEn: "A limited monolithic furniture collection sculpted from Kosovo basalt, bronze, and solid scorched ash.",
    summarySq: "Një koleksion mobiljesh monolitike të punuara nga gur bazalti i Kosovës, bronz dhe dru i djegur.",
    descriptionEn: [
      "Edition 01 represents DISENO STUDIO's exploration of furniture as architectural micro-structures. Each piece is crafted in limited, numbered series by master stonecutters and metalsmiths in Kosovo.",
      "The collection comprises the Basalt Low Table (carved from a solid block of dark volcanic stone), the Stiffened Ash Lounge Chair (assembled with traditional mortise joints without metal fasteners), and the Cast Bronze Wall Sconce.",
      "The objects emphasize weight, tactile warmth, and timeless geometric proportions that anchor interior spaces."
    ],
    descriptionSq: [
      "Edicioni 01 përfaqëson hulumtimin e DISENO STUDIO mbi mobiljet si mikro-struktura arkitekonike. Çdo pjesë punohet në seri të limituara me numër nga zejtarët e gurit në Kosovë.",
      "Koleksioni përfshin Tryezën e Ulët prej Bazalti (e skulpturuar nga një bllok masiv guri), Karren me Dru me Teksturë dhe Ndriçuesin nga Bronzi.",
      "Objektet theksojnë peshën, ngrohtësinë taktile dhe proporcionet gjeometrike që ankorohen në hapësirë."
    ],
    heroImage: "photo://minimalist stone furniture coffee table solid basalt sculpted object museum exhibition studio",
    heroImageAlt: "Solid basalt stone low table from DISENO STUDIO Edition 01 collection",
    gallery: [
      {
        src: "photo://minimalist chair design dark scorched wood lounge chair sculptural lighting",
        alt: "Sculptural Scorched Ash lounge chair detail",
        captionEn: "Scorched Ash Chair assembled with zero visible mechanical fasteners",
        captionSq: "Karrige me dru të djegur e montuar pa vida të dukshme",
        aspect: "landscape"
      }
    ],
    specs: [
      { labelEn: "Materials", labelSq: "Materialet", valueEn: "Kosovo Volcanic Basalt, Patinated Cast Bronze, Scorched Ash", valueSq: "Bazalt Volkanik i Kosovës, Bronz i Patinuar, Dru i Djegur" },
      { labelEn: "Edition", labelSq: "Edicioni", valueEn: "Limited Series of 12 Numbered Pieces", valueSq: "Seri e Limituar prej 12 Pjesësh të Numëruara" }
    ],
    featured: true
  },
  {
    id: "dukagjini-pavilion-estate",
    slug: "dukagjini-pavilion-estate",
    title: "Dukagjini Valley Winery & Guest House",
    category: "commercial",
    categoryLabelEn: "Commercial Architecture",
    categoryLabelSq: "Arkitekturë Komerciale",
    year: "2025",
    locationEn: "Rahovec, Kosovo",
    locationSq: "Rahovec, Kosovë",
    area: "1,100 m²",
    clientEn: "Dukagjini Estates",
    clientSq: "Pronat Dukagjini",
    photographer: "Valon Shala",
    summaryEn: "An earthen concrete winery integrated into rolling vineyard slopes with subterranean wine aging vaults.",
    summarySq: "Një kantinë me beton të miksuar me dhe natyral e integruar në kodrat me vreshta dhe me bodrume nën-tokësore.",
    descriptionEn: [
      "Set amongst the sun-drenched terraced vineyards of Rahovec, the Dukagjini Pavilion emerges seamlessly from the earth. The building utilizes pigment-dyed rammed concrete mixed with local terracotta soil, anchoring the structure physically to the terrain.",
      "The lower vault maintains constant natural humidity and cool temperatures for oak barrel aging, while the upper glass pavilion provides a contemplative tasting space with views extending across the Dukagjini plain.",
      "Every detail honors agricultural restraint, subterranean tranquility, and shadow."
    ],
    descriptionSq: [
      "E vendosur mes kodrave me vreshta të Rahovecit, Pavilion Dukagjini del me natyrshmëri nga dheu. Ndërtesa përdor beton me ngjyrë natyrore të miksuar me dheun lokal.",
      "Bodrumi i poshtëm mban lagështi natyrore për vjetrimin e verës në fuçi lisi, ndërsa pavilion i sipërm prej xhami ofron hapësirë shijimi me pamje nga rrafshi i Dukagjinit.",
      "Çdo detaj nderon thjeshtësinë bujqësore, qetësinë nëntokësore dhe hijen."
    ],
    heroImage: "photo://minimalist architectural rammed earth concrete pavilion vineyard landscape dusk",
    heroImageAlt: "Dukagjini Valley Winery rammed concrete pavilion exterior at dusk",
    gallery: [
      {
        src: "photo://minimalist subterranean winery barrel aging vault arch light detail",
        alt: "Subterranean wine vault with arched concrete structural ribs",
        captionEn: "Subterranean barrel vault formed with earth-pigmented concrete",
        captionSq: "Bodrum i poshtëm me beton me pigment dheu natyror",
        aspect: "wide"
      }
    ],
    specs: [
      { labelEn: "Materiality", labelSq: "Materialiteti", valueEn: "Rammed Earth-Pigmented Concrete & Basalt Aggregate", valueSq: "Beton i Ngjyrosur me Dhe Natyror & Bazalt" },
      { labelEn: "Function", labelSq: "Funksioni", valueEn: "Winery Vaults, Tasting Salon & Guest Suites", valueSq: "Bodrum Vere, Sallon Shijimi & Suita" }
    ],
    featured: false
  },
  {
    id: "germia-monolith-house",
    slug: "germia-monolith-house",
    title: "Germia Monolith Villa",
    category: "residential",
    categoryLabelEn: "Residential Architecture",
    categoryLabelSq: "Arkitekturë Banim",
    year: "2023",
    locationEn: "Germia Park Edge, Prishtina",
    locationSq: "Rezidenca Germia, Prishtinë",
    area: "490 m²",
    clientEn: "Private Client",
    clientSq: "Klient Privat",
    photographer: "Kosovo Arch Photo",
    summaryEn: "A brutalist-minimalist residence floating above a sloping pine forest plot on the border of Germia National Park.",
    summarySq: "Një rezidencë me arkitekturë minimaliste monolitike mbi pyllin me pishta në kufi të Parkut të Gërmisë.",
    descriptionEn: [
      "Positioned directly at the boundary of Germia Park in Prishtina, the Monolith Villa was designed around three ancient pine trees on the site.",
      "The upper cantilevered volume extends 8 meters over the terrain, offering floating views into the forest canopy. Interior spaces are finished in washed gray clay plaster, brushed steel, and recessed linear warmth.",
      "A serene central atrium garden allows rain and winter snowfall to drop silently into the heart of the home."
    ],
    descriptionSq: [
      "E pozicionuar pranë kufirit të Parkut të Gërmisë në Prishtinë, Monolith Villa u projektua rreth tre pishtave të vjetra në lokacion.",
      "Volumi i sipërm dalës shtrihet 8 metra mbi terren, duke ofruar pamje mbi pyll. Muret e brendshme janë përfunduar me suva balte gri, çelik dhe ndriçim të fshehur.",
      "Një oborr i brendshëm atriumi lejon shiun dhe borën e dimrit të bien me qetësi në zemër të shtëpisë."
    ],
    heroImage: "photo://minimalist cantilever concrete villa architecture pine forest trees dusk",
    heroImageAlt: "Germia Monolith Villa cantilevered concrete volume amidst pine trees",
    gallery: [
      {
        src: "photo://minimalist atrium garden inside concrete house interior pine tree light pool",
        alt: "Central atrium garden with pine tree inside concrete house",
        captionEn: "Central open sky courtyard centered around a preserved pine tree",
        captionSq: "Atrium me qiell të hapur rreth një pishte natyrore të ruajtur",
        aspect: "portrait"
      }
    ],
    specs: [
      { labelEn: "Structure", labelSq: "Struktura", valueEn: "Post-Tensioned Cantilevered Concrete Beam System", valueSq: "Sistem Traresh Betoni i Përforcuar me Dalje" },
      { labelEn: "Finishes", labelSq: "Përfundimet", valueEn: "Natural Grey Clay Plaster & Honed Granite", valueSq: "Suva Balte Natyrore Gri & Granit i Punuar" }
    ],
    featured: false
  }
];
