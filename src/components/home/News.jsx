import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Eye, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import { getNews } from '../../api';

const defaultArticles = [
  {
    title: "5 Signs You May Need a Joint Replacement",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
    date: "March 15, 2024",
    author: "Dr. R. James",
    views: 1240,
    likes: 186,
    category: "Joint Health",
  },
  {
    title: "How to Prevent Sports Injuries: Expert Tips",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
    date: "March 10, 2024",
    author: "Dr. S. Johnson",
    views: 980,
    likes: 142,
    category: "Sports Medicine",
  },
  {
    title: "Understanding Arthritis: Causes & Modern Treatments",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800&auto=format&fit=crop",
    date: "February 28, 2024",
    author: "Dr. M. Chen",
    views: 856,
    likes: 128,
    category: "Arthritis",
  },
];

const News = () => {
  const [articles, setArticles] = useState(defaultArticles);

  useEffect(() => {
    getNews()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setArticles(data);
        }
      })
      .catch((err) => console.error('Failed to load news', err));
  }, []);

  return (
    <section id="news" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader 
          subtitle="Health Tips & News"
          title="Latest From Our Blog"
          description="Stay informed about orthopedic health with insights and tips from our expert specialists."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-meddical-accentBlue text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    {article.category}
                  </span>
                </div>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-meddical-accentBlue" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="text-meddical-accentBlue" />
                    <span>{article.author}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-serif text-meddical-navy mb-4 group-hover:text-meddical-accentBlue transition-colors leading-snug">
                  {article.title}
                </h3>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    {article.views && (
                      <div className="flex items-center gap-1">
                        <Eye size={14} /> {article.views}
                      </div>
                    )}
                    {article.likes && (
                      <div className="flex items-center gap-1">
                        <Heart size={14} className="text-red-400" /> {article.likes}
                      </div>
                    )}
                  </div>
                  <Link
                    to={`/article/${index}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-meddical-navy hover:text-meddical-accentBlue transition-colors"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
