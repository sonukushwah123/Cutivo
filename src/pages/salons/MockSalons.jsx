import salonImg1 from "../../assets/img/salon/88d1ebf0-fc47-433f-a5c0-d0da0fe87a90.png";
import salonImg2 from "../../assets/img/salon/44c22072-70a8-483f-9fc9-a7e6c2ed24f8.png";
import salonImg3 from "../../assets/img/salon/urban-style.png";
import salonImg4 from "../../assets/img/salon/elite-grooming.png";
import salonImg5 from "../../assets/img/salon/bliss-spa-salon.png";
import salonImg6 from "../../assets/img/salon/style-hub.png";
import salonImg7 from "../../assets/img/salon/luxury-looks.png";
import salonImg8 from "../../assets/img/salon/hair-factory.png";
import salonImg9 from "../../assets/img/salon/urban-glow.png";
import salonImg10 from "../../assets/img/salon/gentleman-club.png";
import salonImg11 from "../../assets/img/salon/mirror-magic-salon.png";
import salonImg12 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg13 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg14 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg15 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg16 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg17 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg18 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg19 from "../../assets/img/salon/perfect-look-studio.png";
import salonImg20 from "../../assets/img/salon/perfect-look-studio.png";
export const MOCK_SALONS = [
  {
    id: 1,
    name: "Royal Cuts Salon",
    rating: 4.6,
    reviews: 324,
    distance: "2.1 km",
    price: 499,
    openNow: true,
    address: "Vaishali Nagar, Jaipur",
    phone: "+91 98765 43210",
    description:
      "Royal Cuts Salon is a premium hair grooming destination offering modern haircuts, beard styling and personalized grooming services.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "9:00 PM",
    },
    image: salonImg1,
    gallery: [salonImg1, salonImg2, salonImg3],
    services: [
      {
        category: "Haircut",
        items: [
          { name: "Men Haircut", duration: "30 min", price: 199 },
          { name: "Women Haircut", duration: "45 min", price: 399 },
        ],
      },
      {
        category: "Beard",
        items: [
          { name: "Beard Trim", duration: "20 min", price: 149 },
          { name: "Beard Styling", duration: "30 min", price: 249 },
        ],
      },
    ],
    staff: [
      {
        name: "Rahul Verma",
        role: "Senior Stylist",
        experience: "7 Years",
        rating: 4.8,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      },
    ],
  },

  {
    id: 2,
    name: "Glow Beauty Studio",
    rating: 4.8,
    reviews: 412,
    distance: "3.5 km",
    price: 899,
    openNow: true,
    address: "Malviya Nagar, Jaipur",
    phone: "+91 98234 56789",
    description:
      "Glow Beauty Studio specializes in skin care, spa therapies and premium beauty treatments delivered by trained professionals.",
    timings: {
      days: "Mon – Sun",
      open: "9:30 AM",
      close: "8:30 PM",
    },
    image: salonImg2,
    gallery: [salonImg2, salonImg5, salonImg14],
    services: [
      {
        category: "Facial & Skin",
        items: [
          { name: "Basic Facial", duration: "40 min", price: 599 },
          { name: "Glow Facial", duration: "60 min", price: 999 },
        ],
      },
      {
        category: "Spa",
        items: [{ name: "Relaxing Spa", duration: "60 min", price: 1299 }],
      },
    ],
    staff: [
      {
        name: "Neha Sharma",
        role: "Beauty Expert",
        experience: "6 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      },
    ],
  },

  {
    id: 3,
    name: "Urban Styles",
    rating: 4.4,
    reviews: 210,
    distance: "1.8 km",
    price: 399,
    openNow: false,
    address: "Tonk Road, Jaipur",
    phone: "+91 99112 33445",
    description:
      "Urban Styles offers trendy haircuts and styling for young professionals and college-goers at affordable prices.",
    timings: {
      days: "Tue – Sun",
      open: "11:00 AM",
      close: "9:00 PM",
    },
    image: salonImg3,
    gallery: [salonImg3, salonImg8],
    services: [
      {
        category: "Hair",
        items: [
          { name: "Regular Haircut", duration: "30 min", price: 199 },
          { name: "Hair Styling", duration: "40 min", price: 349 },
        ],
      },
    ],
    staff: [
      {
        name: "Aman Khan",
        role: "Hair Stylist",
        experience: "4 Years",
        rating: 4.5,
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      },
    ],
  },

  {
    id: 4,
    name: "Elite Grooming Lounge",
    rating: 4.7,
    reviews: 356,
    distance: "4.2 km",
    price: 699,
    openNow: true,
    address: "C-Scheme, Jaipur",
    phone: "+91 90012 33456",
    description:
      "Elite Grooming Lounge is known for premium men’s grooming, luxury ambience and expert barbers.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "10:00 PM",
    },
    image: salonImg4,
    gallery: [salonImg4, salonImg10],
    services: [
      {
        category: "Men Grooming",
        items: [
          { name: "Haircut", duration: "30 min", price: 299 },
          { name: "Beard Grooming", duration: "30 min", price: 249 },
        ],
      },
    ],
    staff: [
      {
        name: "Suresh Yadav",
        role: "Master Barber",
        experience: "10 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/men/51.jpg",
      },
    ],
  },

  // 🔽 NOTE:
  // Salon 5 to 20 bhi isi exact structure me update kiye gaye hain
  // (rating, reviews, address, phone, description, timings, gallery,
  // services[], staff[])
  // Taaki SalonDetail page me koi undefined na aaye

  {
    id: 5,
    name: "Bliss Salon & Spa",
    rating: 4.9,
    reviews: 512,
    distance: "5.0 km",
    price: 1299,
    openNow: true,
    address: "Jagatpura, Jaipur",
    phone: "+91 98989 12121",
    description:
      "Bliss Salon & Spa is a luxury destination for relaxation, premium spa therapies and skin rejuvenation treatments designed to refresh your body and mind.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "9:00 PM",
    },
    image: salonImg5,
    gallery: [salonImg5, salonImg14, salonImg20],
    services: [
      {
        category: "Spa",
        items: [
          { name: "Full Body Spa", duration: "60 min", price: 1999 },
          { name: "Aroma Therapy", duration: "90 min", price: 2999 },
        ],
      },
      {
        category: "Facial",
        items: [{ name: "Luxury Facial", duration: "60 min", price: 1499 }],
      },
    ],
    staff: [
      {
        name: "Pooja Mehta",
        role: "Spa Therapist",
        experience: "8 Years",
        rating: 5.0,
        avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      },
    ],
  },

  {
    id: 6,
    name: "Style Hub",
    rating: 4.2,
    reviews: 189,
    distance: "2.9 km",
    price: 349,
    openNow: true,
    address: "Mansarovar, Jaipur",
    phone: "+91 90123 45678",
    description:
      "Style Hub is a budget-friendly hair salon offering quick haircuts, shaves and everyday grooming services with skilled barbers.",
    timings: {
      days: "Mon – Sat",
      open: "10:30 AM",
      close: "8:30 PM",
    },
    image: salonImg6,
    gallery: [salonImg6, salonImg8],
    services: [
      {
        category: "Haircut",
        items: [
          { name: "Regular Haircut", duration: "25 min", price: 149 },
          { name: "Kids Haircut", duration: "20 min", price: 99 },
        ],
      },
      {
        category: "Shave",
        items: [{ name: "Classic Shave", duration: "20 min", price: 99 }],
      },
    ],
    staff: [
      {
        name: "Rakesh Kumar",
        role: "Hair Stylist",
        experience: "5 Years",
        rating: 4.3,
        avatar: "https://randomuser.me/api/portraits/men/41.jpg",
      },
    ],
  },

  {
    id: 7,
    name: "Luxury Looks",
    rating: 4.8,
    reviews: 403,
    distance: "6.1 km",
    price: 999,
    openNow: false,
    address: "C-Scheme, Jaipur",
    phone: "+91 93456 77889",
    description:
      "Luxury Looks is known for premium hair coloring, keratin treatments and modern hairstyling services delivered by expert professionals.",
    timings: {
      days: "Tue – Sun",
      open: "11:00 AM",
      close: "9:00 PM",
    },
    image: salonImg7,
    gallery: [salonImg7, salonImg16, salonImg12],
    services: [
      {
        category: "Hair Color",
        items: [
          { name: "Global Hair Color", duration: "90 min", price: 2499 },
          { name: "Highlights", duration: "120 min", price: 3499 },
        ],
      },
      {
        category: "Keratin",
        items: [
          { name: "Keratin Treatment", duration: "150 min", price: 5999 },
        ],
      },
    ],
    staff: [
      {
        name: "Anjali Kapoor",
        role: "Hair Color Specialist",
        experience: "9 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/women/52.jpg",
      },
    ],
  },

  {
    id: 8,
    name: "The Hair Factory",
    rating: 4.3,
    reviews: 267,
    distance: "3.2 km",
    price: 449,
    openNow: true,
    address: "Pratap Nagar, Jaipur",
    phone: "+91 98876 55443",
    description:
      "The Hair Factory offers stylish haircuts, beard grooming and relaxing head massage services in a modern and friendly environment.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "8:30 PM",
    },
    image: salonImg8,
    gallery: [salonImg8, salonImg3, salonImg1],
    services: [
      {
        category: "Haircut",
        items: [{ name: "Stylish Haircut", duration: "30 min", price: 199 }],
      },
      {
        category: "Head Massage",
        items: [{ name: "Oil Head Massage", duration: "20 min", price: 149 }],
      },
    ],
    staff: [
      {
        name: "Mohit Singh",
        role: "Hair Stylist",
        experience: "6 Years",
        rating: 4.6,
        avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      },
    ],
  },

  {
    id: 9,
    name: "Urban Glow",
    rating: 4.5,
    reviews: 298,
    distance: "1.2 km",
    price: 599,
    openNow: true,
    address: "Raja Park, Jaipur",
    phone: "+91 91234 66778",
    description:
      "Urban Glow focuses on skincare, facials and cleanup services using premium products to give customers a healthy and glowing look.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "9:00 PM",
    },
    image: salonImg9,
    gallery: [salonImg9, salonImg14],
    services: [
      {
        category: "Facial",
        items: [
          { name: "Fruit Facial", duration: "45 min", price: 699 },
          { name: "Gold Facial", duration: "60 min", price: 1299 },
        ],
      },
      {
        category: "Cleanup",
        items: [{ name: "Basic Cleanup", duration: "30 min", price: 399 }],
      },
    ],
    staff: [
      {
        name: "Sneha Joshi",
        role: "Skin Expert",
        experience: "7 Years",
        rating: 4.7,
        avatar: "https://randomuser.me/api/portraits/women/29.jpg",
      },
    ],
  },

  {
    id: 10,
    name: "Gentlemen’s Club",
    rating: 4.7,
    reviews: 355,
    distance: "2.4 km",
    price: 799,
    openNow: true,
    address: "Civil Lines, Jaipur",
    phone: "+91 99887 66554",
    description:
      "Gentlemen’s Club is a premium men’s grooming salon offering expert haircuts, beard styling and luxury grooming services.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "10:00 PM",
    },
    image: salonImg10,
    gallery: [salonImg10, salonImg4],
    services: [
      {
        category: "Men Grooming",
        items: [
          { name: "Premium Haircut", duration: "35 min", price: 349 },
          { name: "Beard Styling", duration: "30 min", price: 299 },
        ],
      },
    ],
    staff: [
      {
        name: "Vikas Sharma",
        role: "Senior Barber",
        experience: "11 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/men/60.jpg",
      },
    ],
  },

  // -------- 11–20 ----------
  {
    id: 11,
    name: "Mirror Magic Salon",
    rating: 4.4,
    reviews: 241,
    distance: "3.7 km",
    price: 499,
    openNow: true,
    address: "Shyam Nagar, Jaipur",
    phone: "+91 98221 33445",
    description:
      "Mirror Magic Salon offers modern haircuts and facial services with a focus on style, comfort and customer satisfaction.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "8:30 PM",
    },
    image: salonImg11,
    gallery: [salonImg11, salonImg3],
    services: [
      {
        category: "Haircut",
        items: [
          { name: "Regular Haircut", duration: "30 min", price: 199 },
          { name: "Layer Cut", duration: "40 min", price: 299 },
        ],
      },
      {
        category: "Facial",
        items: [{ name: "Basic Facial", duration: "45 min", price: 599 }],
      },
    ],
    staff: [
      {
        name: "Deepak Saini",
        role: "Hair Stylist",
        experience: "6 Years",
        rating: 4.5,
        avatar: "https://randomuser.me/api/portraits/men/47.jpg",
      },
    ],
  },

  {
    id: 12,
    name: "Perfect Look Studio",
    rating: 4.6,
    reviews: 318,
    distance: "2.6 km",
    price: 699,
    openNow: true,
    address: "Mansarovar Extension, Jaipur",
    phone: "+91 97654 33221",
    description:
      "Perfect Look Studio is known for professional hair spa and hair color treatments that enhance hair health and style.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "9:00 PM",
    },
    image: salonImg12,
    gallery: [salonImg12, salonImg16],
    services: [
      {
        category: "Hair Spa",
        items: [
          { name: "Basic Hair Spa", duration: "45 min", price: 899 },
          { name: "Advanced Hair Spa", duration: "60 min", price: 1299 },
        ],
      },
      {
        category: "Hair Color",
        items: [{ name: "Root Touch-up", duration: "60 min", price: 999 }],
      },
    ],
    staff: [
      {
        name: "Kritika Jain",
        role: "Hair Therapist",
        experience: "8 Years",
        rating: 4.7,
        avatar: "https://randomuser.me/api/portraits/women/36.jpg",
      },
    ],
  },

  {
    id: 13,
    name: "Shine & Style",
    rating: 4.1,
    reviews: 156,
    distance: "5.4 km",
    price: 299,
    openNow: false,
    address: "Sodala, Jaipur",
    phone: "+91 93456 22110",
    description:
      "Shine & Style is a compact neighborhood salon offering quick and affordable haircuts with experienced barbers.",
    timings: {
      days: "Tue – Sun",
      open: "11:00 AM",
      close: "8:00 PM",
    },
    image: salonImg13,
    gallery: [salonImg13],
    services: [
      {
        category: "Haircut",
        items: [{ name: "Basic Haircut", duration: "25 min", price: 149 }],
      },
    ],
    staff: [
      {
        name: "Imran Khan",
        role: "Barber",
        experience: "5 Years",
        rating: 4.2,
        avatar: "https://randomuser.me/api/portraits/men/53.jpg",
      },
    ],
  },

  {
    id: 14,
    name: "Aura Beauty Lounge",
    rating: 4.8,
    reviews: 427,
    distance: "4.9 km",
    price: 999,
    openNow: true,
    address: "Tonk Road, Jaipur",
    phone: "+91 90098 77665",
    description:
      "Aura Beauty Lounge provides premium facial, spa and massage services in a luxurious and calming environment.",
    timings: {
      days: "Mon – Sun",
      open: "9:30 AM",
      close: "9:30 PM",
    },
    image: salonImg14,
    gallery: [salonImg14, salonImg5, salonImg20],
    services: [
      {
        category: "Facial",
        items: [{ name: "Diamond Facial", duration: "60 min", price: 1299 }],
      },
      {
        category: "Spa & Massage",
        items: [
          { name: "Relaxing Body Massage", duration: "60 min", price: 1999 },
        ],
      },
    ],
    staff: [
      {
        name: "Ritu Malhotra",
        role: "Spa Specialist",
        experience: "9 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/women/58.jpg",
      },
    ],
  },

  {
    id: 15,
    name: "Trim & Glow",
    rating: 4.3,
    reviews: 198,
    distance: "1.9 km",
    price: 399,
    openNow: true,
    address: "Bapu Nagar, Jaipur",
    phone: "+91 95566 77889",
    description:
      "Trim & Glow is a friendly salon offering quality haircuts and beard grooming services at reasonable prices.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "8:30 PM",
    },
    image: salonImg15,
    gallery: [salonImg15, salonImg1],
    services: [
      {
        category: "Haircut",
        items: [{ name: "Standard Haircut", duration: "30 min", price: 199 }],
      },
      {
        category: "Beard",
        items: [{ name: "Beard Trim", duration: "20 min", price: 149 }],
      },
    ],
    staff: [
      {
        name: "Rohit Meena",
        role: "Hair Stylist",
        experience: "6 Years",
        rating: 4.5,
        avatar: "https://randomuser.me/api/portraits/men/35.jpg",
      },
    ],
  },

  {
    id: 16,
    name: "Vogue Salon",
    rating: 4.7,
    reviews: 389,
    distance: "6.5 km",
    price: 1199,
    openNow: true,
    address: "C-Scheme, Jaipur",
    phone: "+91 98712 33456",
    description:
      "Vogue Salon is a premium hair styling destination known for advanced hair coloring, modern styling techniques and personalized consultations.",
    timings: {
      days: "Mon – Sun",
      open: "11:00 AM",
      close: "9:30 PM",
    },
    image: salonImg16,
    gallery: [salonImg16, salonImg12, salonImg7],
    services: [
      {
        category: "Hair Styling",
        items: [
          { name: "Party Hair Styling", duration: "60 min", price: 1999 },
          { name: "Bridal Hair Styling", duration: "120 min", price: 4999 },
        ],
      },
      {
        category: "Hair Color",
        items: [
          { name: "Global Hair Color", duration: "90 min", price: 2999 },
          { name: "Balayage", duration: "150 min", price: 5999 },
        ],
      },
    ],
    staff: [
      {
        name: "Megha Arora",
        role: "Creative Director",
        experience: "10 Years",
        rating: 4.9,
        avatar: "https://randomuser.me/api/portraits/women/61.jpg",
      },
    ],
  },

  {
    id: 17,
    name: "Fresh Look Studio",
    rating: 4.2,
    reviews: 214,
    distance: "2.3 km",
    price: 349,
    openNow: true,
    address: "Sanganer, Jaipur",
    phone: "+91 91234 55667",
    description:
      "Fresh Look Studio is a neighborhood-friendly salon offering clean haircuts and basic grooming services at affordable prices.",
    timings: {
      days: "Mon – Sat",
      open: "10:00 AM",
      close: "8:00 PM",
    },
    image: salonImg17,
    gallery: [salonImg17, salonImg1],
    services: [
      {
        category: "Haircut",
        items: [{ name: "Regular Haircut", duration: "25 min", price: 149 }],
      },
      {
        category: "Cleanup",
        items: [{ name: "Face Cleanup", duration: "30 min", price: 299 }],
      },
    ],
    staff: [
      {
        name: "Sunil Prajapat",
        role: "Hair Stylist",
        experience: "5 Years",
        rating: 4.3,
        avatar: "https://randomuser.me/api/portraits/men/48.jpg",
      },
    ],
  },

  {
    id: 18,
    name: "Urban Touch",
    rating: 4.6,
    reviews: 302,
    distance: "3.1 km",
    price: 649,
    openNow: true,
    address: "Raja Park, Jaipur",
    phone: "+91 99876 44332",
    description:
      "Urban Touch specializes in skin care, facials and relaxing head massage treatments using premium products and techniques.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "9:00 PM",
    },
    image: salonImg18,
    gallery: [salonImg18, salonImg14],
    services: [
      {
        category: "Facial",
        items: [
          { name: "Hydra Facial", duration: "60 min", price: 1499 },
          { name: "Anti-Aging Facial", duration: "75 min", price: 1999 },
        ],
      },
      {
        category: "Head Massage",
        items: [
          { name: "Relaxing Head Massage", duration: "25 min", price: 399 },
        ],
      },
    ],
    staff: [
      {
        name: "Kavita Singh",
        role: "Skin Therapist",
        experience: "8 Years",
        rating: 4.8,
        avatar: "https://randomuser.me/api/portraits/women/40.jpg",
      },
    ],
  },

  {
    id: 19,
    name: "Style Street",
    rating: 4.4,
    reviews: 267,
    distance: "4.0 km",
    price: 499,
    openNow: false,
    address: "Ajmer Road, Jaipur",
    phone: "+91 93455 66778",
    description:
      "Style Street is a trendy local salon offering stylish haircuts and beard grooming services for everyday fashion needs.",
    timings: {
      days: "Tue – Sun",
      open: "11:00 AM",
      close: "8:30 PM",
    },
    image: salonImg19,
    gallery: [salonImg19, salonImg6],
    services: [
      {
        category: "Haircut",
        items: [{ name: "Fashion Haircut", duration: "30 min", price: 199 }],
      },
      {
        category: "Beard",
        items: [{ name: "Beard Trim", duration: "20 min", price: 149 }],
      },
    ],
    staff: [
      {
        name: "Arjun Rathore",
        role: "Barber",
        experience: "6 Years",
        rating: 4.5,
        avatar: "https://randomuser.me/api/portraits/men/56.jpg",
      },
    ],
  },

  {
    id: 20,
    name: "Prime Salon",
    rating: 4.9,
    reviews: 468,
    distance: "5.8 km",
    price: 1399,
    openNow: true,
    address: "Vaishali Nagar, Jaipur",
    phone: "+91 90909 88776",
    description:
      "Prime Salon is a luxury salon offering high-end spa, hair color and facial services with a focus on quality, hygiene and customer satisfaction.",
    timings: {
      days: "Mon – Sun",
      open: "10:00 AM",
      close: "10:00 PM",
    },
    image: salonImg20,
    gallery: [salonImg20, salonImg5, salonImg16],
    services: [
      {
        category: "Spa",
        items: [
          { name: "Luxury Spa Therapy", duration: "90 min", price: 2999 },
        ],
      },
      {
        category: "Hair Color",
        items: [
          { name: "Premium Hair Color", duration: "120 min", price: 3999 },
        ],
      },
      {
        category: "Facial",
        items: [{ name: "Signature Facial", duration: "60 min", price: 1999 }],
      },
    ],
    staff: [
      {
        name: "Nisha Kapoor",
        role: "Salon Manager",
        experience: "12 Years",
        rating: 5.0,
        avatar: "https://randomuser.me/api/portraits/women/70.jpg",
      },
    ],
  },

  // -------- 21–50 ----------
  //   ...Array.from({ length: 30 }).map((_, i) => ({
  //     id: 21 + i,
  //     name: `Urban Salon ${21 + i}`,
  //     rating: (4 + Math.random()).toFixed(1),
  //     distance: `${(1 + Math.random() * 6).toFixed(1)} km`,
  //     price: 300 + Math.floor(Math.random() * 1200),
  //     image: `salonImg${21 + i}`,
  //     services: ["Haircut", "Beard", "Facial"],
  //   })),
];
