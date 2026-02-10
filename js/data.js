/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * Data Layer - Contains realistic cost data for all 27 Egyptian governorates
 */

// Governorate data with realistic average costs for tourists
const GOVERNORATE_DATA = {
  "cairo": {
    name: {
      en: "Cairo",
      ar: "القاهرة",
      fr: "Le Caire"
    },
    region: "Lower Egypt",
    avgHotelPrice: 75,     // USD per night for tourist-standard hotel
    avgMealPrice: 15,      // USD per meal for tourist-standard restaurant
    avgTransport: 20,      // USD per day for public/private transport
    avgAttraction: 35,     // USD per attraction (Pyramids, museums)
    minRecommendedDays: 3,
    maxRecommendedDays: 5,
    peakSeason: ["Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 3,        // 1-5 scale (5 being safest)
    touristDensity: 5,     // 1-5 scale (5 being most crowded)
    mainAttractions: ["Pyramids of Giza", "Egyptian Museum", "Khan El Khalili"]
  },
  "giza": {
    name: {
      en: "Giza",
      ar: "الجيزة",
      fr: "Gizeh"
    },
    region: "Lower Egypt",
    avgHotelPrice: 65,
    avgMealPrice: 12,
    avgTransport: 15,
    avgAttraction: 30,
    minRecommendedDays: 2,
    maxRecommendedDays: 4,
    peakSeason: ["Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 4,
    mainAttractions: ["Great Pyramid", "Sphinx", "Solar Boat Museum"]
  },
  "luxor": {
    name: {
      en: "Luxor",
      ar: "الأقصر",
      fr: "Louxor"
    },
    region: "Upper Egypt",
    avgHotelPrice: 70,
    avgMealPrice: 10,
    avgTransport: 25,
    avgAttraction: 40,
    minRecommendedDays: 3,
    maxRecommendedDays: 5,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 4,
    mainAttractions: ["Valley of the Kings", "Karnak Temple", "Luxor Temple"]
  },
  "aswan": {
    name: {
      en: "Aswan",
      ar: "أسوان",
      fr: "Assouan"
    },
    region: "Upper Egypt",
    avgHotelPrice: 60,
    avgMealPrice: 12,
    avgTransport: 20,
    avgAttraction: 35,
    minRecommendedDays: 2,
    maxRecommendedDays: 4,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 3,
    mainAttractions: ["Abu Simbel", "Philae Temple", "Unfinished Obelisk"]
  },
  "alexandria": {
    name: {
      en: "Alexandria",
      ar: "الإسكندرية",
      fr: "Alexandrie"
    },
    region: "Lower Egypt",
    avgHotelPrice: 55,
    avgMealPrice: 14,
    avgTransport: 15,
    avgAttraction: 20,
    minRecommendedDays: 2,
    maxRecommendedDays: 4,
    peakSeason: ["May", "Jun", "Jul", "Aug", "Sep"],
    offSeason: ["Dec", "Jan", "Feb"],
    safetyLevel: 3,
    touristDensity: 3,
    mainAttractions: ["Bibliotheca Alexandrina", "Citadel of Qaitbay", "Montazah Palace"]
  },
  "red-sea": {
    name: {
      en: "Red Sea",
      ar: "البحر الأحمر",
      fr: "Mer Rouge"
    },
    region: "Eastern Desert",
    avgHotelPrice: 120,    // Resort area prices
    avgMealPrice: 25,
    avgTransport: 30,
    avgAttraction: 50,     // Diving/snorkeling activities
    minRecommendedDays: 4,
    maxRecommendedDays: 7,
    peakSeason: ["Dec", "Jan", "Feb", "Mar", "Apr"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 4,
    mainAttractions: ["Hurghada", "Sharm El Sheikh", "Ras Mohamed National Park"]
  },
  "south-sinai": {
    name: {
      en: "South Sinai",
      ar: "جنوب سيناء",
      fr: "Sinaï-Sud"
    },
    region: "Sinai Peninsula",
    avgHotelPrice: 90,
    avgMealPrice: 20,
    avgTransport: 35,
    avgAttraction: 45,
    minRecommendedDays: 3,
    maxRecommendedDays: 6,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 3,
    touristDensity: 4,
    mainAttractions: ["Mount Sinai", "St. Catherine's Monastery", "Diving sites"]
  },
  "north-sinai": {
    name: {
      en: "North Sinai",
      ar: "شمال سيناء",
      fr: "Sinaï-Nord"
    },
    region: "Sinai Peninsula",
    avgHotelPrice: 40,
    avgMealPrice: 8,
    avgTransport: 25,
    avgAttraction: 15,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Apr", "May", "Jun", "Sep", "Oct"],
    offSeason: ["Dec", "Jan", "Feb"],
    safetyLevel: 2,
    touristDensity: 2,
    mainAttractions: ["El Arish", "Mediterranean beaches"]
  },
  "assiut": {
    name: {
      en: "Assiut",
      ar: "أسيوط",
      fr: "Assiout"
    },
    region: "Upper Egypt",
    avgHotelPrice: 35,
    avgMealPrice: 6,
    avgTransport: 12,
    avgAttraction: 10,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Assiut University", "Nile River", "Coptic heritage"]
  },
  "beni-suef": {
    name: {
      en: "Beni Suef",
      ar: "بني سويف",
      fr: "Béni Souef"
    },
    region: "Middle Egypt",
    avgHotelPrice: 30,
    avgMealPrice: 5,
    avgTransport: 10,
    avgAttraction: 8,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Al-Fashn", "Wadi El Rayan", "Hydroelectric dam"]
  },
  "fayoum": {
    name: {
      en: "Fayoum",
      ar: "الفيوم",
      fr: "Fayoum"
    },
    region: "Lower Egypt",
    avgHotelPrice: 40,
    avgMealPrice: 7,
    avgTransport: 15,
    avgAttraction: 20,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 2,
    mainAttractions: ["Qarun Lake", "Wadi Al-Hitan", "Medinet Madi"]
  },
  "minya": {
    name: {
      en: "Minya",
      ar: "المنيا",
      fr: "Minya"
    },
    region: "Upper Egypt",
    avgHotelPrice: 30,
    avgMealPrice: 5,
    avgTransport: 10,
    avgAttraction: 12,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Akhmin", "Tuna el-Gebel", "Beni Hasan"]
  },
  "sohag": {
    name: {
      en: "Sohag",
      ar: "سوهاج",
      fr: "Sohag"
    },
    region: "Upper Egypt",
    avgHotelPrice: 35,
    avgMealPrice: 6,
    avgTransport: 12,
    avgAttraction: 15,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Abydos", "Dendera", "Shanhur Temple"]
  },
  "qena": {
    name: {
      en: "Qena",
      ar: "قنا",
      fr: "Qena"
    },
    region: "Upper Egypt",
    avgHotelPrice: 40,
    avgMealPrice: 7,
    avgTransport: 15,
    avgAttraction: 20,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Dendera Temple", "Qift", "Abydos"]
  },
  "new-valley": {
    name: {
      en: "New Valley",
      ar: "الوادي الجديد",
      fr: "Nouvelle-Vallée"
    },
    region: "Western Desert",
    avgHotelPrice: 50,
    avgMealPrice: 10,
    avgTransport: 40,      // Remote area transport costs
    avgAttraction: 25,
    minRecommendedDays: 3,
    maxRecommendedDays: 4,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 3,
    touristDensity: 1,
    mainAttractions: ["Kharga Oasis", "Dakhla Oasis", "Farafra White Desert"]
  },
  "matrouh": {
    name: {
      en: "Matrouh",
      ar: "مطروح",
      fr: "Matrouh"
    },
    region: "Western Desert",
    avgHotelPrice: 45,
    avgMealPrice: 12,
    avgTransport: 25,
    avgAttraction: 20,
    minRecommendedDays: 3,
    maxRecommendedDays: 5,
    peakSeason: ["May", "Jun", "Jul", "Aug", "Sep"],
    offSeason: ["Dec", "Jan", "Feb"],
    safetyLevel: 3,
    touristDensity: 2,
    mainAttractions: ["Siwa Oasis", "Sidi Abdel Rahman", "Alamayn"]
  },
  "ismailia": {
    name: {
      en: "Ismailia",
      ar: "الإسماعيلية",
      fr: "Ismailia"
    },
    region: "Suez Canal Zone",
    avgHotelPrice: 40,
    avgMealPrice: 8,
    avgTransport: 15,
    avgAttraction: 15,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 2,
    mainAttractions: ["Suez Canal", "Ismailia Lake", "Festival City"]
  },
  "suez": {
    name: {
      en: "Suez",
      ar: "السويس",
      fr: "Suez"
    },
    region: "Suez Canal Zone",
    avgHotelPrice: 45,
    avgMealPrice: 10,
    avgTransport: 18,
    avgAttraction: 20,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 3,
    touristDensity: 2,
    mainAttractions: ["Suez Canal", "Red Sea", "Historical sites"]
  },
  "port-said": {
    name: {
      en: "Port Said",
      ar: "بورسعيد",
      fr: "Port-Saïd"
    },
    region: "Suez Canal Zone",
    avgHotelPrice: 40,
    avgMealPrice: 9,
    avgTransport: 15,
    avgAttraction: 15,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 2,
    mainAttractions: ["Port Said Lighthouse", "Suez Canal", "Corniche"]
  },
  "dakahlia": {
    name: {
      en: "Dakahlia",
      ar: "الدقهلية",
      fr: "Dakahlia"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 30,
    avgMealPrice: 5,
    avgTransport: 10,
    avgAttraction: 8,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Mansoura", "Damietta branch of Nile"]
  },
  "damietta": {
    name: {
      en: "Damietta",
      ar: "دمياط",
      fr: "Damiéta"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 35,
    avgMealPrice: 7,
    avgTransport: 12,
    avgAttraction: 12,
    minRecommendedDays: 2,
    maxRecommendedDays: 3,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Pharaoh's Island", "Damietta Corniche", "Wood Market"]
  },
  "kafr-el-sheikh": {
    name: {
      en: "Kafr El Sheikh",
      ar: "كفر الشيخ",
      fr: "Kafr el-Cheikh"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 25,
    avgMealPrice: 4,
    avgTransport: 8,
    avgAttraction: 6,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Sidi Salm", "Buhairet Al Watania", "Fish market"]
  },
  "beheira": {
    name: {
      en: "Beheira",
      ar: "البحيرة",
      fr: "Béhéra"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 30,
    avgMealPrice: 6,
    avgTransport: 10,
    avgAttraction: 10,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Edku Lake", "Mariout Lake", "Abu Mena"]
  },
  "monufia": {
    name: {
      en: "Monufia",
      ar: "المنوفية",
      fr: "Monufia"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 28,
    avgMealPrice: 5,
    avgTransport: 9,
    avgAttraction: 8,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Shibin El Kom", "Tanta", "Ancient sites"]
  },
  "gharbia": {
    name: {
      en: "Gharbia",
      ar: "الغربية",
      fr: "Gharbia"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 27,
    avgMealPrice: 5,
    avgTransport: 9,
    avgAttraction: 7,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Tanta", "Kafr El Zayat", "Ancient Tanis"]
  },
  "sharqia": {
    name: {
      en: "Sharqia",
      ar: "الشرقية",
      fr: "Charqia"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 30,
    avgMealPrice: 6,
    avgTransport: 10,
    avgAttraction: 9,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Zagazig", "Belbeis", "Avaris"]
  },
  "qalyubia": {
    name: {
      en: "Qalyubia",
      ar: "القليوبية",
      fr: "Qaliubiya"
    },
    region: "Lower Egypt (Delta)",
    avgHotelPrice: 32,
    avgMealPrice: 6,
    avgTransport: 11,
    avgAttraction: 10,
    minRecommendedDays: 1,
    maxRecommendedDays: 2,
    peakSeason: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    offSeason: ["Jun", "Jul", "Aug"],
    safetyLevel: 4,
    touristDensity: 1,
    mainAttractions: ["Qalyub", "Banha", "Ancient sites"]
  }
};

// Currency conversion rates relative to USD
const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  EGP: 15.75,
  JPY: 110,
  CAD: 1.25,
  AUD: 1.35
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    GOVERNORATE_DATA,
    CURRENCY_RATES
  };
}