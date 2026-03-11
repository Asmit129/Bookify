import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import connectDB from './config/database.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'The Great Gatsby',
    description:
      'A classic American novel set in the Jazz Age. This iconic work explores themes of wealth, love, and the American Dream.',
    price: 12.99,
    originalPrice: 19.99,
    category: 'Fiction',
    image: 'https://images.unsplash.com/photo-1543002588-d83cea6423e8?w=400&h=500&fit=crop',
    stock: 50,
    rating: 4.8,
    reviews: 324,
    isFeatured: true,
    discount: 35,
  },
  {
    name: 'To Kill a Mockingbird',
    description:
      'Harper Lee\'s masterpiece about racial injustice and childhood innocence in the American South.',
    price: 14.99,
    originalPrice: 22.99,
    category: 'Fiction',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 45,
    rating: 4.9,
    reviews: 512,
    isFeatured: true,
    discount: 35,
  },
  {
    name: 'Sapiens',
    description: 'A sweeping history of humankind from the Stone Age to the modern age.',
    price: 18.99,
    originalPrice: null,
    category: 'Non-Fiction',
    image: 'https://images.unsplash.com/photo-1476114422529-e83addcba128?w=400&h=500&fit=crop',
    stock: 60,
    rating: 4.7,
    reviews: 856,
    isFeatured: true,
    discount: 0,
  },
  {
    name: 'The Girl with the Dragon Tattoo',
    description:
      'A gripping mystery novel featuring investigative journalist Mikael Blomkvist and the enigmatic Lisbeth Salander.',
    price: 16.99,
    originalPrice: 24.99,
    category: 'Mystery',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e3ffe90?w=400&h=500&fit=crop',
    stock: 35,
    rating: 4.6,
    reviews: 645,
    isFeatured: true,
    isLimitedOffer: true,
    discount: 32,
  },
  {
    name: 'Pride and Prejudice',
    description:
      'Jane Austen\'s beloved tale of Elizabeth Bennet and Mr. Darcy, exploring themes of love and social class.',
    price: 11.99,
    originalPrice: 18.99,
    category: 'Romance',
    image: 'https://images.unsplash.com/photo-1516979187457-635ffe35ff15?w=400&h=500&fit=crop',
    stock: 70,
    rating: 4.8,
    reviews: 789,
    isFeatured: true,
    discount: 37,
  },
  {
    name: 'Cosmos',
    description:
      'Carl Sagan\'s exploration of the universe, from the smallest particles to the vast cosmos.',
    price: 17.99,
    originalPrice: 26.99,
    category: 'Science',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 40,
    rating: 4.7,
    reviews: 523,
    isFeatured: true,
    discount: 33,
  },
  {
    name: 'A Brief History of Time',
    description:
      'Stephen Hawking\'s groundbreaking exploration of black holes, the Big Bang, and the laws of physics.',
    price: 13.99,
    originalPrice: 21.99,
    category: 'Science',
    image: 'https://images.unsplash.com/photo-1476114422529-e83addcba128?w=400&h=500&fit=crop',
    stock: 55,
    rating: 4.5,
    reviews: 412,
    discount: 36,
  },
  {
    name: 'The Midnight Library',
    description:
      'A magical novel exploring alternate lives and the choices that define us.',
    price: 15.99,
    originalPrice: 23.99,
    category: 'Fiction',
    image: 'https://images.unsplash.com/photo-1543002588-d83cea6423e8?w=400&h=500&fit=crop',
    stock: 48,
    rating: 4.6,
    reviews: 678,
    discount: 33,
  },
  {
    name: 'Thinking, Fast and Slow',
    description:
      'Daniel Kahneman\'s exploration of human psychology and decision-making.',
    price: 16.99,
    originalPrice: null,
    category: 'Self-Help',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 52,
    rating: 4.7,
    reviews: 534,
    discount: 0,
  },
  {
    name: 'Educated',
    description:
      'Tara Westover\'s memoir about her journey from a survivalist family to a PhD in history.',
    price: 17.99,
    originalPrice: 26.99,
    category: 'History',
    image: 'https://images.unsplash.com/photo-1543002588-d83cea6423e8?w=400&h=500&fit=crop',
    stock: 38,
    rating: 4.8,
    reviews: 821,
    discount: 33,
  },
  {
    name: 'The Catcher in the Rye',
    description:
      'J.D. Salinger\'s controversial novel following teenage protagonist Holden Caulfield.',
    price: 10.99,
    originalPrice: 16.99,
    category: 'Fiction',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 62,
    rating: 4.3,
    reviews: 445,
    discount: 35,
  },
  {
    name: '1984',
    description:
      'George Orwell\'s dystopian novel depicting a totalitarian surveillance state.',
    price: 13.99,
    originalPrice: 21.99,
    category: 'Fiction',
    image: 'https://images.unsplash.com/photo-1476114422529-e83addcba128?w=400&h=500&fit=crop',
    stock: 58,
    rating: 4.7,
    reviews: 902,
    isFeatured: true,
    discount: 36,
  },
  {
    name: 'Atomic Habits',
    description:
      'James Clear\'s guide to building better habits and achieving remarkable results.',
    price: 16.99,
    originalPrice: 25.99,
    category: 'Self-Help',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 75,
    rating: 4.8,
    reviews: 1243,
    discount: 35,
  },
  {
    name: 'The Silent Patient',
    description:
      'A psychological thriller about a woman who shoots her husband and never speaks again.',
    price: 15.99,
    originalPrice: 24.99,
    category: 'Mystery',
    image: 'https://images.unsplash.com/photo-1543002588-d83cea6423e8?w=400&h=500&fit=crop',
    stock: 44,
    rating: 4.5,
    reviews: 567,
    isLimitedOffer: true,
    discount: 36,
  },
  {
    name: 'The Midnight Thriller',
    description: 'A gripping thriller set against the backdrop of a silent night.',
    price: 14.99,
    originalPrice: 22.99,
    category: 'Mystery',
    image: 'https://images.unsplash.com/photo-1507842217343-583aaf00557b?w=400&h=500&fit=crop',
    stock: 39,
    rating: 4.4,
    reviews: 389,
    discount: 35,
  },
];

async function seedDatabase() {
  try {
    await connectDB();
    console.log('Connected to database');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully created ${createdProducts.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
