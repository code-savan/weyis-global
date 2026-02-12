
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="bg-gray-50 py-24 min-h-screen animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-gray-900 mb-6">Wellness Insights</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with our latest health tips, product guides, and natural wellness education.
          </p>
        </div>

        {/* Featured Post */}
        <div className="relative group rounded-[3rem] overflow-hidden mb-16 shadow-2xl bg-white border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="h-96 lg:h-[500px] overflow-hidden">
              <img src={BLOG_POSTS[0].image} alt={BLOG_POSTS[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-10 lg:p-20 space-y-6">
              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">{BLOG_POSTS[0].category}</span>
              <h2 className="text-4xl font-serif font-bold text-gray-900 leading-tight group-hover:text-green-700 transition-colors">{BLOG_POSTS[0].title}</h2>
              <p className="text-lg text-gray-500 leading-relaxed">{BLOG_POSTS[0].excerpt}</p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">WF</div>
                <div>
                  <p className="font-bold text-gray-900">Weyis Flourish</p>
                  <p className="text-sm text-gray-500">{BLOG_POSTS[0].date}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(1).map((post) => (
            <div key={post.id} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col">
              <div className="h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{post.category}</span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm mb-8 flex-grow leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="text-green-600 font-bold flex items-center space-x-2 group/btn">
                  <span>Read Article</span>
                  <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover/btn:translate-x-1"></i>
                </button>
              </div>
            </div>
          ))}
          
          {/* Mock Additional Cards to fill space if needed */}
          {[...Array(2)].map((_, i) => (
             <div key={i+4} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col opacity-60">
              <div className="h-64 bg-gray-200 animate-pulse"></div>
              <div className="p-8 flex flex-col flex-grow space-y-4">
                <div className="h-4 bg-gray-100 w-24 rounded"></div>
                <div className="h-8 bg-gray-100 w-full rounded"></div>
                <div className="h-4 bg-gray-100 w-3/4 rounded"></div>
                <div className="h-4 bg-gray-100 w-1/2 rounded pt-8"></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 bg-green-600 rounded-[3rem] p-12 md:p-20 text-center text-white">
          <h2 className="text-4xl font-serif font-bold mb-6">Stay Inspired</h2>
          <p className="text-green-50 text-xl max-w-2xl mx-auto mb-10">
            Subscribe to our newsletter for weekly health protocols and natural wellness guides.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder:text-green-100 px-8 py-4 rounded-2xl flex-grow focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-green-600 px-10 py-4 rounded-2xl font-bold hover:bg-green-50 transition-all shadow-xl">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Blog;
