import { User, Seller, Product, Order, Coupon, Notification, Category } from '../types';

export const categories: Category[] = [
  { name: 'Electronics', subcategories: ['Mobile', 'Laptop', 'Tablet', 'Earphones'], icon: '💻' },
  { name: 'Fashion', subcategories: ['Men', 'Women', 'Kids'], icon: '👕' },
  { name: 'Home & Kitchen', subcategories: ['Furniture', 'Appliances'], icon: '🏠' },
  { name: 'Sports', subcategories: ['Gym', 'Outdoor'], icon: '⚽' },
  { name: 'Books', subcategories: ['Fiction', 'Non-Fiction', 'Academic'], icon: '📚' },
  { name: 'Beauty', subcategories: ['Skincare', 'Haircare'], icon: '💄' },
];

export const indianStates = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Telangana', 'Tamil Nadu',
  'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Kerala',
  'Madhya Pradesh', 'Bihar', 'Punjab', 'Haryana', 'Odisha',
  'Andhra Pradesh', 'Chhattisgarh', 'Jharkhand', 'Uttarakhand', 'Goa'
];

export const mockUsers: User[] = [
  {
    id: 'u1', name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com', phone: '+91 9876543210',
    role: 'user', isVerified: true, isBanned: false,
    addresses: [{
      id: 'a1', fullName: 'Aarav Sharma', phone: '+91 9876543210',
      addressLine1: '402, Lotus Apartments', addressLine2: 'Andheri West',
      city: 'Mumbai', state: 'Maharashtra', pincode: '400058', isDefault: true
    }],
    wishlist: ['p2', 'p5', 'p8'], createdAt: '2024-01-15'
  },
  {
    id: 'u2', name: 'Priya Patel', email: 'priya.patel@gmail.com', phone: '+91 9876543211',
    role: 'user', isVerified: true, isBanned: false,
    addresses: [{
      id: 'a2', fullName: 'Priya Patel', phone: '+91 9876543211',
      addressLine1: '15, Navrangpura', addressLine2: 'Near Law Garden',
      city: 'Ahmedabad', state: 'Gujarat', pincode: '380009', isDefault: true
    }],
    wishlist: ['p1', 'p3'], createdAt: '2024-02-20'
  },
  {
    id: 'u3', name: 'Rohit Verma', email: 'rohit.verma@gmail.com', phone: '+91 9876543212',
    role: 'user', isVerified: true, isBanned: false,
    addresses: [{
      id: 'a3', fullName: 'Rohit Verma', phone: '+91 9876543212',
      addressLine1: 'B-42, Sector 15', addressLine2: 'Dwarka',
      city: 'Delhi', state: 'Delhi', pincode: '110075', isDefault: true
    }],
    wishlist: ['p4', 'p6'], createdAt: '2024-03-10'
  },
  {
    id: 'u4', name: 'Sneha Iyer', email: 'sneha.iyer@gmail.com', phone: '+91 9876543213',
    role: 'user', isVerified: true, isBanned: false,
    addresses: [{
      id: 'a4', fullName: 'Sneha Iyer', phone: '+91 9876543213',
      addressLine1: '22, Anna Nagar', addressLine2: '2nd Street',
      city: 'Chennai', state: 'Tamil Nadu', pincode: '600040', isDefault: true
    }],
    wishlist: ['p1', 'p10'], createdAt: '2024-04-05'
  },
  {
    id: 'u5', name: 'Karan Mehta', email: 'karan.mehta@gmail.com', phone: '+91 9876543214',
    role: 'user', isVerified: true, isBanned: false,
    addresses: [{
      id: 'a5', fullName: 'Karan Mehta', phone: '+91 9876543214',
      addressLine1: 'Flat 5, Koregaon Park', addressLine2: 'Lane 6',
      city: 'Pune', state: 'Maharashtra', pincode: '411001', isDefault: true
    }],
    wishlist: ['p7', 'p9'], createdAt: '2024-05-12'
  },
];

export const mockSellers: Seller[] = [
  {
    id: 's1', userId: 'u6', shopName: 'Raj Electronics', ownerName: 'Rajesh Kumar',
    gstin: '36AABCU9603R1ZX',
    bankDetails: { bankName: 'HDFC Bank', accountNo: '50100123456789', ifsc: 'HDFC0001234' },
    isApproved: true, totalRevenue: 1245000, city: 'Hyderabad', createdAt: '2024-01-01'
  },
  {
    id: 's2', userId: 'u7', shopName: 'FashionHub India', ownerName: 'Meena Agarwal',
    gstin: '08AABCU9603R1ZX',
    bankDetails: { bankName: 'SBI', accountNo: '2001234567890', ifsc: 'SBIN0001234' },
    isApproved: true, totalRevenue: 876000, city: 'Jaipur', createdAt: '2024-02-15'
  },
  {
    id: 's3', userId: 'u8', shopName: 'KitchenKing', ownerName: 'Suresh Nair',
    gstin: '32AABCU9603R1ZX',
    bankDetails: { bankName: 'ICICI Bank', accountNo: '100123456789', ifsc: 'ICIC0001234' },
    isApproved: true, totalRevenue: 534000, city: 'Kochi', createdAt: '2024-03-20'
  },
  {
    id: 's4', userId: 'u9', shopName: 'SportZone India', ownerName: 'Vikram Singh',
    gstin: '06AABCU9603R1ZX',
    bankDetails: { bankName: 'Axis Bank', accountNo: '9120100001234', ifsc: 'UTIB0001234' },
    isApproved: true, totalRevenue: 345000, city: 'Chandigarh', createdAt: '2024-04-10'
  },
];

const productImages: Record<string, string[]> = {
  p1: ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop'],
  p2: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop'],
  p3: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop'],
  p4: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop'],
  p5: ['https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1609861356509-66a5d3772213?w=400&h=400&fit=crop'],
  p6: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop'],
};

export const mockProducts: Product[] = [
  {
    id: 'p1', title: 'boAt Airdopes 141', description: 'Truly Wireless Earbuds with 42H Playtime, Low Latency Mode for Gaming, ENx Tech, IWP, IPX4 Water Resistance, Smooth Touch Controls. Perfect for music lovers and gamers alike. Features 8mm drivers for immersive sound.', price: 999, mrp: 2490, discount: 60, category: 'Electronics', subcategory: 'Earphones', images: productImages.p1, stock: 150, sku: 'BAT-AD141-BK', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.2, numReviews: 12450, isApproved: true, isFeatured: true, tags: ['earphones', 'wireless', 'bluetooth', 'boAt'], specifications: [{ key: 'Driver Size', value: '8mm' }, { key: 'Battery', value: '42 Hours' }, { key: 'Connectivity', value: 'Bluetooth 5.1' }, { key: 'Water Resistance', value: 'IPX4' }], createdAt: '2024-06-01'
  },
  {
    id: 'p2', title: 'Samsung Galaxy M34 5G', description: '6.5-inch FHD+ sAMOLED Display, 50MP Triple Camera, 6000mAh Battery, Exynos 1280 Processor, 6GB RAM, 128GB Storage. One of the best value-for-money 5G smartphones in India.', price: 18999, mrp: 24999, discount: 24, category: 'Electronics', subcategory: 'Mobile', images: productImages.p2, stock: 75, sku: 'SAM-M34-5G', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.3, numReviews: 8960, isApproved: true, isFeatured: true, tags: ['mobile', '5g', 'samsung', 'smartphone'], specifications: [{ key: 'Display', value: '6.5" FHD+ sAMOLED' }, { key: 'Processor', value: 'Exynos 1280' }, { key: 'RAM', value: '6GB' }, { key: 'Battery', value: '6000mAh' }], createdAt: '2024-05-15'
  },
  {
    id: 'p3', title: 'Prestige PIC 20 Induction Cooktop', description: '1900 Watts, Push Button, Indian Menu Options, Automatic Voltage Regulator, Anti-Magnetic Wall. Perfect for Indian cooking with preset menus for roti, dosa, and curry.', price: 2499, mrp: 4499, discount: 44, category: 'Home & Kitchen', subcategory: 'Appliances', images: productImages.p3, stock: 200, sku: 'PRE-PIC20', sellerId: 's3', sellerName: 'KitchenKing', ratings: 4.4, numReviews: 5670, isApproved: true, isFeatured: false, tags: ['induction', 'kitchen', 'cooking', 'prestige'], specifications: [{ key: 'Power', value: '1900 Watts' }, { key: 'Controls', value: 'Push Button' }, { key: 'Menu Options', value: 'Indian Menu' }, { key: 'Warranty', value: '1 Year' }], createdAt: '2024-04-20'
  },
  {
    id: 'p4', title: 'Wildcraft Hypashield 35L Backpack', description: '35 Litres, Water Repellent, Ergonomic Shoulder Straps, Rain Cover Included, Multiple Compartments. Ideal for trekking, hiking, and daily commute in Indian weather.', price: 1299, mrp: 2799, discount: 54, category: 'Sports', subcategory: 'Outdoor', images: productImages.p4, stock: 85, sku: 'WLD-HP35-BL', sellerId: 's4', sellerName: 'SportZone India', ratings: 4.1, numReviews: 3450, isApproved: true, isFeatured: false, tags: ['backpack', 'trekking', 'outdoor', 'wildcraft'], specifications: [{ key: 'Capacity', value: '35 Litres' }, { key: 'Material', value: 'Polyester' }, { key: 'Rain Cover', value: 'Included' }, { key: 'Weight', value: '580g' }], createdAt: '2024-06-10'
  },
  {
    id: 'p5', title: 'Lakme Absolute Skin Radiance Serum', description: 'Enriched with Vitamins E & C, Hydrating Serum for Radiant Skin, Lightweight Formula, Dermatologically Tested. India\'s trusted beauty brand for glowing skin.', price: 549, mrp: 999, discount: 45, category: 'Beauty', subcategory: 'Skincare', images: productImages.p5, stock: 300, sku: 'LKM-ABS-SR', sellerId: 's2', sellerName: 'FashionHub India', ratings: 4.0, numReviews: 2340, isApproved: true, isFeatured: false, tags: ['serum', 'skincare', 'beauty', 'lakme'], specifications: [{ key: 'Volume', value: '30ml' }, { key: 'Skin Type', value: 'All Types' }, { key: 'Key Ingredients', value: 'Vitamin E & C' }, { key: 'Paraben Free', value: 'Yes' }], createdAt: '2024-05-25'
  },
  {
    id: 'p6', title: 'NCERT Class 12 Physics Textbook', description: 'Part 1 & Part 2 Combined Edition, Latest CBSE Syllabus, Hindi & English Medium. Essential for board exam preparation and JEE/NEET preparation.', price: 299, mrp: 390, discount: 23, category: 'Books', subcategory: 'Academic', images: productImages.p6, stock: 500, sku: 'NCR-PHY12', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.5, numReviews: 8900, isApproved: true, isFeatured: false, tags: ['ncert', 'physics', 'class12', 'cbse'], specifications: [{ key: 'Class', value: '12th' }, { key: 'Subject', value: 'Physics' }, { key: 'Board', value: 'CBSE' }, { key: 'Edition', value: 'Latest 2024' }], createdAt: '2024-03-01'
  },
  {
    id: 'p7', title: 'Lenovo IdeaPad Slim 3', description: '15.6" FHD, AMD Ryzen 5 5500U, 8GB RAM, 512GB SSD, Integrated AMD Radeon Graphics, Windows 11 Home. Best budget laptop for students and professionals.', price: 47990, mrp: 67990, discount: 29, category: 'Electronics', subcategory: 'Laptop', images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'], stock: 30, sku: 'LEN-IPS3-R5', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.3, numReviews: 4560, isApproved: true, isFeatured: true, tags: ['laptop', 'lenovo', 'ryzen', 'student'], specifications: [{ key: 'Processor', value: 'AMD Ryzen 5 5500U' }, { key: 'RAM', value: '8GB DDR4' }, { key: 'Storage', value: '512GB SSD' }, { key: 'Display', value: '15.6" FHD' }], createdAt: '2024-06-05'
  },
  {
    id: 'p8', title: 'Allen Solly Men\'s Formal Shirt', description: 'Slim Fit, Cotton Blend, Full Sleeves, Spread Collar. Perfect for office wear and formal occasions. Available in multiple colors.', price: 899, mrp: 1999, discount: 55, category: 'Fashion', subcategory: 'Men', images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop'], stock: 120, sku: 'ASL-FSH-BL42', sellerId: 's2', sellerName: 'FashionHub India', ratings: 3.9, numReviews: 1890, isApproved: true, isFeatured: false, tags: ['shirt', 'formal', 'men', 'allen solly'], specifications: [{ key: 'Fit', value: 'Slim Fit' }, { key: 'Fabric', value: 'Cotton Blend' }, { key: 'Sleeve', value: 'Full Sleeve' }, { key: 'Pattern', value: 'Solid' }], createdAt: '2024-05-10'
  },
  {
    id: 'p9', title: 'Cult.sport Smartwatch Pace', description: '1.85" AMOLED Display, BT Calling, 100+ Sports Modes, SpO2, Heart Rate, 7 Days Battery. India\'s favourite fitness smartwatch.', price: 3499, mrp: 8999, discount: 61, category: 'Electronics', subcategory: 'Mobile', images: ['https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400&h=400&fit=crop'], stock: 65, sku: 'CULT-SP-PACE', sellerId: 's4', sellerName: 'SportZone India', ratings: 4.1, numReviews: 2340, isApproved: true, isFeatured: true, tags: ['smartwatch', 'fitness', 'cult', 'bluetooth'], specifications: [{ key: 'Display', value: '1.85" AMOLED' }, { key: 'Battery', value: '7 Days' }, { key: 'Sports Modes', value: '100+' }, { key: 'Water Resist', value: 'IP68' }], createdAt: '2024-06-08'
  },
  {
    id: 'p10', title: 'Bombay Shaving Company Hair Wax', description: 'Strong Hold, Matte Finish, Enriched with Beeswax & Argan Oil, 100g. For the modern Indian man who cares about grooming.', price: 349, mrp: 499, discount: 30, category: 'Beauty', subcategory: 'Haircare', images: ['https://images.unsplash.com/photo-1626015017849-2a67e5e262e7?w=400&h=400&fit=crop'], stock: 180, sku: 'BSC-HW-MT', sellerId: 's2', sellerName: 'FashionHub India', ratings: 3.8, numReviews: 980, isApproved: true, isFeatured: false, tags: ['hair wax', 'grooming', 'styling', 'men'], specifications: [{ key: 'Hold', value: 'Strong' }, { key: 'Finish', value: 'Matte' }, { key: 'Weight', value: '100g' }, { key: 'Ingredients', value: 'Beeswax, Argan Oil' }], createdAt: '2024-04-30'
  },
  {
    id: 'p11', title: 'HP 15s Ryzen 3 Laptop', description: '15.6" FHD, AMD Ryzen 3 5300U, 8GB RAM, 512GB SSD, Windows 11, MS Office 2021. Budget laptop perfect for work from home.', price: 38490, mrp: 54361, discount: 29, category: 'Electronics', subcategory: 'Laptop', images: ['https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=400&fit=crop'], stock: 45, sku: 'HP-15S-R3', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.0, numReviews: 3210, isApproved: true, isFeatured: false, tags: ['laptop', 'hp', 'budget', 'wfh'], specifications: [{ key: 'Processor', value: 'AMD Ryzen 3 5300U' }, { key: 'RAM', value: '8GB' }, { key: 'Storage', value: '512GB SSD' }, { key: 'OS', value: 'Windows 11' }], createdAt: '2024-05-20'
  },
  {
    id: 'p12', title: 'Puma Men\'s Running Shoes', description: 'Softfoam+ Technology, Mesh Upper, Rubber Outsole, Lightweight Design. Perfect for daily running and gym workouts.', price: 2199, mrp: 4999, discount: 56, category: 'Sports', subcategory: 'Gym', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'], stock: 8, sku: 'PUM-RUN-M10', sellerId: 's4', sellerName: 'SportZone India', ratings: 4.4, numReviews: 5670, isApproved: true, isFeatured: true, tags: ['shoes', 'running', 'puma', 'gym'], specifications: [{ key: 'Upper', value: 'Mesh' }, { key: 'Sole', value: 'Rubber' }, { key: 'Technology', value: 'Softfoam+' }, { key: 'Closure', value: 'Lace-up' }], createdAt: '2024-06-12'
  },
  {
    id: 'p13', title: 'OnePlus Nord CE 4 Lite 5G', description: '6.67" AMOLED, 50MP Sony Camera, 5500mAh Battery, 80W SUPERVOOC, 8GB RAM, 128GB Storage. Flagship features at mid-range price.', price: 19999, mrp: 24999, discount: 20, category: 'Electronics', subcategory: 'Mobile', images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop'], stock: 55, sku: 'OP-NCE4L-5G', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.2, numReviews: 6780, isApproved: true, isFeatured: false, tags: ['mobile', 'oneplus', '5g', 'camera'], specifications: [{ key: 'Display', value: '6.67" AMOLED' }, { key: 'Processor', value: 'Snapdragon 695' }, { key: 'Battery', value: '5500mAh' }, { key: 'Charging', value: '80W SUPERVOOC' }], createdAt: '2024-06-15'
  },
  {
    id: 'p14', title: 'Mahabharata by C. Rajagopalachari', description: 'An abridged version of the epic Mahabharata, retold by C. Rajagopalachari. A must-read for every Indian. Published by Bhartiya Vidya Bhavan.', price: 199, mrp: 350, discount: 43, category: 'Books', subcategory: 'Fiction', images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop'], stock: 250, sku: 'BHV-MBH-CR', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.7, numReviews: 12300, isApproved: true, isFeatured: false, tags: ['book', 'mahabharata', 'epic', 'indian literature'], specifications: [{ key: 'Author', value: 'C. Rajagopalachari' }, { key: 'Pages', value: '520' }, { key: 'Publisher', value: 'Bhartiya Vidya Bhavan' }, { key: 'Language', value: 'English' }], createdAt: '2024-02-10'
  },
  {
    id: 'p15', title: 'Prestige Popular Plus Pressure Cooker', description: '5 Litre, Outer Lid, Induction Base, ISI Certified. India\'s most trusted pressure cooker brand for everyday cooking.', price: 1499, mrp: 2350, discount: 36, category: 'Home & Kitchen', subcategory: 'Appliances', images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop'], stock: 0, sku: 'PRE-PP-5L', sellerId: 's3', sellerName: 'KitchenKing', ratings: 4.5, numReviews: 15600, isApproved: true, isFeatured: false, tags: ['pressure cooker', 'kitchen', 'prestige', 'cooking'], specifications: [{ key: 'Capacity', value: '5 Litre' }, { key: 'Type', value: 'Outer Lid' }, { key: 'Base', value: 'Induction Base' }, { key: 'Warranty', value: '5 Years' }], createdAt: '2024-04-05'
  },
  {
    id: 'p16', title: 'Decathlon Yoga Mat 6mm', description: '6mm Thick, Anti-Slip, Lightweight, Easy to Carry, 183cm x 61cm. Perfect for yoga, pilates, and home workouts.', price: 699, mrp: 999, discount: 30, category: 'Sports', subcategory: 'Gym', images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'], stock: 3, sku: 'DEC-YM-6MM', sellerId: 's4', sellerName: 'SportZone India', ratings: 4.3, numReviews: 4560, isApproved: true, isFeatured: false, tags: ['yoga', 'mat', 'fitness', 'gym'], specifications: [{ key: 'Thickness', value: '6mm' }, { key: 'Size', value: '183x61cm' }, { key: 'Material', value: 'PVC Foam' }, { key: 'Weight', value: '750g' }], createdAt: '2024-05-30'
  },
  {
    id: 'p17', title: 'Women\'s Silk Saree - Kanchipuram', description: 'Pure Silk, Traditional Kanchipuram Design, Zari Border, Blouse Piece Included. Handwoven by master weavers of Tamil Nadu.', price: 5999, mrp: 12999, discount: 54, category: 'Fashion', subcategory: 'Women', images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop'], stock: 25, sku: 'FHI-SAR-KPJ', sellerId: 's2', sellerName: 'FashionHub India', ratings: 4.6, numReviews: 3210, isApproved: true, isFeatured: true, tags: ['saree', 'silk', 'kanchipuram', 'women', 'traditional'], specifications: [{ key: 'Fabric', value: 'Pure Silk' }, { key: 'Length', value: '6.3 meters' }, { key: 'Blouse', value: 'Included' }, { key: 'Work', value: 'Zari Border' }], createdAt: '2024-06-01'
  },
  {
    id: 'p18', title: 'Noise ColorFit Pro 5 Max', description: '1.96" AMOLED Display, BT Calling, Smart DND, 700 NITS Brightness, 7 Days Battery. India\'s bestselling smartwatch brand.', price: 3499, mrp: 7999, discount: 56, category: 'Electronics', subcategory: 'Mobile', images: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop'], stock: 90, sku: 'NSE-CFP5M', sellerId: 's1', sellerName: 'Raj Electronics', ratings: 4.0, numReviews: 5670, isApproved: true, isFeatured: false, tags: ['smartwatch', 'noise', 'fitness', 'calling'], specifications: [{ key: 'Display', value: '1.96" AMOLED' }, { key: 'Battery', value: '7 Days' }, { key: 'Calling', value: 'Bluetooth' }, { key: 'Water Resist', value: 'IP68' }], createdAt: '2024-06-18'
  },
];

export const mockCoupons: Coupon[] = [
  { code: 'NEXCART10', discountType: 'percentage', discountValue: 10, minOrderAmount: 500, expiryDate: '2025-12-31', isActive: true, description: '10% off on orders above ₹500' },
  { code: 'INDIA50', discountType: 'flat', discountValue: 50, minOrderAmount: 300, expiryDate: '2025-12-31', isActive: true, description: 'Flat ₹50 off on orders above ₹300' },
  { code: 'WELCOME100', discountType: 'flat', discountValue: 100, minOrderAmount: 1000, expiryDate: '2025-12-31', isActive: true, description: 'Flat ₹100 off on first order above ₹1000' },
];

export const mockOrders: Order[] = [
  {
    id: 'NX1001', userId: 'u1', items: [
      { productId: 'p1', productTitle: 'boAt Airdopes 141', productImage: productImages.p1[0], quantity: 1, price: 999, sellerId: 's1', sellerName: 'Raj Electronics' },
      { productId: 'p5', productTitle: 'Lakme Absolute Serum', productImage: productImages.p5[0], quantity: 2, price: 549, sellerId: 's2', sellerName: 'FashionHub India' },
    ], shippingAddress: { id: 'a1', fullName: 'Aarav Sharma', phone: '+91 9876543210', addressLine1: '402, Lotus Apartments', addressLine2: 'Andheri West', city: 'Mumbai', state: 'Maharashtra', pincode: '400058', isDefault: true }, paymentMethod: 'Razorpay', paymentStatus: 'completed', orderStatus: 'delivered', couponApplied: 'NEXCART10', totalAmount: 2187, subtotal: 2097, gstAmount: 378, shippingCharge: 0, discount: 210, courierName: 'Delhivery', trackingId: 'DLV1234567890', invoiceUrl: '', refundStatus: 'none', createdAt: '2024-10-15', deliveredAt: '2024-10-20'
  },
  {
    id: 'NX1002', userId: 'u1', items: [
      { productId: 'p2', productTitle: 'Samsung Galaxy M34 5G', productImage: productImages.p2[0], quantity: 1, price: 18999, sellerId: 's1', sellerName: 'Raj Electronics' },
    ], shippingAddress: { id: 'a1', fullName: 'Aarav Sharma', phone: '+91 9876543210', addressLine1: '402, Lotus Apartments', addressLine2: 'Andheri West', city: 'Mumbai', state: 'Maharashtra', pincode: '400058', isDefault: true }, paymentMethod: 'UPI', paymentStatus: 'completed', orderStatus: 'shipped', couponApplied: '', totalAmount: 22419, subtotal: 18999, gstAmount: 3420, shippingCharge: 0, discount: 0, courierName: 'BlueDart', trackingId: 'BD0987654321', invoiceUrl: '', refundStatus: 'none', createdAt: '2024-11-02', deliveredAt: ''
  },
  {
    id: 'NX1003', userId: 'u2', items: [
      { productId: 'p4', productTitle: 'Wildcraft Hypashield 35L Backpack', productImage: productImages.p4[0], quantity: 1, price: 1299, sellerId: 's4', sellerName: 'SportZone India' },
      { productId: 'p6', productTitle: 'NCERT Class 12 Physics', productImage: productImages.p6[0], quantity: 3, price: 299, sellerId: 's1', sellerName: 'Raj Electronics' },
    ], shippingAddress: { id: 'a2', fullName: 'Priya Patel', phone: '+91 9876543211', addressLine1: '15, Navrangpura', addressLine2: 'Near Law Garden', city: 'Ahmedabad', state: 'Gujarat', pincode: '380009', isDefault: true }, paymentMethod: 'COD', paymentStatus: 'pending', orderStatus: 'confirmed', couponApplied: 'INDIA50', totalAmount: 2295, subtotal: 2196, gstAmount: 395, shippingCharge: 0, discount: 50, courierName: '', trackingId: '', invoiceUrl: '', refundStatus: 'none', createdAt: '2024-11-10', deliveredAt: ''
  },
  {
    id: 'NX1004', userId: 'u3', items: [
      { productId: 'p7', productTitle: 'Lenovo IdeaPad Slim 3', productImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop', quantity: 1, price: 47990, sellerId: 's1', sellerName: 'Raj Electronics' },
    ], shippingAddress: { id: 'a3', fullName: 'Rohit Verma', phone: '+91 9876543212', addressLine1: 'B-42, Sector 15', addressLine2: 'Dwarka', city: 'Delhi', state: 'Delhi', pincode: '110075', isDefault: true }, paymentMethod: 'Razorpay', paymentStatus: 'completed', orderStatus: 'out_for_delivery', couponApplied: 'WELCOME100', totalAmount: 56808, subtotal: 47890, gstAmount: 8620, shippingCharge: 0, discount: 100, courierName: 'Ecom Express', trackingId: 'ECO1122334455', invoiceUrl: '', refundStatus: 'none', createdAt: '2024-11-12', deliveredAt: ''
  },
  {
    id: 'NX1005', userId: 'u4', items: [
      { productId: 'p17', productTitle: 'Women\'s Silk Saree - Kanchipuram', productImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop', quantity: 1, price: 5999, sellerId: 's2', sellerName: 'FashionHub India' },
    ], shippingAddress: { id: 'a4', fullName: 'Sneha Iyer', phone: '+91 9876543213', addressLine1: '22, Anna Nagar', addressLine2: '2nd Street', city: 'Chennai', state: 'Tamil Nadu', pincode: '600040', isDefault: true }, paymentMethod: 'Stripe', paymentStatus: 'completed', orderStatus: 'placed', couponApplied: '', totalAmount: 7079, subtotal: 5999, gstAmount: 1080, shippingCharge: 0, discount: 0, courierName: '', trackingId: '', invoiceUrl: '', refundStatus: 'none', createdAt: '2024-11-15', deliveredAt: ''
  },
  {
    id: 'NX1006', userId: 'u5', items: [
      { productId: 'p12', productTitle: 'Puma Men\'s Running Shoes', productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', quantity: 1, price: 2199, sellerId: 's4', sellerName: 'SportZone India' },
      { productId: 'p16', productTitle: 'Decathlon Yoga Mat 6mm', productImage: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop', quantity: 1, price: 699, sellerId: 's4', sellerName: 'SportZone India' },
    ], shippingAddress: { id: 'a5', fullName: 'Karan Mehta', phone: '+91 9876543214', addressLine1: 'Flat 5, Koregaon Park', addressLine2: 'Lane 6', city: 'Pune', state: 'Maharashtra', pincode: '411001', isDefault: true }, paymentMethod: 'UPI', paymentStatus: 'refunded', orderStatus: 'cancelled', couponApplied: '', totalAmount: 3422, subtotal: 2898, gstAmount: 522, shippingCharge: 0, discount: 0, courierName: '', trackingId: '', invoiceUrl: '', refundStatus: 'refunded', createdAt: '2024-10-25', deliveredAt: ''
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', userId: 'u1', message: 'Your order #NX1002 has been shipped! 🚚', type: 'order', isRead: false, createdAt: '2024-11-05T10:30:00' },
  { id: 'n2', userId: 'u1', message: 'Refund of ₹3,422 processed successfully 💰', type: 'payment', isRead: false, createdAt: '2024-11-03T14:20:00' },
  { id: 'n3', userId: 'u1', message: 'New arrivals in Electronics! Check out latest deals 🔥', type: 'promo', isRead: true, createdAt: '2024-11-01T09:00:00' },
  { id: 'n4', userId: 'u1', message: 'Your order #NX1001 has been delivered! 📦', type: 'order', isRead: true, createdAt: '2024-10-20T16:45:00' },
  { id: 'n5', userId: 'u1', message: 'Puma Running Shoes - Low Stock Warning! Only 8 left ⚠️', type: 'stock', isRead: false, createdAt: '2024-11-14T08:15:00' },
];

export const revenueData = [
  { month: 'Jan', revenue: 245000, orders: 145 },
  { month: 'Feb', revenue: 312000, orders: 189 },
  { month: 'Mar', revenue: 289000, orders: 167 },
  { month: 'Apr', revenue: 456000, orders: 234 },
  { month: 'May', revenue: 523000, orders: 278 },
  { month: 'Jun', revenue: 678000, orders: 345 },
  { month: 'Jul', revenue: 734000, orders: 389 },
  { month: 'Aug', revenue: 612000, orders: 312 },
  { month: 'Sep', revenue: 789000, orders: 423 },
  { month: 'Oct', revenue: 956000, orders: 478 },
  { month: 'Nov', revenue: 1123000, orders: 567 },
  { month: 'Dec', revenue: 1345000, orders: 678 },
];

export const categoryData = [
  { name: 'Electronics', value: 45 },
  { name: 'Fashion', value: 22 },
  { name: 'Home & Kitchen', value: 15 },
  { name: 'Sports', value: 10 },
  { name: 'Books', value: 5 },
  { name: 'Beauty', value: 3 },
];

export const userGrowthData = [
  { month: 'Jan', users: 1200 },
  { month: 'Feb', users: 1890 },
  { month: 'Mar', users: 2340 },
  { month: 'Apr', users: 3120 },
  { month: 'May', users: 4560 },
  { month: 'Jun', users: 5230 },
  { month: 'Jul', users: 6780 },
  { month: 'Aug', users: 7890 },
  { month: 'Sep', users: 9120 },
  { month: 'Oct', users: 10560 },
  { month: 'Nov', users: 12340 },
  { month: 'Dec', users: 14500 },
];
