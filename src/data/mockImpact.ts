import type { FeaturedStory } from '../types';

export const DEMO_HEADLINE_STATS = {
  mealsRescued: 18420,
  foodDonations: 1265,
  activeVolunteers: 430,
  sharedIftars: 312,
};

export const MONTHLY_FOOD_RESCUE_DATA = [
  { month: 'Oct', mealsRescued: 1450, donations: 102, volunteers: 185 },
  { month: 'Nov', mealsRescued: 1890, donations: 134, volunteers: 220 },
  { month: 'Dec', mealsRescued: 2410, donations: 168, volunteers: 265 },
  { month: 'Jan', mealsRescued: 2880, donations: 196, volunteers: 310 },
  { month: 'Feb', mealsRescued: 3650, donations: 254, volunteers: 368 },
  { month: 'Mar', mealsRescued: 6140, donations: 411, volunteers: 430 },
];

export const DONATION_CATEGORY_BREAKDOWN = [
  { category: 'Prepared Meals', count: 428, servings: 6840 },
  { category: 'Bakery & Bread', count: 316, servings: 4420 },
  { category: 'Fresh Produce', count: 224, servings: 3390 },
  { category: 'Catering Trays', count: 162, servings: 2310 },
  { category: 'Packaged Goods', count: 135, servings: 1460 },
];

export const WEEKLY_IFTAR_ENGAGEMENT = [
  { week: 'Ramadan W1', gatherings: 58, seatsShared: 492, soloGuests: 438 },
  { week: 'Ramadan W2', gatherings: 81, seatsShared: 695, soloGuests: 620 },
  { week: 'Ramadan W3', gatherings: 94, seatsShared: 830, soloGuests: 748 },
  { week: 'Ramadan W4', gatherings: 79, seatsShared: 710, soloGuests: 642 },
];

export const COMMUNITY_ROLE_MIX = [
  { name: 'Food Donors', value: 142, color: '#102A43' },
  { name: 'Charities', value: 38, color: '#1769AA' },
  { name: 'Volunteers', value: 430, color: '#2589D8' },
  { name: 'Verified Iftar Hosts', value: 186, color: '#E8B65A' },
];

export const FEATURED_STORIES: FeaturedStory[] = [
  {
    id: 'story-1',
    initiative: 'Food Rescue',
    title: 'How Neighborhood Families Turned Extra Ramadan Cooking Into 120 Weekly Meals',
    excerpt:
      'Instead of letting untouched food from family gatherings go to waste, neighbors pack clean portions before serving and coordinate quick evening pickups at zero cost.',
    location: 'West District',
    date: 'Sample Community Story',
    readTime: '3 min read',
    image: '',
  },
  {
    id: 'story-2',
    initiative: 'Food Rescue',
    title: 'Evening Volunteers Connecting Generous Homes With Neighbors in Need',
    excerpt:
      'With a clear pickup window and verified neighborhood volunteers, extra home-cooked Ramadan trays and pastries reach nearby families within the hour.',
    location: 'South District',
    date: 'Sample Community Story',
    readTime: '4 min read',
    image: '',
  },
  {
    id: 'story-3',
    initiative: "Don't Iftar Alone",
    title: 'Three Extra Chairs That Brought Warmth to an Elderly Neighbor Spending Ramadan Alone',
    excerpt:
      'When an older neighbor whose children lived abroad hesitated to break fast in silence, an open seat at a verified family table turned quiet evenings into a weekly tradition.',
    location: 'South District',
    date: 'Sample Community Story',
    readTime: '3 min read',
    image: '',
  },
];
