export type UserRole =
  | 'individual'
  | 'food_donor'
  | 'charity'
  | 'volunteer'
  | 'iftar_host';

export type Language = 'en' | 'ar';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
  city: string;
  area: string;
  phone: string;
  verified: boolean;
  joinedDate: string;
  bio: string;
  avatarInitials: string;
}

export type FoodCategory =
  | 'Prepared Meals'
  | 'Bakery & Bread'
  | 'Fresh Produce'
  | 'Packaged & Dry Goods'
  | 'Catering Trays'
  | 'Dairy & Beverages';

export type DonationStatus = 'available' | 'reserved' | 'picked_up';

export interface FoodDonation {
  id: string;
  title: string;
  description: string;
  donorName: string;
  donorType: 'Family Home' | 'Individual' | 'Household Kitchen' | 'Family Gathering' | 'Neighborhood Group';
  donorVerified: boolean;
  category: FoodCategory;
  quantity: string;
  servingsEstimate: number;
  city: string;
  area: string;
  address: string;
  distanceKm: number;
  coordinates: [number, number];
  preparedAt: string;
  pickupWindow: string;
  pickupSlot: 'Morning' | 'Afternoon' | 'Evening' | 'Late Night';
  safetyNotes: string;
  dietaryTags: string[];
  pickupInstructions: string;
  status: DonationStatus;
  images: string[];
  createdAt: string;
  donorId?: string;
}

export type PickupRequestStatus = 'pending' | 'confirmed' | 'completed' | 'declined';

export interface PickupRequest {
  id: string;
  donationId: string;
  donationTitle: string;
  donorName: string;
  requesterName: string;
  requesterRole: 'Charity / Organization' | 'Volunteer';
  pickupWindow: string;
  location: string;
  estimatedArrival: string;
  recipientCount: string;
  notes: string;
  status: PickupRequestStatus;
  createdAt: string;
}

export type GatheringType =
  | 'Family Home'
  | 'Community Center'
  | 'Local Mosque'
  | 'Student & Youth Circle'
  | 'Neighborhood Courtyard';

export interface IftarGathering {
  id: string;
  title: string;
  description: string;
  hostName: string;
  hostRole: 'Verified Family' | 'Verified Individual' | 'Community Group' | 'Neighborhood Center';
  hostVerified: boolean;
  hostBio: string;
  city: string;
  area: string;
  address: string;
  distanceKm: number;
  coordinates: [number, number];
  date: string;
  ramadanNight: string;
  iftarTime: string;
  totalSeats: number;
  availableSeats: number;
  gatheringType: GatheringType;
  welcomesText: string;
  guidelines: string[];
  contactPreference: 'In-Platform Coordination' | 'Phone Call After Approval' | 'WhatsApp After Approval';
  images: string[];
  createdAt: string;
  hostId?: string;
}

export type ParticipationStatus = 'pending' | 'accepted' | 'rejected';

export interface ParticipationRequest {
  id: string;
  gatheringId: string;
  gatheringTitle: string;
  hostName: string;
  guestName: string;
  date: string;
  iftarTime: string;
  location: string;
  seatsRequested: number;
  message: string;
  status: ParticipationStatus;
  createdAt: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

export interface FeaturedStory {
  id: string;
  initiative: 'Food Rescue' | "Don't Iftar Alone";
  title: string;
  excerpt: string;
  location: string;
  date: string;
  readTime: string;
  image: string;
}
