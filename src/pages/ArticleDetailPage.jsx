import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ExternalLink } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { getNews } from '../api';

const ArticleDetailPage = () => {
  const { index } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const articles = await getNews();

        // Find article by index (since NewsAPI doesn't provide IDs)
        const articleIndex = parseInt(index);
        if (articles && articles.length > articleIndex) {
          setArticle(articles[articleIndex]);
        } else {
          setError('Article not found');
        }
      } catch (err) {
        console.error('Failed to load article:', err);
        setError('Failed to load article');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [index]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-meddical-accentBlue"></div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-meddical-navy mb-4">Article Not Found</h2>
          <p className="text-gray-600 mb-6">{error || 'The requested article could not be found.'}</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-meddical-accentBlue text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-meddical-accentBlue hover:text-blue-700 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="bg-meddical-accentBlue text-white px-3 py-1 rounded-full">
              {article.category}
            </span>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User size={16} />
              <span>{article.author}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-meddical-navy mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Article Image */}
          {article.image && (
            <div className="mb-8">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
          )}
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {article.content ? (
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {article.content}
            </div>
          ) : (
            <div className="text-gray-500 italic">
              Full article content is not available. This article is sourced from external news providers.
            </div>
          )}
        </div>

        {/* Article Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-sm text-gray-500">
              <p>Source: <span className="font-medium">{article.source_name}</span></p>
              {article.source_url && (
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-meddical-accentBlue hover:text-blue-700 transition-colors mt-1"
                >
                  Read Original Article <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <span>Share this article</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles Section (Optional) */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold text-meddical-navy mb-8">
            More Orthopedic News
          </h3>
          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-meddical-accentBlue text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticleDetailPage;