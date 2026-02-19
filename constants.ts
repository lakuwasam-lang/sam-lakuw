
import { LeaderboardEntry, ClothingItem, InboxItem } from './types';

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Sarah J.', donations: 42, badge: 'Style Icon' },
  { name: 'Mike T.', donations: 35, badge: 'Trendsetter' },
  { name: 'Jessica L.', donations: 28, badge: 'Community Hero' },
  { name: 'David B.', donations: 19, badge: 'Supporter' },
  { name: 'Emily R.', donations: 15, badge: 'Novice' },
];

export const MOCK_ITEMS: ClothingItem[] = [
  {
    id: '1',
    title: 'Vintage Denim Jacket',
    description: 'Classic blue denim jacket, barely worn. Great for autumn.',
    size: 'M',
    condition: 'Like New',
    location: 'Downtown',
    donorName: 'Sarah J.',
    donorId: 'd1',
    imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Mon 5pm', 'Sat 10am'],
    category: 'Outerwear'
  },
  {
    id: '2',
    title: 'Floral Summer Dress',
    description: 'Lightweight cotton dress with floral pattern.',
    size: 'S',
    condition: 'Good',
    location: 'Westside',
    donorName: 'Jessica L.',
    donorId: 'd2',
    imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Tue 6pm', 'Sun 12pm'],
    category: 'Dresses'
  },
  {
    id: '3',
    title: 'Wool Blend Sweater',
    description: 'Warm grey sweater, perfect for winter layers.',
    size: 'L',
    condition: 'Good',
    location: 'Downtown',
    donorName: 'Mike T.',
    donorId: 'd3',
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Wed 7pm'],
    category: 'Tops'
  },
  {
    id: '4',
    title: 'Running Sneakers',
    description: 'Size 10 running shoes, used but plenty of life left.',
    size: 'L',
    condition: 'Fair',
    location: 'North Hills',
    donorName: 'David B.',
    donorId: 'd4',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Weekends'],
    category: 'Shoes'
  },
  {
    id: '5',
    title: 'Kids Winter Coat',
    description: 'Red puffy coat for ages 5-7.',
    size: 'S',
    condition: 'Like New',
    location: 'Suburbs',
    donorName: 'Emily R.',
    donorId: 'd5',
    imageUrl: 'https://images.unsplash.com/photo-1545593169-96a71e219717?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Mon-Fri 4pm'],
    category: 'Kids'
  },
  {
    id: '6',
    title: 'Business Suit Jacket',
    description: 'Black formal jacket.',
    size: 'XL',
    condition: 'New',
    location: 'Downtown',
    donorName: 'Sarah J.',
    donorId: 'd1',
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c47e356?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availableTimes: ['Sat 2pm'],
    category: 'Formal'
  }
];

export const MOCK_INBOX: InboxItem[] = [
  {
    id: 'in_1',
    type: 'incoming',
    itemId: 'my_1',
    itemTitle: 'Leather Boots',
    itemImageUrl: 'https://images.unsplash.com/photo-1542841791-1925b02a2bbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    otherPartyName: 'Alex K.',
    status: 'pending',
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    message: "Hey! These look great. Can I pick them up tomorrow?"
  },
  {
    id: 'in_2',
    type: 'incoming',
    itemId: 'my_2',
    itemTitle: 'Blue Scarf',
    itemImageUrl: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    otherPartyName: 'Maria R.',
    status: 'accepted',
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    message: "Thanks for accepting! See you at 5."
  },
  {
    id: 'out_1',
    type: 'outgoing',
    itemId: '1',
    itemTitle: 'Vintage Denim Jacket',
    itemImageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    otherPartyName: 'Sarah J.',
    status: 'pending',
    timestamp: new Date(Date.now() - 7200000) // 2 hours ago
  }
];

export const APP_NAME = "ReFit";
