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
    id: "the-amber-residence",
    slug: "the-amber-residence",
    title: "The Amber Residence",
    category: "residential",
    categoryLabelEn: "Residential Architecture",
    categoryLabelSq: "Arkitekturë Banim",
    year: "2025",
    locationEn: "podujeve, Kosovo",
    locationSq: "Lugina e Rugovës, Kosovë",
    area: "220 m²",
    clientEn: "Private Residence",
    clientSq: "Residencë Private",
    photographer: "Kosovo Arch Photo",
    summaryEn: "An interior defined by materiality,balance and timeless elegance",
    summarySq: "Një shtëpi alpine monolitike që riinterpreton kullat e tradicionales së gurit përmes gjeometrisë me me minimalizëm të pastër.",
    descriptionEn: [
      "The project explores the relationship between materiality, spatial continuity and contemporary living. Rooted in a philosophy of understated luxury, the design balances architectural precision with warmth and intimacy.Natural wood, expressive marble, bronze-toned finishes and textured fabrics create a cohesive material palette, while transparent partitions and vertical architectural elements define spaces without compromising their visual connection.Sculptural furniture, bespoke joinery and carefully layered lighting introduce rhythm, depth and character throughout the interior. Each space maintains its own identity while contributing to a unified architectural language.The concept goes beyond aesthetics, creating an immersive living environment where functionality, craftsmanship and timeless elegance coexist in harmony.",
      "Internal spaces unfold in a continuous spatial sequence centered around a double-height fireplace hearth. Large frameless glass apertures frame panoramic vistas of alpine pine ridges while shielding the interior from harsh winter winds.",
      "Every detail—from the smoked oak joinery to the raw textured plaster—was crafted by local Kosovo artisans working in close dialogue with DISENO STUDIO's architectural draughtsmen."
    ],
    descriptionSq: [
      "Vendosur në shpatin e thyer të Malit të Rugovës, The Amber Residence qëndron si një kërkim mbi qëndrueshmërinë dhe strehën. Duke u frymëzuar nga kullat historike të gurit, ndërtesa përdor gur bazalti lokal të punuar me dorë mbi strukturë betoni të ekspozuar.",
      "Hapësirat e brendshme zhvillohen në një sekuencë të vazhdueshme hapësinore rreth oxhakut me lartësi të dyfishtë. Dritaret e mëdha pa kornizë kornizojnë pamjet panoramike të kreshtave të pishtave alpine.",
      "Çdo detaj—nga mobiljet me lis të tymosur te suvaja me teksturë me dorë—është punuar nga zejtarë lokalë të Kosovës në dialog të ngushtë me arkitektët e DISENO STUDIO."
    ],
    heroImage: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797170019475-a92qzgm1.jpg",
    heroImageAlt: "View of luxurious villa with modern architectural design",
    gallery: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797170301137-4bb3iqao.jpg",
        alt: "Neo-brutalism inspired building",
        captionEn: "",
        captionSq: "Eksterier monolitik i gurit i integruar në topografinë e malit",
        aspect: "wide"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797170774592-s76b6u0d.jpg",
        alt: "Cozy cabin fireplace in winter",
        captionEn: "",
        captionSq: "Oxhaku qendror me beton të ekspozuar dhe drurë të ngrohtë",
        aspect: "landscape"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797170846823-miv6c38m.jpg",
        alt: "Ocean view bedroom",
        captionEn: "",
        captionSq: "Doma kryesore e gjumit me pamje nga pyjet e pishtave",
        aspect: "portrait"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797170911400-dusd300l.jpg",
        alt: "Modern interior design interior",
        captionEn: "",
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
    title: "Forma Interior",
    category: "interior",
    categoryLabelEn: "Interior Architecture",
    categoryLabelSq: "Arkitekturë Interieri",
    year: "2024",
    locationEn: "Prishtina, Kosovo",
    locationSq: "Prishtinë, Kosovë",
    area: "150 m²",
    clientEn: "Private Art Collector",
    clientSq: "Shtetas Koleksionist Arti",
    photographer: "",
    summaryEn: "A warm,contemporary interior combining travertine textures,natural wood,soft upholstery and sculptural lighting.",
    summarySq: "Një penthouse urban sereni në qendër të Prishtinës që përcakton esencializmin hapësinor përmes suvasë me dorë dhe detajeve prej bronzi.",
    descriptionEn: [
      "The design is rooted in warm minimalism, emphasizing the relationship between natural materials, soft textures and refined proportions.A neutral color palette creates a sense of calm, while wood finishes, travertine surfaces and dark accents introduce depth and contrast. The central multifunctional partition defines the living and dining areas while maintaining an open and connected atmosphere.Carefully selected furniture, organic forms and layered lighting bring character and intimacy to the interior. Bespoke cabinetry and integrated details reinforce both functionality and visual harmony.The concept reflects a timeless approach to interior design, where comfort, materiality and understated sophistication shape the everyday living experience."
    ],
    descriptionSq: [
      "Me lokacion në katet e sipërme të një kompleksi rezidencial me arkitekturë brutaliste në qendër të Prishtinës, ky penthouse prej 320 metrash katrorë u zhvesh tërësisht te struktura për të krijuar një strehë me karakter galerie.",
      "Një seri panelesh rrëshqitëse në lartësi të plotë prej bronzi të patinuar mundësojnë transformimin e hapësirës nga zona private e banimit në një salon ekspozues arti.",
      "Paleta e materialeve është strikt monokromatike: dysheme mikro-sementi në tone grafiti, mure me suva gëlqereje, pajisje alumini të errët dhe tekstile liri."
    ],
    heroImage: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797171755594-stjwvw1l.jpg",
    heroImageAlt: "3d render of a room interior with blank canvas on wall",
    gallery: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797172116339-yr3ttyi0.jpg",
        alt: "3d rendering dining room and kitchen with luxury decor",
        captionEn: "",
        captionSq: "Sallon ekspozimi me ulëse të ulëta dhe tryezë prej travertini",
        aspect: "wide"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797172175433-qop3qfop.jpg",
        alt: "Beautiful kitchen interior design",
        captionEn: "",
        captionSq: "Ishull kuzhine monolitik në lis të tymosur të errët dhe çelik",
        aspect: "landscape"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797172424811-nfu2qczp.jpg",
        alt: "Home entrance with furniture and modern decor",
        captionEn: "",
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
    title: "Urban Silhouette",
    category: "commercial",
    categoryLabelEn: "interior Architecture",
    categoryLabelSq: "Arkitekturë Komerciale",
    year: "2025",
    locationEn: "Prishtina, Kosovo",
    locationSq: "Prishtinë, Kosovë",
    area: "115 m²",
    clientEn: "private",
    clientSq: "Studio & Galeri DISENO STUDIO",
    photographer: "",
    summaryEn: "A sophisticated urban interior combining panoramic city views,expressive marble,warm wood finishes and contemporary furniture.",
    summarySq: "Shtabi kryesor dhe laboratori i materialeve për DISENO STUDIO në Prishtinë, me mure suvaje gëlqereje dhe tryeza pune nga guri.",
    descriptionEn: [
      "The concept explores the relationship between urban surroundings and the intimacy of a private living environment. Expansive windows frame the cityscape, allowing natural light and the surrounding architecture to become part of the interior experience.Warm herringbone flooring, marble surfaces and neutral textiles establish a cohesive material palette, while geometric mirrors and smoked-glass lighting introduce depth, reflection and visual character.The living and dining areas emphasize openness and spatial continuity, while the bedroom adopts a quieter architectural language focused on relaxation and comfort. Expressive terrazzo surfaces introduce a distinctive material identity within the bathroom.The design embodies a contemporary vision of urban living, where refined detailing, material contrasts and thoughtful proportions create a timeless residential atmosphere.",
      "",
      ""
    ],
    descriptionSq: [
      "Projektuar si një manifest fizik i përhershëm për filozofinë e DISENO STUDIO, Atelier i Prishtinës zë një ndërtesë industriale të restored nga mesi i shekullit të 20-të.",
      "Hapësira ndahet në tre zona të veçanta: një galeri publike ekspozuese arkitekture, një bibliotekë materialesh me gurë të papërpunuar dhe drurë, si dhe një studio me qetësi punë për arkitektët.",
      "Drita natyrale hyn përmes paneleve të xhamit me mat, duke krijuar hije gjeometrike mbi tryezat e bashkëpunimit prej lisi."
    ],
    heroImage: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797172865484-tkd4x1ri.jpg",
    heroImageAlt: "Wall made of rectangle even stones",
    gallery: [
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797173338313-sqm4b45t.jpg",
        alt: "Home workspace minimalistic design",
        captionEn: "",
        captionSq: "Zona e projektimit arkitekonik me sipërfaqe pune nga lisi masiv",
        aspect: "wide"
      },
      {
        src: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797173364546-dovoobdr.jpg",
        alt: "Three painted ceramic tiles on table",
        captionEn: "",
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
    title: "Beyond Clinical",
    category: "residential",
    categoryLabelEn: "commercial Architecture",
    categoryLabelSq: "Arkitekturë Banim",
    year: "2024",
    locationEn: "mitrovice, Kosovo",
    locationSq: "Brezovicë, Kosovë",
    area: "100 m²",
    clientEn: "Private",
    clientSq: "Pronë Private",
    photographer: "",
    summaryEn: "A contemporary pharmacy interior defined by fluid geometries,sculptural ceilings,muted earthy tones and distinctive mosaic flooring.",
    summarySq: "Një strehë dimërore me drurë të djegur dhe beton të ekspozuar me pamje nga kreshtat e Maleve të Sharrit.",
    descriptionEn: [
      "The concept challenges the traditional clinical appearance of pharmacies, introducing a softer, more human-centered approach to healthcare environments.Curved architectural elements, rhythmic arches and cylindrical display structures establish a continuous visual language throughout the interior. A palette of muted mauve, warm whites and textured finishes creates an atmosphere of calm and approachability.The sculptural ceiling integrates repetitive geometric forms with ambient lighting, while organic mosaic flooring naturally guides movement throughout the space. Custom shelving and rounded service counters balance product visibility with functionality and spatial fluidity.The design transforms an everyday commercial environment into a distinctive spatial experience, where architectural identity, customer comfort and operational efficiency coexist.",
      "",
      ""
    ],
    descriptionSq: [
      "E pozicionuar në lartësitë alpine të Brezovicës, kjo rezidencë qëndron me diskrecion pranë shpatit të mbuluar me borë. Eksterieri me drurë larix të djegur zhvillon një mbrojtje natyrore që harmonizohet me natyrën.",
      "Atmoshfera e brendshme përqendrohet në ngrohtësinë taktile: mobilje liri të ulëta, oxhak prej gurit bazalt dhe dritare në lartësi të plotë me pamje nga pyjet e pishtave.",
      "Tranzicionet hapësinore janë të qeta, duke lënë dritën e malit të përcaktojë ritmin e ditës."
    ],
    heroImage: "https://storage.googleapis.com/webild/users/user_3NQ5xXzNq5bFF9NnRMbfjBfPs9j/uploaded-1797173887424-ccqirm55.jpg",
    heroImageAlt: "Lonely cabin stands before the mountains covered with snow",
    gallery: [
      {
        src: "https://img.b2bpic.net/free-photo/front-view-interior-room-design-concept_23-2148786479.jpg",
        alt: "Front view of interior room design concept",
        captionEn: "Living room with board-formed concrete fireplace and snowy forest backdrop",
        captionSq: "Dhoma e ditës me oxhak betoni dhe pamje nga pylli me borë",
        aspect: "wide"
      },
      {
        src: "https://img.b2bpic.net/free-photo/white-pillow-bed-with-light-lamp_74190-11947.jpg",
        alt: "White pillow on bed with light lamp",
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
    heroImage: "https://img.b2bpic.net/free-photo/people-working-tech-brand-together_23-2150966169.jpg",
    heroImageAlt: "People working in tech brand together",
    gallery: [
      {
        src: "https://img.b2bpic.net/free-photo/modern-architecture-building-blue-skies_1127-3196.jpg",
        alt: "Modern Architecture Building Blue Skies",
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
    heroImage: "https://img.b2bpic.net/free-photo/grilled-champignons-wooden-board-grey-surface_114579-85756.jpg",
    heroImageAlt: "Grilled champignons on wooden board over grey surface",
    gallery: [
      {
        src: "https://img.b2bpic.net/free-photo/hammocks-umbrellas_1203-409.jpg",
        alt: "Hammocks and umbrellas",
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
    heroImage: "https://img.b2bpic.net/free-photo/closeup-shot-edge-modern-architecture_181624-2022.jpg",
    heroImageAlt: "Closeup shot of the edge of a modern architecture",
    gallery: [
      {
        src: "https://img.b2bpic.net/free-photo/side-view-man-looking-wine-glass_23-2149428836.jpg",
        alt: "Side view man looking at wine glass",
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
    heroImage: "https://img.b2bpic.net/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694029.jpg",
    heroImageAlt: "Luxurious villa with modern architectural design",
    gallery: [
      {
        src: "https://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692243.jpg",
        alt: "Ai generated of modern styled entryway",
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
