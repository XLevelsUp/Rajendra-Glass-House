export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InstagramReel {
  id: string;
  permalink: string;
  thumbnailUrl: string;
  caption: string;
  timestamp: string;
  /**
   * Whether this reel has a playable video. The URL itself is deliberately not
   * carried here — it is fetched on demand from /api/instagram/video/[id],
   * because Instagram's signed URLs are both RSC-dedup-prone and short-lived.
   */
  hasVideo: boolean;
  /** Optional: marks the reel as a collaborative/collab post with another account. */
  isCollab?: boolean;
}
