import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';
import { insightsData, InsightPost } from '../content/insights';
import OptimizedImage from '../components/OptimizedImage';
import SubscribeNewsletter from '../components/SubscribeNewsletter';
import { db } from '../utils/database';
import {
  Search,
  X,
  ArrowRight,
  BookOpen,
  Rss,
  ShieldCheck
} from 'lucide-react';

interface CategoryTab {
  id: string;
  label: string;
  labelFr: string;
  keywords: string[];
}

const CATEGORY_TABS: CategoryTab[] = [
  { id: 'all', label: 'All Briefings', labelFr: 'Toutes les publications', keywords: [] },
  { id: 'erp', label: 'Modern ERP & Automation', labelFr: 'ERP & Automatisation', keywords: ['erp', 'automation', 'quote-to-cash', 'workflow', 'odoo', 'composable', 'business', 'billing', 'inventory', 'dispatch'] },
  { id: 'platform', label: 'Platform & Growth', labelFr: 'Plateforme & Croissance', keywords: ['platform', 'growth', 'marketing', 'geo', 'engine', 'conversion'] },
  { id: 'security', label: 'Cloud Security & DevSecOps', labelFr: 'Sécurité Cloud & DevSecOps', keywords: ['security', 'soc 2', 'bill c-26', 'osfi', 'zero-trust', 'ebpf', 'agentic', 'mcp', 'governance'] },
  { id: 'healthcare', label: 'Healthcare & Data Sovereignty', labelFr: 'Santé & Souveraineté', keywords: ['health', 'phipa', 'law 25', 'pipeda', 'sovereignty', 'clinic'] }
];

const calculateReadingTime = (content?: string, fallback?: string): string => {
  if (fallback) return fallback;
  if (!content) return "5 min read";
  const wordsPerMinute = 220;
  const wordCount = content.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
};

const Insights: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState<InsightPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const firebasePosts = await db.getInsights();
        if (firebasePosts && firebasePosts.length > 0) {
          setPosts(firebasePosts);
        } else {
          setPosts(insightsData);
        }
      } catch (err) {
        console.log("Fallback to static content", err);
        setPosts(insightsData);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  // Filtered posts with noise-free matching
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      // 1. Category Filter
      if (selectedCategory !== 'all') {
        const activeTab = CATEGORY_TABS.find(t => t.id === selectedCategory);
        if (activeTab && activeTab.keywords.length > 0) {
          const searchable = (
            post.title + ' ' +
            (post.titleFr || '') + ' ' +
            post.category + ' ' +
            (post.categoryFr || '') + ' ' +
            post.excerpt + ' ' +
            (post.excerptFr || '') + ' ' +
            (post.complianceStandards?.join(' ') || '')
          ).toLowerCase();
          const matchesCategory = activeTab.keywords.some(kw => searchable.includes(kw));
          if (!matchesCategory) return false;
        }
      }

      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const searchable = (
          post.title + ' ' +
          (post.titleFr || '') + ' ' +
          post.excerpt + ' ' +
          (post.excerptFr || '') + ' ' +
          post.category + ' ' +
          (post.categoryFr || '') + ' ' +
          (post.complianceStandards?.join(' ') || '') + ' ' +
          (post.author || '') + ' ' +
          (post.authorFr || '')
        ).toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });
  }, [posts, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  const isDefaultView = selectedCategory === 'all' && !searchQuery.trim();
  const featuredPost = isDefaultView && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = isDefaultView && featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <>
      <SEO 
        title={isFr 
          ? "Analyses & Rapports Techniques | Oakivo Solutions" 
          : "Engineering Insights & Strategic Briefings | Oakivo Solutions"}
        description={isFr
          ? "Guides pratiques sur l'automatisation des devis et factures, l'intégration à vos logiciels comptables et la souveraineté des données canadiennes (Loi 25, LPRPDE)."
          : "Practical briefings on quote-to-billing workflow automation, connecting QuickBooks, Xero, and Odoo with human approval, and Canadian data privacy (Law 25, PIPEDA)."}
        canonical="/insights"
        keywords="quote-to-billing automation, purchase order automation, QuickBooks workflow sync, Xero Odoo automation, Canadian data privacy, Law 25, PIPEDA, human-in-the-loop approval"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Oakivo Engineering Insights & Strategic Briefings',
          url: 'https://www.oakivo.com/insights',
          description: 'Practical research briefings on quote-to-billing workflow automation, accounting system integration, and Canadian data privacy.',
          publisher: {
            '@type': 'Organization',
            name: 'Oakivo Solutions Inc.',
            logo: { '@type': 'ImageObject', url: 'https://www.oakivo.com/logo.png' }
          }
        }}
      />

      <div className="bg-[#000000] min-h-screen text-[#f7faf9] selection:bg-[#23c694] selection:text-[#040706]">
        
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-24 relative z-10">
          
          {/* Minimalist Editorial Header */}
          <header className="max-w-2xl mb-12">
            <p className="nova-eyebrow text-[#23c694] mb-3">
              {isFr ? 'Recherche Appliquée & Perspectives' : 'Applied Research & Perspectives'}
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-[-0.03em] leading-tight mb-4">
              {isFr ? 'Analyses & Guides Pratiques' : 'Operational Guides & Briefings'}
            </h1>

            <p className="text-sm sm:text-base text-[#a8b0ad] font-light leading-relaxed mb-5">
              {isFr
                ? 'Guides concrets sur l’automatisation des devis et factures, la synchronisation avec vos logiciels actuels et la protection des données au Canada.'
                : 'Clear, jargon-free guides on automating quote drafting and bill entry, syncing with your existing accounting tools, and keeping client data safely inside Canada.'}
            </p>

            {/* Syndication Feeds & Diagnostic Quick-Links */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
              <a
                href="/rss.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070a09] border border-[#1e2d27] text-[#dce3e0] hover:border-[#23c694]/50 hover:text-[#85e1bf] transition-colors"
              >
                <Rss size={12} className="text-[#23c694]" />
                <span>RSS 2.0</span>
              </a>
              <a
                href="/feed.json"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070a09] border border-[#1e2d27] text-[#dce3e0] hover:border-[#23c694]/50 hover:text-[#85e1bf] transition-colors"
              >
                <span>JSON Feed</span>
              </a>
              <Link
                to="/compliance-grader"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f5e4a]/20 border border-[#23c694]/35 text-[#85e1bf] hover:bg-[#0f5e4a]/35 transition-colors"
              >
                <ShieldCheck size={12} className="text-[#23c694]" />
                <span>{isFr ? 'Évaluateur Loi 25 / LPRPDE' : 'Law 25 & Compliance Grader'}</span>
              </Link>
            </div>
          </header>

          {/* Minimalist Filter & Search Bar */}
          <div className="mb-12 space-y-4">
            {/* Top row: Clean search input & count */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7c8581] pointer-events-none" size={15} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isFr ? 'Rechercher par sujet ou mot-clé...' : 'Search by topic, keyword, or framework...'}
                  aria-label="Search briefings"
                  className="w-full bg-[#040706] border border-[#1e2d27] focus:border-[#23c694]/60 rounded-xl py-2 pl-9 pr-9 text-xs sm:text-sm text-white placeholder-[#7c8581] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a8b0ad] hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-mono text-[#7c8581]">
                <span>
                  {isFr 
                    ? `${filteredPosts.length} publication${filteredPosts.length > 1 ? 's' : ''}` 
                    : `${filteredPosts.length} briefing${filteredPosts.length !== 1 ? 's' : ''}`}
                </span>

                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    onClick={resetFilters}
                    className="text-[#23c694] hover:text-[#85e1bf] font-medium transition-colors cursor-pointer"
                  >
                    {isFr ? 'Réinitialiser' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            {/* Quiet Category Selector Tabs (Unboxed, Minimalist Text Buttons) */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-b border-[#1e2d27]/70">
              {CATEGORY_TABS.map((tab) => {
                const isSelected = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleCategorySelect(tab.id)}
                    className={`px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors border-b-2 -mb-px cursor-pointer ${
                      isSelected
                        ? 'border-[#23c694] text-white font-semibold'
                        : 'border-transparent text-[#a8b0ad] hover:text-white'
                    }`}
                  >
                    {isFr ? tab.labelFr : tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col nova-card rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-[#0e1512]" />
                  <div className="p-6 space-y-3">
                    <div className="w-24 h-3 bg-[#0e1512] rounded" />
                    <div className="w-full h-5 bg-[#0e1512] rounded" />
                    <div className="w-3/4 h-3 bg-[#0e1512] rounded mt-2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16 nova-card rounded-2xl space-y-3">
              <BookOpen className="mx-auto h-8 w-8 text-[#7c8581]" />
              <p className="text-base font-medium text-white">
                {isFr ? 'Aucune publication ne correspond à vos critères' : 'No briefings match your search'}
              </p>
              <button
                onClick={resetFilters}
                className="text-xs font-mono text-[#23c694] hover:underline cursor-pointer"
              >
                {isFr ? 'Afficher toutes les publications' : 'View all briefings'}
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              
              {/* Featured Lead Briefing (Clean Minimalist Editorial Layout) */}
              {featuredPost && (
                <article>
                  <Link
                    to={`/insights/${featuredPost.id}`}
                    className="group block nova-card hover:border-[#23c694]/40 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      
                      {/* Left: Pure Typography Content */}
                      <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          {/* Unboxed Metadata (Zero-Pill Discipline) */}
                          <div className="flex items-center gap-2 text-xs font-mono text-[#a8b0ad]">
                            <span className="text-[#23c694] uppercase tracking-wider">
                              {(isFr && featuredPost.categoryFr) ? featuredPost.categoryFr : featuredPost.category}
                            </span>
                            <span aria-hidden="true" className="text-[#7c8581]">·</span>
                            <span>{featuredPost.date}</span>
                            <span aria-hidden="true" className="text-[#7c8581]">·</span>
                            <span>
                              {(isFr && featuredPost.readTimeFr) 
                                ? featuredPost.readTimeFr 
                                : (featuredPost.readTime || calculateReadingTime(featuredPost.content))}
                            </span>
                          </div>

                          <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors leading-snug">
                            {(isFr && featuredPost.titleFr) ? featuredPost.titleFr : featuredPost.title}
                          </h2>

                          <p className="text-[#a8b0ad] text-sm sm:text-base font-light leading-relaxed line-clamp-3">
                            {(isFr && featuredPost.excerptFr) ? featuredPost.excerptFr : featuredPost.excerpt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#1e2d27]/70 flex items-center justify-between text-xs font-mono">
                          <span className="text-[#7c8581]">{(isFr && featuredPost.authorFr) ? featuredPost.authorFr : featuredPost.author}</span>
                          <span className="inline-flex items-center gap-1.5 text-[#23c694] group-hover:translate-x-1 transition-transform font-medium">
                            <span>{isFr ? 'Lire l’analyse' : 'Read briefing'}</span>
                            <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>

                      {/* Right: Clean Cover Image */}
                      <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-auto overflow-hidden bg-[#040706]">
                        {featuredPost.coverImage && (
                          <OptimizedImage
                            src={featuredPost.coverImage}
                            alt={(isFr && featuredPost.titleFr) ? featuredPost.titleFr : featuredPost.title}
                            fetchPriority="high"
                            className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#070a09]/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                    </div>
                  </Link>
                </article>
              )}

              {/* Grid of Remaining Briefings (Clean, Minimalist, Zero-Pill) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {gridPosts.map((post) => (
                  <article key={post.id} className="flex flex-col">
                    <Link
                      to={`/insights/${post.id}`}
                      className="group flex flex-col h-full nova-card hover:border-[#23c694]/40 rounded-2xl overflow-hidden transition-all duration-200"
                    >
                      {/* Image */}
                      <div className="h-44 w-full relative overflow-hidden bg-[#040706]">
                        {post.coverImage && (
                          <OptimizedImage
                            src={post.coverImage}
                            alt={(isFr && post.titleFr) ? post.titleFr : post.title}
                            fetchPriority="low"
                            className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070a09] via-transparent to-transparent opacity-60" />
                      </div>

                      {/* Body */}
                      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-3">
                        <div className="space-y-2.5">
                          {/* Unboxed Metadata (Zero-Pill Discipline) */}
                          <div className="flex items-center gap-2 text-[11px] font-mono text-[#a8b0ad]">
                            <span className="text-[#23c694] uppercase tracking-wider">
                              {(isFr && post.categoryFr) ? post.categoryFr : post.category}
                            </span>
                            <span aria-hidden="true" className="text-[#7c8581]">·</span>
                            <span>
                              {(isFr && post.readTimeFr) 
                                ? post.readTimeFr 
                                : (post.readTime || calculateReadingTime(post.content))}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-display font-medium text-white group-hover:text-[#85e1bf] transition-colors line-clamp-2 leading-snug">
                            {(isFr && post.titleFr) ? post.titleFr : post.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-[#a8b0ad] font-light line-clamp-2 leading-relaxed">
                            {(isFr && post.excerptFr) ? post.excerptFr : post.excerpt}
                          </p>
                        </div>

                        {/* Quiet Footer */}
                        <div className="pt-3 border-t border-[#1e2d27]/70 flex items-center justify-between text-xs font-mono">
                          <span className="text-[#7c8581] text-[11px] truncate max-w-[140px]">
                            {(isFr && post.authorFr) ? post.authorFr : post.author}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#23c694] group-hover:translate-x-1 transition-transform font-medium">
                            <span>{isFr ? 'Lire' : 'Read'}</span>
                            <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

            </div>
          )}

          {/* Understated Minimalist Newsletter Subscription Strip */}
          <div className="mt-16 pt-8 border-t border-[#1e2d27]/70">
            <SubscribeNewsletter />
          </div>

        </div>
      </div>
    </>
  );
};

export default Insights;
