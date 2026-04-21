import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'UltraBook Pro 16',
    price: 124999,
    description: 'High-performance laptop with 4K OLED display and M3 chip equivalent performance.',
    stockCount: 15,
    addedDate: new Date(Date.now() - 1000 * 60 * 5),
    rating: 5,
    category: 'Laptops',
    imageUrl: 'https://www.yankodesign.com/images/design_news/2026/03/draft-lg/lg_gram_pro_16_1.jpg'
  },
  {
    id: 2,
    name: 'Galaxy S24 Ultra',
    price: 109999,
    description: 'The ultimate smartphone with AI-powered features and professional grade camera.',
    stockCount: 8,
    addedDate: new Date(Date.now() - 1000 * 60 * 120),
    rating: 4,
    category: 'Mobiles',
    imageUrl: 'https://images.indianexpress.com/2024/01/galaxy-s23-ultra-vs-galaxy-24-ultra.jpg'
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5',
    price: 29990,
    description: 'Industry-leading noise cancellation and superior sound quality.',
    stockCount: 0,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
    rating: 5,
    category: 'Audio',
    imageUrl: 'https://www.soundphilereview.com/wp-content/uploads/2022/11/Sony-WH1000XM5-review-6.jpg'
  },
  {
    id: 4,
    name: 'Apple Watch Series 9',
    price: 41900,
    description: 'Advanced health monitoring and faster performance with the S9 chip.',
    stockCount: 12,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 3),
    rating: 4,
    category: 'Wearables',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfoniq-bhRPx-wtJi8cM5HD_NEOupijmpBtA&s'
  },
  {
    id: 5,
    name: 'Fujifilm X-T5',
    price: 164999,
    description: 'Mirrorless digital camera with classic controls and modern performance.',
    stockCount: 4,
    addedDate: new Date(Date.now() - 1000 * 60 * 45),
    rating: 5,
    category: 'Cameras',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Fujifilm_X-T5_4_nov_2022a.jpg'
  },
  {
    id: 6,
    name: 'iPad Pro M2',
    price: 81900,
    description: 'Portable powerhouse with Liquid Retina XDR display.',
    stockCount: 20,
    addedDate: new Date(Date.now() - 1000 * 60 * 7),
    rating: 4,
    category: 'Tablets',
    imageUrl: 'https://picsum.photos/seed/tablet/400/300'
  },
  {
    id: 7,
    name: 'Samsung Odyssey G7',
    price: 54000,
    description: '27-inch curved gaming monitor with 240Hz refresh rate.',
    stockCount: 6,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 48),
    rating: 5,
    category: 'Monitors',
    imageUrl: 'https://picsum.photos/seed/monitor/400/300'
  },
  {
    id: 8,
    name: 'Keychron K2 V2',
    price: 8500,
    description: 'Wireless mechanical keyboard with Gateron G Pro switches.',
    stockCount: 2,
    addedDate: new Date(Date.now() - 1000 * 60 * 15),
    rating: 4,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/keyboard/400/300'
  },
  {
    id: 9,
    name: 'Logitech MX Master 3S',
    price: 10495,
    description: 'Performance wireless mouse with silent clicks and 8K DPI.',
    stockCount: 18,
    addedDate: new Date(Date.now() - 1000 * 60 * 90),
    rating: 5,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/mouse/400/300'
  },
  {
    id: 10,
    name: 'HP LaserJet Pro',
    price: 22000,
    description: 'Efficient monochrome laser printer for small businesses.',
    stockCount: 0,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 12),
    rating: 3,
    category: 'Printers',
    imageUrl: 'https://picsum.photos/seed/printer/400/300'
  },
  {
    id: 11,
    name: 'PlayStation 5',
    price: 54990,
    description: 'Experience lightning-fast loading and deeper immersion.',
    stockCount: 3,
    addedDate: new Date(Date.now() - 1000 * 60 * 3),
    rating: 5,
    category: 'Gaming',
    imageUrl: 'https://picsum.photos/seed/ps5/400/300'
  },
  {
    id: 12,
    name: 'Meta Quest 3',
    price: 49999,
    description: 'Mixed reality headset with powerful performance and high resolution.',
    stockCount: 10,
    addedDate: new Date(Date.now() - 1000 * 60 * 25),
    rating: 4,
    category: 'Gaming',
    imageUrl: 'https://picsum.photos/seed/vr/400/300'
  },
  {
    id: 13,
    name: 'Bose SoundLink III',
    price: 19900,
    description: 'Portable Bluetooth speaker with deep, powerful sound.',
    stockCount: 14,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 168),
    rating: 4,
    category: 'Audio',
    imageUrl: 'https://picsum.photos/seed/speaker/400/300'
  },
  {
    id: 14,
    name: 'TP-Link Archer AX6000',
    price: 26999,
    description: 'Next-gen Wi-Fi 6 router for multi-device households.',
    stockCount: 9,
    addedDate: new Date(Date.now() - 1000 * 60 * 2),
    rating: 5,
    category: 'Networking',
    imageUrl: 'https://picsum.photos/seed/router/400/300'
  },
  {
    id: 15,
    name: 'WD Black P40 1TB',
    price: 14500,
    description: 'High-speed external SSD with RGB lighting for gamers.',
    stockCount: 5,
    addedDate: new Date(Date.now() - 1000 * 60 * 180),
    rating: 4,
    category: 'Storage',
    imageUrl: 'https://picsum.photos/seed/ssd/400/300'
  },
  {
    id: 16,
    name: 'Anker 737 Power Bank',
    price: 12900,
    description: '24,000mAh capacity with 140W fast charging for laptops.',
    stockCount: 30,
    addedDate: new Date(Date.now() - 1000 * 60 * 60 * 5),
    rating: 5,
    category: 'Accessories',
    imageUrl: 'https://picsum.photos/seed/powerbank/400/300'
  }
];