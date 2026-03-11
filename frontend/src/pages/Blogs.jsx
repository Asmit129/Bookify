import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: '10 Must-Read Books for 2024',
      excerpt: 'Discover the most anticipated releases and hidden gems that deserve a spot on your reading list this year.',
      category: 'Recommendations',
      date: 'March 15, 2024',
      image: '📚',
    },
    {
      id: 2,
      title: 'The Art of Reading: Tips for Better Comprehension',
      excerpt: 'Learn proven techniques to improve your reading speed, retention, and understanding of complex literature.',
      category: 'Tips & Tricks',
      date: 'March 10, 2024',
      image: '🎯',
    },
    {
      id: 3,
      title: 'Author Spotlight: Exploring [Author Name]\'s Body of Work',
      excerpt: 'An in-depth look at one of the most influential contemporary authors and their contribution to literature.',
      category: 'Author Profiles',
      date: 'March 5, 2024',
      image: '✍️',
    },
    {
      id: 4,
      title: 'Classics That Changed Literature Forever',
      excerpt: 'Explore the timeless classics that have shaped the literary landscape and continue to inspire readers today.',
      category: 'Classics',
      date: 'February 28, 2024',
      image: '📖',
    },
    {
      id: 5,
      title: 'Building Your Home Library: A Beginner\'s Guide',
      excerpt: 'Tips and strategies for curating a personal book collection that reflects your interests and grows with you.',
      category: 'Personal Growth',
      date: 'February 20, 2024',
      image: '🏠',
    },
    {
      id: 6,
      title: 'Genre Deep Dive: Understanding Science Fiction',
      excerpt: 'Everything you need to know about science fiction as a genre, from its origins to its modern evolution.',
      category: 'Genres',
      date: 'February 15, 2024',
      image: '🚀',
    },
  ];

  const categories = ['all', 'Recommendations', 'Tips & Tricks', 'Author Profiles', 'Classics', 'Personal Growth', 'Genres'];

  const filteredPosts = selectedCategory === 'all'
    ? blogPosts
    : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="border-b border-[#e5e0d8] bg-linear-to-r from-[#f5f4f2] to-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-4 text-4xl font-bold text-[#652527]">Bookify Blog</h1>
          <p className="text-lg text-[#9b7072]">Stories, tips, and insights for book lovers</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-[#652527] text-white shadow-lg'
                    : 'bg-[#f5f4f2] text-[#652527] border border-[#e5e0d8] hover:border-[#652527]'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-lg border border-[#e5e0d8] overflow-hidden hover:shadow-lg transition-all hover:border-[#652527] group"
            >
              {/* Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-[#f5f4f2] to-[#e5e0d8] flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                {post.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block rounded-full bg-[#f5f4f2] border border-[#e5e0d8] px-3 py-1 text-xs font-semibold text-[#652527]">
                    {post.category}
                  </span>
                  <span className="text-xs text-[#9b7072]">{post.date}</span>
                </div>

                <h2 className="mb-3 text-lg font-bold text-[#652527] group-hover:text-[#e96442] transition line-clamp-2">
                  {post.title}
                </h2>

                <p className="mb-4 text-sm text-[#9b7072] line-clamp-3">
                  {post.excerpt}
                </p>

                <Link
                  to="#"
                  className="inline-block text-[#e96442] font-semibold hover:text-[#652527] transition flex items-center gap-1"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* No Posts Message */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#9b7072] text-lg">No posts found in this category.</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16 rounded-lg border border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white p-8 text-center">
          <h3 className="mb-2 text-2xl font-bold text-[#652527]">Stay Updated</h3>
          <p className="mb-6 text-[#9b7072]">Get the latest book recommendations and reading tips delivered to your inbox</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border border-[#e5e0d8] bg-white px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
            />
            <button className="rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-2.5 text-white font-semibold transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}