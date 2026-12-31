/** The school's ten training labs, each from its own page. `stage` is the short version for the learning journey on the school's page. */
import type { ImageMetadata } from "astro";
import { photo } from "./photos";
export type Lab = { slug: string; href: string; title: string; photo: ImageMetadata; alt: string; at?: string; stage?: string[]; text: string[]; groups: [string, string[]][] };
const all: Omit<Lab, "href">[] = [
  {
    slug: "basic-training-kitchen-lab", title: "Basic Training Kitchen", photo: photo("labs/basic-training-kitchen.webp"), alt: "Students in chef's whites round a bench of vegetables with their instructor", at: "ht-p-top",
    stage: ["Knife skills and safe handling of equipment", "Boiling, steaming, grilling, sautéing, frying", "Food hygiene and sanitation"],
    text: ["The foundation of every culinary student's journey begins here, introducing them to the professional kitchen environment."],
    groups: [["What you learn", ["Knife skills and safe handling of kitchen equipment", "Core cooking methods such as boiling, steaming, grilling, sautéing and frying", "Food hygiene, sanitation and discipline in the kitchen", "Ingredient identification and basic seasoning techniques", "Time management and work organisation for efficiency in the kitchen"]]],
  },
  {
    slug: "front-office-lab", title: "Front Office Lab", photo: photo("labs/front-office-lab.webp"), alt: "Students at the reception desk welcoming a guest with flowers",
    stage: ["Reservations, check-in and check-out", "Guest relations and concierge services", "Billing procedures"],
    text: ["The Front Office Lab is a dedicated space designed to replicate the professional environment of a hotel reception area. It serves as a vital training ground where students gain hands-on experience."],
    groups: [["What you learn", ["Front desk operations", "Guest relations", "Reservations", "Check-in and check-out procedures", "Billing", "Concierge services"]]],
  },
  {
    slug: "housekeeping-lab", title: "Housekeeping Lab", photo: photo("labs/housekeeping-lab.webp"), alt: "Students in blazers learning to use a floor-cleaning machine",
    stage: ["Room cleaning and bed-making techniques", "Linen management and flower arrangement", "Inventory control and supervision"],
    text: ["The Housekeeping Lab is a fully equipped training facility that mirrors the operational standards of a star-rated hotel, with practical exposure to the core functions of housekeeping.", "It features model guest rooms and workstations where students learn the importance of attention to detail, hygiene, time management and aesthetic presentation."],
    groups: [["What you learn", ["Room cleaning procedures", "Bed-making techniques", "Linen management", "Flower arrangement and interior upkeep", "Inventory control and supervision", "Modern housekeeping equipment and supplies"]]],
  },
  {
    slug: "model-guest-room", title: "Model Guest Room", photo: photo("labs/model-guest-room.webp"), alt: "Students lined up beside a made bed in the model guest room",
    stage: ["Turndown service and in-room amenities", "Guest requests and service recovery", "Key cards, sensors and digital controls"],
    text: ["The Model Guest Room is a dedicated training facility designed to replicate the standards of modern hotel rooms. It gives students hands-on exposure to the operations of the housekeeping and front office departments, so that they understand the essentials of guest service, room maintenance and hospitality standards.", "It is fully furnished to resemble a standard hotel guest room, with a bedroom, bathroom and amenities, and equipped with professional-grade fixtures, linen, furniture and in-room facilities."],
    groups: [["Housekeeping training", ["Bed-making techniques: single, double, turndown service", "Room cleaning with industry-standard equipment and chemicals", "Laundry management, linen exchange and inventory control", "Guest safety, hygiene and eco-friendly housekeeping practices"]], ["Front office and guest interaction", ["Rooming procedures, check-in and check-out simulations, and guest requests", "Complaint handling, service recovery and etiquette", "Role plays for communication and service delivery"]], ["Attention to detail", ["Aesthetics, décor and ambience for a welcoming environment", "Flower arrangement, in-room amenities and personalised touches"]], ["Sustainability and innovation", ["Energy conservation, green cleaning products and linen reuse programmes", "Smart room technologies: key cards, sensors, digital controls"]]],
  },
  {
    slug: "ambrosia-lab", title: "Ambrosia Training Restaurant", photo: photo("labs/ambrosia-training-restaurant.webp"), alt: "Students serving a table of guests at Ambrosia",
    stage: ["About 92 covers, in a fine-dining setting", "Table setting and order taking", "Guest service etiquette and menu planning"],
    text: ["Ambrosia is the school's flagship training restaurant, a live learning laboratory for students specialising in food and beverage service. Designed to reflect the ambience of a contemporary fine-dining establishment, it gives students real-time exposure to restaurant operations, guest service etiquette, table setting, order taking and menu planning. The restaurant has approximately 92 covers.", "A key feature of Ambrosia is its fully functional bar setup, where students are trained in the fundamentals of bar service and mixology."],
    groups: [["At the bar", ["Beverage knowledge: beverage classifications, wine service and responsible alcohol service", "Mixology training: cocktail preparation, mocktail innovation and flair bartending", "Bar hygiene: cleanliness, organisation and safety in bar operations"]]],
  },
  {
    slug: "training-bar", title: "Training Bar", photo: photo("labs/training-bar.webp"), alt: "A student bartender straining a blue cocktail",
    stage: ["Beverage classification and wine service", "Cocktails, mocktails and flair bartending", "Bar hygiene and responsible service"],
    text: ["The Training Bar gives students hands-on exposure to the art and science of bartending and beverage management. It is a specialised laboratory that replicates a professional bar setup, helping students gain both practical skills and theoretical knowledge.", "It is equipped with modern bar tools, glassware and beverage dispensing systems."],
    groups: [["What you learn", ["Mixology: classic and contemporary cocktails, mocktails and innovative beverages", "Beverage knowledge: spirits, liqueurs, wines, beers and non-alcoholic drinks", "Service skills: responsible service, customer interaction, flair bartending and presentation", "Bar operations: inventory control, costing, bar layout, hygiene and safety practices", "Creativity: innovation in recipe development and beverage presentation"]]],
  },
  {
    slug: "bakery-confectionery-kitchen-lab", title: "Bakery & Confectionery Kitchen", photo: photo("labs/bakery-kitchen.webp"), alt: "Students and a chef finishing cakes at a marble bench", at: "ht-p-top",
    stage: ["Breads, cakes, pastries and laminated doughs", "Sugar work and chocolate tempering", "Deck ovens, proofers and mixers"],
    text: ["A specialised unit where baking science blends with creativity."],
    groups: [["What you learn", ["Bread-making, cakes, pastries and cookies", "Sugar work, chocolate tempering and decorative presentation", "Classical and contemporary desserts", "Artisan bakery products such as sourdoughs and laminated doughs", "Professional bakery equipment such as deck ovens, proofers and mixers"]]],
  },
  {
    slug: "advance-training-kitchen-lab", title: "Advanced Training Kitchen", photo: photo("labs/advance-training-kitchen.webp"), alt: "Students watching a pan flame in the advanced kitchen", at: "ht-p-top",
    stage: ["Cooking for banquets and large events", "International, regional and fusion cuisines", "The kitchen brigade: teamwork and supervision"],
    text: ["For students progressing beyond the basics, this kitchen focuses on professional-level production and catering."],
    groups: [["What you learn", ["Quantity food production for banquets, cafeterias and large events", "Menu planning and standardisation for large-scale cooking", "Cost control, purchasing and resource management", "International, regional and fusion cuisines", "Teamwork, supervision, kitchen hierarchy and the brigade system"]]],
  },
  {
    slug: "cultivated-farm", title: "Cultivated Farm", photo: photo("labs/cultivation-farm.jpg"), alt: "A student in chef's whites picking a red cabbage", at: "ht-p-top",
    stage: ["Vegetables, herbs and fruit grown organically for the kitchens", "Composting, soil and crop cycles", "Farm-to-table cooking with local produce"],
    text: ["The Cultivated Farm is a learning platform where students connect directly with nature and sustainable practices. Spread across a dedicated area within the campus, it is maintained and nurtured by students under the guidance of faculty experts."],
    groups: [["What the farm is for", ["Fresh produce: seasonal vegetables, herbs and fruits cultivated organically for the training kitchens and practical sessions", "Sustainability: organic farming methods, composting and eco-friendly agricultural techniques", "Farm to table: the direct relationship between cultivation and culinary applications, and the value of local, fresh ingredients", "Skill development: crop cycles, soil management, irrigation and pest control", "Research and innovation: sustainable farming techniques and awareness of food security"]]],
  },
  {
    slug: "studio-kitchen-lab", title: "Studio Kitchen", photo: photo("labs/studio-kitchen.webp"), alt: "Students in chef's whites tasting and cooking behind a counter of vegetables", at: "ht-p-top",
    text: ["A modern, industry-inspired training kitchen that emphasises culinary innovation, live demonstrations and research.", "It is equipped with cooking ranges, display counters and multimedia facilities for recording and streaming."],
    groups: [["What happens here", ["Interactive cooking demonstrations and live sessions with chefs and industry experts", "Experiments with new ingredients, plating styles and modern gastronomy", "Fine dining presentations, signature dish creation and chef's table experiences", "Culinary competitions, workshops, food styling and photo shoots", "Research in modern culinary trends: plant-based menus, health-focused cuisine, molecular gastronomy"]]],
  },
];
export const labs: Lab[] = all.map((l) => ({ ...l, href: `/htm/${l.slug}` }));
