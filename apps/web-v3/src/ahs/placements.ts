/** Graduates and employers as shown on the home page: the same people, the same order, logos in place of company names. */
const logo = (f: string, name: string, dark = false) => ({ src: `/ahs/img/logos/${f}`, name, dark });
const lenskart = logo("lenskart.svg", "Lenskart");
const mallaReddy = logo("malla-reddy-university.webp", "Malla Reddy University", true);
const breweries = logo("united-breweries.svg", "United Breweries");

export const graduates = [
  { name: "Resham Verma", photo: "resham", at: lenskart },
  { name: "HariOm Goyal", photo: "hariom", at: lenskart },
  { name: "Apoorva", photo: "apoorva", at: breweries },
  { name: "Sakshi Khanna", photo: "sakshi", at: mallaReddy },
  { name: "Preeti Sharma", photo: "preeti", at: lenskart },
  { name: "Sahbaj Khan", photo: "sahbaj", at: lenskart },
  { name: "Deepika Tanwar", photo: "deepika", at: lenskart },
  { name: "Anshuman Pandey", photo: "anshuman", at: logo("phonak.svg", "Phonak-Sonova") },
];

export const employers = [
  logo("apollo.svg", "Apollo Hospitals"), logo("medanta.svg", "Medanta"), logo("blk.webp", "BLK Super Speciality Hospital"),
  logo("pgimer.webp", "PGIMER Chandigarh"), logo("park-hospital.webp", "Park Hospital"), logo("gtb-hospital.jpg", "GTB Hospital"),
  logo("sai-hospital.webp", "Sai Hospital"), logo("signature-hospital.webp", "The Signature Advanced Super Speciality Hospital"),
  lenskart, logo("phonak.svg", "Phonak"), logo("ekal-opticals.webp", "Ekal Opticals"), logo("healthify.png", "Healthify"),
  logo("haldirams.webp", "Haldiram’s"), breweries, mallaReddy, logo("charotar-university.webp", "Charotar University"),
];
