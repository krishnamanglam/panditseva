export interface Pandit {
  id: number;
  name: string;
  photo: string;
  education: string;
  experience: string;
  specializations: string[];
  languages: string[];
  fee: string;
  rating: number;
  reviews: number;
  location: string;
  about: string;
  available: boolean;
}

export const pandits: Pandit[] = [
  {
    id: 1,
    name: "Pt. Ramesh Sharma",
    photo: "https://images.pexels.com/photos/31598124/pexels-photo-31598124/free-photo-of-hindu-priest-performing-ritual-in-deoghar-india.jpeg?cs=tinysrgb&w=400",
    education: "Kashi Vidyapeeth, Varanasi",
    experience: "20 years experience",
    specializations: ["Satyanarayan Katha", "Griha Pravesh", "Vivah Sanskar"],
    languages: ["Hindi", "Sanskrit"],
    fee: "₹1100 onwards",
    rating: 4.9,
    reviews: 128,
    location: "Hazratganj, Lucknow",
    about: "Pandit Ramesh Sharma is a highly experienced priest with over 20 years of dedicated service. He holds a degree from the prestigious Kashi Vidyapeeth and has performed thousands of pujas across Lucknow. He is known for his melodious chanting and calm demeanor that brings peace to every ceremony.",
    available: true,
  },
  {
    id: 2,
    name: "Pt. Shyam Mishra",
    photo: "https://images.pexels.com/photos/28556187/pexels-photo-28556187.jpeg?cs=tinysrgb&w=400",
    education: "BHU Graduate, Varanasi",
    experience: "15 years experience",
    specializations: ["Mundan Sanskar", "Navratri Puja", "Satyanarayan Katha"],
    languages: ["Hindi", "Sanskrit", "Awadhi"],
    fee: "₹900 onwards",
    rating: 4.8,
    reviews: 95,
    location: "Gomti Nagar, Lucknow",
    about: "Pandit Shyam Mishra is a BHU graduate who specializes in family-oriented pujas. He is known for explaining the significance of each ritual in simple Hindi, making the ceremony meaningful for every family member. His gentle approach makes him especially popular for children's ceremonies.",
    available: true,
  },
  {
    id: 3,
    name: "Pt. Om Prakash Tiwari",
    photo: "https://images.pexels.com/photos/18073347/pexels-photo-18073347.jpeg?cs=tinysrgb&w=400",
    education: "Sampurnanand Sanskrit University",
    experience: "25 years experience",
    specializations: ["Vivah Sanskar", "Griha Pravesh", "Antim Sanskar"],
    languages: ["Hindi", "Sanskrit"],
    fee: "₹1500 onwards",
    rating: 5.0,
    reviews: 210,
    location: "Aliganj, Lucknow",
    about: "Pandit Om Prakash Tiwari is one of the most senior and respected pandits in Lucknow. With 25 years of experience and a degree from Sampurnanand Sanskrit University, he brings deep knowledge and spiritual energy to every ceremony. He is the first choice for weddings and major life events.",
    available: true,
  },
  {
    id: 4,
    name: "Pt. Dinesh Dubey",
    photo: "https://images.pexels.com/photos/36239413/pexels-photo-36239413.jpeg?cs=tinysrgb&w=400",
    education: "Jagadguru Rambhadracharya University",
    experience: "12 years experience",
    specializations: ["Navratri Puja", "Satyanarayan Katha", "Ganesh Puja"],
    languages: ["Hindi", "Sanskrit", "English"],
    fee: "₹800 onwards",
    rating: 4.7,
    reviews: 74,
    location: "Indira Nagar, Lucknow",
    about: "Pandit Dinesh Dubey is a younger, energetic priest who can also explain rituals in English, making him popular with modern families and NRIs visiting home. He brings devotion and enthusiasm to every puja, ensuring a spiritually uplifting experience for the whole family.",
    available: false,
  },
  {
    id: 5,
    name: "Pt. Suresh Pandey",
    photo: "https://images.pexels.com/photos/33853969/pexels-photo-33853969.jpeg?cs=tinysrgb&w=400",
    education: "Kashi Vidyapeeth, Varanasi",
    experience: "18 years experience",
    specializations: ["Griha Pravesh", "Vastu Shanti", "Satyanarayan Katha"],
    languages: ["Hindi", "Sanskrit"],
    fee: "₹1000 onwards",
    rating: 4.8,
    reviews: 112,
    location: "Mahanagar, Lucknow",
    about: "Pandit Suresh Pandey specializes in Vastu Shanti and house warming ceremonies. His deep knowledge of Vastu Shastra combined with traditional puja rituals makes him the ideal choice for new home blessings and Griha Pravesh ceremonies across Lucknow.",
    available: true,
  },
  {
    id: 6,
    name: "Pt. Vinod Shukla",
    photo: "https://images.pexels.com/photos/29986731/pexels-photo-29986731.jpeg?cs=tinysrgb&w=400",
    education: "Allahabad University",
    experience: "10 years experience",
    specializations: ["Mundan Sanskar", "Namkaran Sanskar", "Vivah Sanskar"],
    languages: ["Hindi", "Sanskrit", "Bhojpuri"],
    fee: "₹750 onwards",
    rating: 4.6,
    reviews: 58,
    location: "Rajajipuram, Lucknow",
    about: "Pandit Vinod Shukla has a warm and family-friendly approach to all ceremonies. He is well known for his expertise in childhood sanskars like Namkaran and Mundan. Families across Lucknow trust him to give their children the most auspicious start in life.",
    available: true,
  },
];

export const pujaTypes = [
  { name: "Satyanarayan Katha", icon: "🪔", desc: "Monthly or special occasion puja", color: "#fff7ed" },
  { name: "Griha Pravesh", icon: "🏠", desc: "New home blessing ceremony", color: "#fef9c3" },
  { name: "Vivah Sanskar", icon: "💍", desc: "Traditional Hindu wedding", color: "#fdf2f8" },
  { name: "Mundan Sanskar", icon: "✂️", desc: "First haircut ceremony", color: "#f0fdf4" },
  { name: "Navratri Puja", icon: "🌸", desc: "Nine nights of devotion", color: "#fff0f3" },
  { name: "Antim Sanskar", icon: "🕯️", desc: "Last rites and prayers", color: "#f8f9fa" },
];
