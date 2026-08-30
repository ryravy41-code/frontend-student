export interface Gallery {
    img1: string;
    img2: string;
    img3: string;
    img4: string;
    img5: string;
}

export interface Rating {
    average: number;
    count: number;
}

export interface Product {
    id: number;
    sku: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    originalPrice: number;
    discount: number;
    qty: number;
    description: string;
    gallery: Gallery;
    rating: Rating;
    tags: string[];
    featured: boolean;
    isNew: boolean;
    warranty: string;
    createdAt: string;
}

export const categories: string[] = [
    "Laptops",
    "Smartphones",
    "Audio",
    "Wearables",
    "Cameras",
    "Gaming",
    "Footwear",
];

const pins = [
    "https://i.pinimg.com/originals/b1/00/db/b100dbe13df663caa7ceea21b149667a.jpg",
    "https://i.pinimg.com/originals/6f/24/c4/6f24c402d2523245f79c58eea15b9b17.jpg",
    "https://i.pinimg.com/originals/28/af/1d/28af1d92ea0f1fb12765ba3be5b78a4b.jpg",
    "https://i.pinimg.com/originals/a8/cf/78/a8cf78e688aac056d63c2ba85a6afebf.jpg",
    "https://i.pinimg.com/originals/6f/73/5f/6f735f57be57899d70e906bbd42570e0.png",
    "https://i.pinimg.com/originals/e9/72/91/e97291e55a9439385853fc4b893a8434.jpg",
    "https://i.pinimg.com/originals/9c/c3/f2/9cc3f200713a3bace45c66aa53de7904.png",
    "https://i.pinimg.com/originals/12/01/c2/1201c2cc6ad1efda1cd64a02e6ceb14d.png",
    "https://i.pinimg.com/originals/5a/38/44/5a38446a555c4abcd1f4b58202c0bb27.jpg",
    "https://i.pinimg.com/originals/df/06/51/df0651aec2cdfd062e3773a89f1b48dd.jpg",
    "https://i.pinimg.com/originals/94/b9/0d/94b90d44e22d8a47f362ad43ac6b4f64.png",
    "https://i.pinimg.com/originals/31/f6/ed/31f6ed5e264438f6a4e638e1ab865ae1.jpg",
    "https://i.pinimg.com/236x/98/75/50/987550b954b736d71b291bbfd844322a.jpg",
];

function gallery(startIndex: number) {
    const pick = (offset: number) => pins[(startIndex + offset) % pins.length];
    return {
        img1: pick(0),
        img2: pick(1),
        img3: pick(2),
        img4: pick(3),
        img5: pick(4),
    };
}

function discountOf(price: number, originalPrice: number) {
    return Math.round((1 - price / originalPrice) * 100);
}

export const products: Product[] = [
    {
        id: 1,
        sku: "ASU-ROG-XG16",
        name: "ASUS ROG Laptop",
        brand: "ASUS",
        category: "Laptops",
        price: 1200,
        originalPrice: 1499,
        discount: discountOf(1200, 1499),
        qty: 1234,
        description: "High-performance gaming laptop with powerful graphics.",
        gallery: gallery(0),
        rating: { average: 4.8, count: 512 },
        tags: ["gaming", "nvidia", "144hz"],
        featured: true,
        isNew: true,
        warranty: "2 Year",
        createdAt: "2026-01-12",
    },
    {
        id: 2,
        sku: "APP-IP15P-256",
        name: "iPhone 15 Pro",
        brand: "Apple",
        category: "Smartphones",
        price: 999,
        originalPrice: 1199,
        discount: discountOf(999, 1199),
        qty: 850,
        description: "Premium smartphone with a powerful camera and titanium design.",
        gallery: gallery(5),
        rating: { average: 4.9, count: 1204 },
        tags: ["apple", "titanium", "a17pro"],
        featured: true,
        isNew: false,
        warranty: "1 Year",
        createdAt: "2025-09-20",
    },
    {
        id: 3,
        sku: "SAM-S24-ULG",
        name: "Samsung Galaxy S24",
        brand: "Samsung",
        category: "Smartphones",
        price: 899,
        originalPrice: 1099,
        discount: discountOf(899, 1099),
        qty: 640,
        description: "Modern Android smartphone with an excellent display and camera.",
        gallery: gallery(10),
        rating: { average: 4.6, count: 731 },
        tags: ["android", "amoled", "galaxy-ai"],
        featured: false,
        isNew: true,
        warranty: "1 Year",
        createdAt: "2026-02-01",
    },
    {
        id: 4,
        sku: "APP-MBA-M3-13",
        name: "MacBook Air M3",
        brand: "Apple",
        category: "Laptops",
        price: 1299,
        originalPrice: 1399,
        discount: discountOf(1299, 1399),
        qty: 430,
        description: "Lightweight laptop powered by Apple's M3 chip.",
        gallery: gallery(2),
        rating: { average: 4.9, count: 956 },
        tags: ["apple", "m3", "fanless"],
        featured: true,
        isNew: true,
        warranty: "1 Year",
        createdAt: "2026-03-05",
    },
    {
        id: 5,
        sku: "SON-WH1000XM5",
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Audio",
        price: 399,
        originalPrice: 449,
        discount: discountOf(399, 449),
        qty: 720,
        description: "Wireless headphones with premium sound and noise cancellation.",
        gallery: gallery(7),
        rating: { average: 4.7, count: 1883 },
        tags: ["wireless", "anc", "headphones"],
        featured: true,
        isNew: false,
        warranty: "1 Year",
        createdAt: "2025-06-18",
    },
    {
        id: 6,
        sku: "APP-AW9-45MM",
        name: "Apple Watch Series 9",
        brand: "Apple",
        category: "Wearables",
        price: 429,
        originalPrice: 499,
        discount: discountOf(429, 499),
        qty: 510,
        description: "Smartwatch for fitness, health tracking, and everyday use.",
        gallery: gallery(12),
        rating: { average: 4.6, count: 812 },
        tags: ["apple", "smartwatch", "fitness"],
        featured: false,
        isNew: false,
        warranty: "1 Year",
        createdAt: "2025-10-02",
    },
    {
        id: 7,
        sku: "CAN-EOSR6-MK2",
        name: "Canon EOS R6",
        brand: "Canon",
        category: "Cameras",
        price: 2199,
        originalPrice: 2499,
        discount: discountOf(2199, 2499),
        qty: 175,
        description: "Professional mirrorless camera for photography and video.",
        gallery: gallery(4),
        rating: { average: 4.8, count: 342 },
        tags: ["mirrorless", "full-frame", "4k"],
        featured: false,
        isNew: false,
        warranty: "2 Year",
        createdAt: "2025-04-25",
    },
    {
        id: 8,
        sku: "NIK-AIRMAX-GR",
        name: "Nike Air Max",
        brand: "Nike",
        category: "Footwear",
        price: 180,
        originalPrice: 220,
        discount: discountOf(180, 220),
        qty: 920,
        description: "Comfortable everyday sneakers with modern cushioning.",
        gallery: gallery(9),
        rating: { average: 4.5, count: 2104 },
        tags: ["running", "sneakers", "air"],
        featured: false,
        isNew: true,
        warranty: "No Warranty",
        createdAt: "2026-01-30",
    },
    {
        id: 9,
        sku: "SON-PS5-SLIM",
        name: "PlayStation 5",
        brand: "Sony",
        category: "Gaming",
        price: 499,
        originalPrice: 599,
        discount: discountOf(499, 599),
        qty: 350,
        description: "Next-generation gaming console with immersive graphics.",
        gallery: gallery(1),
        rating: { average: 4.9, count: 3105 },
        tags: ["console", "playstation", "gaming"],
        featured: true,
        isNew: false,
        warranty: "1 Year",
        createdAt: "2025-11-15",
    },
    {
        id: 10,
        sku: "DELL-XPS15-9530",
        name: "Dell XPS 15",
        brand: "Dell",
        category: "Laptops",
        price: 1499,
        originalPrice: 1799,
        discount: discountOf(1499, 1799),
        qty: 280,
        description: "Premium laptop designed for productivity and creative work.",
        gallery: gallery(6),
        rating: { average: 4.6, count: 468 },
        tags: ["creative", "oled", "rtx"],
        featured: false,
        isNew: false,
        warranty: "2 Year",
        createdAt: "2025-08-08",
    },
];