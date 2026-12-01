/**
 * Customer reviews shown on the home page.
 * Add, edit or remove entries here — the section updates automatically.
 * `productId` must match a product id in data/site.json (heartiva, urotiva, fitova, manthrill, shenity, hairnova).
 */
export interface Review {
  name: string;
  location: string;
  productId: string;
  /** 1–5 */
  rating: number;
  /** Short pull-quote shown as the headline of the review. */
  title: string;
  quote: string;
}

export const REVIEW_SUMMARY = {
  /** Overall rating shown in the section header. Keep this in line with your real customer ratings. */
  rating: 4.9,
  outOf: 5,
  label: "Verified customer stories",
  customers: "15,000+",
};

export const REVIEWS: Review[] = [
  {
    name: "Vikram Mehta",
    location: "Pune, India",
    productId: "urotiva",
    rating: 5,
    title: "Authentic Ayurvedic care at its best",
    quote:
      "Urotiva Syrup has been excellent for my urinary health. The customer support team was very helpful in guiding me through the usage. Authentic Ayurvedic care at its best!",
  },
  {
    name: "Rajesh Kumar",
    location: "Delhi, India",
    productId: "heartiva",
    rating: 5,
    title: "My energy levels have improved significantly",
    quote:
      "I've been using Heartiva Combo for 3 months now, and the results are incredible! My energy levels have improved significantly, and I feel more balanced. Truly authentic Ayurvedic formulation!",
  },
  {
    name: "Priya Mehta",
    location: "Mumbai, India",
    productId: "fitova",
    rating: 5,
    title: "A game-changer for my weight management journey",
    quote:
      "Fitova Syrup has been a game-changer for my weight management journey. The natural ingredients work so well, and I love that it's GMP certified. Highly recommend!",
  },
  {
    name: "Anita Sharma",
    location: "Bangalore, India",
    productId: "shenity",
    rating: 5,
    title: "Traditional approach, modern quality standards",
    quote:
      "Shenity Combo has helped me so much with my menstrual wellness. The traditional Ayurvedic approach combined with modern quality standards makes it trustworthy. Thank you Shuchi Ayurveda!",
  },
];
