export const siteContent = {
  meta: {
    title: "Chennai Ramen",
    description: "Authentic Japanese ramen crafted with South Indian soul. Every bowl is 12 hours of simmered perfection. Now open in T Nagar, Chennai.",
  },
  
  header: {
    logo: "Chennai Ramen",
    nav: [
      { label: "Our Story", href: "#story" },
      { label: "Menu", href: "#menu" },
      { label: "Order", href: "#order" },
      { label: "Location", href: "#location" },
    ],
    cta: "Book a table",
  },
  
  hero: {
    badge: "Now open in T Nagar",
    headline: {
      line1: "Chennai's ramen destination.",
      line2: "Bold broth. Bolder flavours.",
    },
    subtext: "Authentic Japanese ramen crafted with South Indian soul. Every bowl is 12 hours of simmered perfection.",
    cta: {
      primary: "Reserve your spot",
      secondary: "View full menu →",
    },
    image: {
      url: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=1600&q=80",
      alt: "Signature tonkotsu ramen bowl with pork belly, soft-boiled egg, nori, and spring onions",
    },
  },
  
  story: {
    headline: "Ramen, reimagined for Chennai",
    paragraphs: [
      "We started with a simple question: what if authentic Japanese ramen technique met Chennai's bold, unapologetic flavours?",
      "Our head chef trained in Tokyo's ramen alleys for three years, learning the art of 12-hour tonkotsu broth and hand-pulled noodles. But when he returned to Chennai, he couldn't ignore the city's incredible ingredients — curry leaves that pop with citrus, Chettinad spices that build heat slowly, locally-sourced proteins that deserve respect.",
      "The result? Bowls that honour tradition while speaking Tamil. Our Chennai Spice ramen uses the same painstaking broth technique, but finishes with curry leaf oil and a house-made spice blend that locals recognize instantly. It's ramen, but it's ours.",
    ],
    signature: "— Chef Arjun Kumar",
    image: {
      url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=80",
      alt: "Chef preparing ramen in the kitchen",
    },
  },
  
  menu: {
    headline: "Our signature bowls",
    subtext: "Every broth simmered for 12 hours. Every topping chosen with intention.",
    bowls: [
      {
        id: "tonkotsu-classic",
        name: "Tonkotsu Classic",
        description: "18-hour pork bone broth, melt-in-mouth chashu, nitamago egg, kikurage mushrooms. The benchmark.",
        price: "₹380",
        image: {
          url: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=800&q=80",
          alt: "Tonkotsu Classic ramen with creamy white broth",
        },
        size: "large",
      },
      {
        id: "chennai-spice",
        name: "Chennai Spice",
        description: "Our signature. Tonkotsu base meets curry leaf oil, Chettinad spice blend, local chicken, mustard seeds. A bridge between worlds.",
        price: "₹420",
        badge: "Local favourite",
        image: {
          url: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=800&q=80",
          alt: "Chennai Spice ramen with golden-orange broth",
        },
        size: "large",
      },
      {
        id: "miso-mushroom",
        name: "Miso Mushroom",
        description: "Earthy shiitake and oyster mushrooms, white miso broth, sesame, seasonal greens. Comfort in a bowl.",
        price: "₹340",
        image: {
          url: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=600&q=80",
          alt: "Miso Mushroom ramen",
        },
        size: "small",
      },
      {
        id: "tantanmen",
        name: "Tantanmen",
        description: "Spicy sesame broth, ground pork, bok choy, chili oil. For those who chase heat.",
        price: "₹400",
        image: {
          url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
          alt: "Spicy Tantanmen ramen",
        },
        size: "small",
      },
    ],
  },
  
  order: {
    headline: "How to enjoy",
    subtext: "Three ways to get your ramen fix",
    options: [
      {
        id: "dine-in",
        icon: "utensils",
        title: "Dine in",
        description: "Experience the full ritual. Watch your bowl come together, served piping hot at our counter or tables.",
        cta: "Book a table",
        hours: "Tue–Sun, 12pm–3pm, 6pm–10pm",
      },
      {
        id: "takeout",
        icon: "shopping-bag",
        title: "Takeout",
        description: "Pick up from our T Nagar location. We pack broth separately so your noodles stay perfect.",
        cta: "Call to order",
        hours: "Same-day orders only",
      },
      {
        id: "delivery",
        icon: "bike",
        title: "Delivery",
        description: "Available on Swiggy and Zomato. 5km radius from T Nagar. Arrives in under 30 minutes.",
        cta: "Order now",
        hours: "Delivery until 9:30pm",
      },
    ],
  },
  
  location: {
    headline: "Find us",
    address: {
      street: "24, Usman Road",
      area: "T Nagar",
      city: "Chennai, Tamil Nadu 600017",
    },
    hours: {
      weekday: "Tuesday – Friday: 12pm – 3pm, 6pm – 10pm",
      weekend: "Saturday – Sunday: 12pm – 10pm",
      closed: "Closed Mondays",
    },
    contact: {
      phone: "+91 44 1234 5678",
      email: "tastyramen@chennairamen.in",
    },
    map: {
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9407165930546!2d80.23412631482167!3d13.041019490818468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267a47d0e7aa9%3A0x2fc3c3c3e3c3c3c3!2sT%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin",
    },
  },
  
  footer: {
    tagline: "Ramen, but make it Chennai.",
    social: [
      { platform: "Instagram", url: "https://instagram.com/chennairamen", icon: "instagram" },
      { platform: "Facebook", url: "https://facebook.com/chennairamen", icon: "facebook" },
      { platform: "Twitter", url: "https://twitter.com/chennairamen", icon: "twitter" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
    copyright: "© 2024 Chennai Ramen. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
