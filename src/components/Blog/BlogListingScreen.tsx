import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Heart,
  Eye,
  Filter,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { BlogPost } from '../../types';

interface BlogListingScreenProps {
  posts: BlogPost[];
  onSelectPost: (postId: string) => void;
  onLikePost?: (postId: string) => void;
}

export const BlogListingScreen: React.FC<BlogListingScreenProps> = ({
  posts,
  onSelectPost,
  onLikePost
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [subscribed, setSubscribed] = useState(false);

  const categories = ['All', 'Study Strategy', 'AI & Tech', 'Productivity', 'Exam Prep'];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [posts, searchQuery, selectedCategory]);

  const featuredPost = useMemo(() => {
    return posts.find((p) => p.featured) || posts[0];
  }, [posts]);

  const handleLike = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation();
    setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
    if (onLikePost) onLikePost(postId);
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto">
      {/* Hero Banner Header */}
      <section className="relative overflow-hidden rounded-3xl p-6 sm:p-10 glass-panel border border-white/10 dark:border-white/10 light:border-slate-200">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#9D5CFF]/20 to-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 max-w-2xl flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9D5CFF]/15 border border-[#9D5CFF]/30 text-xs font-semibold text-[#d6baff] w-fit">
            <Sparkles className="w-3.5 h-3.5 text-[#d6baff]" />
            <span>DeepStudy Academic Journal &amp; Guides</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-geist tracking-tight text-white dark:text-white light:text-slate-900 leading-tight">
            Evidence-Based Study Systems &amp; AI Tools
          </h1>

          <p className="text-sm sm:text-base text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed">
            Curated articles on active recall, syllabus reverse-engineering, modern AI tooling, and high-yield competitive exam blueprints by Rabia Zafar.
          </p>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-xs text-[#968da0]">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#d6baff]" />
              <span className="font-semibold text-white dark:text-white light:text-slate-800">{posts.length} Academic Articles</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Peer-reviewed study methods</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-sky-400" />
              <span>15,000+ Student Reads</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Highlighted Post (if no search active) */}
      {!searchQuery && selectedCategory === 'All' && featuredPost && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#968da0]">
              Featured Masterclass
            </h2>
            <span className="text-xs text-[#d6baff] font-medium">Must-Read for High GPA</span>
          </div>

          <div
            onClick={() => onSelectPost(featuredPost.id)}
            className="group cursor-pointer rounded-3xl glass-panel border border-[#9D5CFF]/30 hover:border-[#9D5CFF]/60 overflow-hidden transition-all duration-300 shadow-[0_4px_30px_rgba(157,92,255,0.1)] hover:shadow-[0_8px_40px_rgba(157,92,255,0.2)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#9D5CFF]/20 text-[#ecdcff] font-semibold border border-[#9D5CFF]/40">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#968da0]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#968da0]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black font-geist text-white dark:text-white light:text-slate-900 group-hover:text-[#d6baff] transition-colors leading-snug">
                  {featuredPost.title}
                </h3>

                <p className="text-sm text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 line-clamp-3 leading-relaxed">
                  {featuredPost.shortDescription}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#9D5CFF]/40"
                    />
                    <div>
                      <p className="text-xs font-bold text-white dark:text-white light:text-slate-800">{featuredPost.author.name}</p>
                      <p className="text-[10px] text-[#968da0]">{featuredPost.author.role}</p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPost(featuredPost.id);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9D5CFF] to-[#7c3aed] text-white text-xs font-bold shadow-lg shadow-[#9D5CFF]/25 hover:brightness-110 active:scale-95 transition-all"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#1a1b1e] border border-white/10">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white border border-white/20">
                  Featured Masterclass
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter and Search Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#9D5CFF] text-white shadow-[0_0_15px_rgba(157,92,255,0.4)]'
                    : 'bg-white/5 text-[#cdc2d7] hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Input Box */}
        <div className="relative min-w-[240px] sm:w-72">
          <Search className="w-4 h-4 text-[#968da0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, topics, AI..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-white/5 dark:bg-white/5 light:bg-slate-100 text-white dark:text-white light:text-slate-900 placeholder-[#968da0] border border-white/10 dark:border-white/10 light:border-slate-300 focus:outline-none focus:border-[#9D5CFF] focus:ring-1 focus:ring-[#9D5CFF] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#968da0] hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredPosts.length === 0 ? (
        <div className="py-16 text-center glass-panel rounded-3xl border border-white/10 flex flex-col items-center gap-3">
          <BookOpen className="w-12 h-12 text-[#968da0]/50" />
          <h3 className="text-base font-bold text-white dark:text-white light:text-slate-800">
            No articles match your search
          </h3>
          <p className="text-xs text-[#968da0] max-w-sm">
            Try adjusting your search keywords or select "All" from the category filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-all"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const isLiked = likedPosts[post.id];
            const currentLikes = post.likesCount + (isLiked ? 1 : 0);

            return (
              <article
                key={post.id}
                onClick={() => onSelectPost(post.id)}
                className="group cursor-pointer rounded-2xl glass-panel border border-white/10 hover:border-[#9D5CFF]/40 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
              >
                {/* Dummy/Cover Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#18191c]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111415] via-transparent to-transparent opacity-70" />
                  
                  {/* Category Badge on Image */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#111415]/80 backdrop-blur-md text-[11px] font-bold text-[#ecdcff] border border-white/15 shadow-sm">
                    {post.category}
                  </span>

                  {/* Read Time & Views */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/90">
                    <span className="flex items-center gap-1 font-medium drop-shadow-sm">
                      <Clock className="w-3 h-3 text-[#d6baff]" />
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1 font-medium drop-shadow-sm">
                      <Eye className="w-3 h-3 text-sky-300" />
                      {post.viewsCount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    {/* Date */}
                    <div className="flex items-center gap-1.5 text-[11px] text-[#968da0]">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-geist text-base sm:text-lg font-bold text-white dark:text-white light:text-slate-900 group-hover:text-[#d6baff] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 line-clamp-3 leading-relaxed">
                      {post.shortDescription}
                    </p>
                  </div>

                  {/* Card Footer: Author + Read More Button */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-7 h-7 rounded-full object-cover border border-white/10 shrink-0"
                      />
                      <span className="text-xs font-semibold text-[#e1e3e4] dark:text-[#e1e3e4] light:text-slate-700 truncate">
                        {post.author.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={(e) => handleLike(e, post.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isLiked
                            ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                            : 'bg-white/5 text-[#968da0] hover:text-white border-white/5'
                        }`}
                        title="Like this post"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-400' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPost(post.id);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#9D5CFF]/15 hover:bg-[#9D5CFF]/25 border border-[#9D5CFF]/30 text-xs font-bold text-[#ecdcff] transition-all group/btn"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Newsletter & Student Tips Callout */}
      <section className="mt-4 rounded-3xl p-6 sm:p-8 glass-panel border border-white/10 relative overflow-hidden bg-gradient-to-r from-[#19152b] to-[#121c24]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl text-center sm:text-left">
            <span className="text-xs font-bold text-[#d6baff] uppercase tracking-wider">
              DeepStudy Weekly Scholar Newsletter
            </span>
            <h3 className="text-lg sm:text-xl font-black font-geist text-white">
              Get High-Yield Cheat Sheets &amp; Exam Tips in Your Inbox
            </h3>
            <p className="text-xs text-[#cdc2d7] leading-relaxed">
              Curated by Rabia Zafar for students mastering Computer Science, MDCAT, and Graduate Research without stress.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get('email');
              try {
                const saved = JSON.parse(window.localStorage.getItem('deepstudy:v1:newsletter') || '[]');
                if (email && !saved.includes(email)) saved.push(email);
                window.localStorage.setItem('deepstudy:v1:newsletter', JSON.stringify(saved));
              } catch { /* storage unavailable */ }
              e.currentTarget.reset();
              setSubscribed(true);
            }}
            className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your student email..."
              className="px-4 py-2.5 rounded-xl text-xs bg-white/10 text-white placeholder-[#968da0] border border-white/15 focus:outline-none focus:border-[#9D5CFF] min-w-[240px]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9D5CFF] to-[#7c3aed] text-white text-xs font-bold shadow-md hover:brightness-110 active:scale-95 transition-all whitespace-nowrap"
            >
              {subscribed ? 'Saved ✓' : 'Subscribe Free'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
