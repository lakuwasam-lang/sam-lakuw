
export interface User {
  id: string;
  name: string;
  email: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  familyMembers: number;
  height: string;
  clothingSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  rating: number; // 0-5
  badges: string[];
  donationsCount: number;
}

export interface ClothingItem {
  id: string;
  title: string;
  description: string;
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  location: string;
  donorName: string;
  donorId: string;
  imageUrl: string;
  availableTimes: string[];
  category: string;
}

export interface InboxItem {
  id: string;
  type: 'incoming' | 'outgoing'; // Incoming = someone wants my item. Outgoing = I want their item.
  itemId: string;
  itemTitle: string;
  itemImageUrl: string;
  otherPartyName: string; // The requester (for incoming) or the donor (for outgoing)
  status: 'pending' | 'accepted' | 'declined';
  timestamp: Date;
  message?: string;
}

export interface LeaderboardEntry {
  name: string;
  donations: number;
  badge: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
