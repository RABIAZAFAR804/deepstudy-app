import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Heart,
  Share2,
  Bookmark,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Send,
  Check,
  ChevronRight,
  BookOpen,
  AlertCircle,
  Quote,
  Lightbulb,
  Copy
} from 'lucide-react';
import { BlogPost, BlogPostComment } from '../../types';

interface BlogDetailScreenProps {
  post: BlogPost;
  allPosts: BlogPost[];
  onBack: () => void;
  onSelectRelatedPost: (postId: string) => void;
}

export const BlogDetailScreen: React.FC<BlogDetailScreenProps> = ({
  post,
  allPosts,
  onBack,
  onSelectRelatedPost
}) => {
  const [likes, setLikes] = useState(post.likesCount);
  const [hasLiked, setHasLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Comments state
  const [comments, setComments] = useState<BlogPostComment[]>(post.comments || []);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');

  // Scroll to top whenever post changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setComments(post.comments || []);
    setLikes(post.likesCount);
    setHasLiked(false);
  }, [post.id]);

  const handleToggleLike = () => {
    if (hasLiked) {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentContent.trim()) return;

    const newComment: BlogPostComment = {
      id: `comm-${Date.now()}`,
      authorName: newCommentName.trim() || 'Student Scholar',
      authorAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      timeAgo: 'Just now',
      content: newCommentContent.trim(),
      likes: 0
    };

    setComments((prev) => [newComment, ...prev]);
    setNewCommentContent('');
    setNewCommentName('');
  };

  // Find related articles (excluding current)
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto pb-12">
      {/* Top Navigation & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel border border-white/10 hover:border-[#9D5CFF]/40 text-xs font-semibold text-[#cdc2d7] hover:text-white transition-all active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-[#d6baff]" />
          <span>Back to All Articles</span>
        </button>

        {/* Breadcrumb trail */}
        <div className="flex items-center gap-1.5 text-xs text-[#968da0] overflow-x-auto whitespace-nowrap">
          <span className="cursor-pointer hover:text-white" onClick={onBack}>
            Blog
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#968da0]" />
          <span className="text-[#d6baff] font-medium">{post.category}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#968da0]" />
          <span className="text-[#cdc2d7] truncate max-w-[200px]">{post.title}</span>
        </div>
      </div>

      {/* Article Header Container */}
      <header className="flex flex-col gap-4">
        {/* Meta badges & Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#9D5CFF]/20 text-[#ecdcff] text-xs font-bold border border-[#9D5CFF]/40 shadow-sm">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-[#968da0]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.date}</span>
            </div>
            <span className="text-[#968da0]">&bull;</span>
            <div className="flex items-center gap-1.5 text-xs text-[#968da0]">
              <Clock className="w-3.5 h-3.5 text-[#d6baff]" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Social share & bookmark actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#cdc2d7] hover:text-white transition-all"
              title="Share article or copy link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2 rounded-xl border transition-all ${
                isBookmarked
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-white/5 text-[#968da0] hover:text-white border-white/10'
              }`}
              title="Save to bookmarks"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Article Main Title */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-geist tracking-tight text-white dark:text-white light:text-slate-900 leading-tight">
          {post.title}
        </h1>

        {/* Short Lead Subheading */}
        <p className="text-base sm:text-lg text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed font-normal">
          {post.shortDescription}
        </p>

        {/* Author Byline Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl glass-panel border border-white/10 mt-2">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[#9D5CFF]/40"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white dark:text-white light:text-slate-900">
                  {post.author.name}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Verified Author
                </span>
              </div>
              <p className="text-xs text-[#968da0]">{post.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#968da0]">
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-sky-400" />
              <strong className="text-white dark:text-white light:text-slate-800">{post.viewsCount.toLocaleString()}</strong> reads
            </span>
          </div>
        </div>
      </header>

      {/* Hero Cover Image */}
      <div className="relative overflow-hidden rounded-3xl aspect-[16/9] bg-[#1a1b1e] border border-white/10 shadow-2xl">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Key Takeaways Callout Box */}
      {post.content.keyTakeaways && post.content.keyTakeaways.length > 0 && (
        <section className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#9D5CFF]/10 via-[#181920] to-[#121c24] border border-[#9D5CFF]/30 shadow-[0_0_24px_rgba(157,92,255,0.08)]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#d6baff] uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-[#d6baff]" />
            <span>Executive Summary &amp; Key Takeaways</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {post.content.keyTakeaways.map((takeaway, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 dark:bg-white/5 light:bg-white border border-white/10 text-xs text-[#e1e3e4] dark:text-[#e1e3e4] light:text-slate-700 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{takeaway}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Article Content & Typography Layout */}
      <article className="flex flex-col gap-8 text-[#e1e3e4] dark:text-[#e1e3e4] light:text-slate-800 text-sm sm:text-base leading-relaxed">
        {/* Intro Paragraph */}
        <div className="p-5 rounded-2xl glass-panel border border-white/5 font-serif italic text-base sm:text-lg text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-700 leading-relaxed">
          &ldquo;{post.content.intro}&rdquo;
        </div>

        {/* Structured Sections */}
        {post.content.sections.map((section, idx) => (
          <section key={idx} className="flex flex-col gap-3.5 pt-2">
            <h2 className="text-xl sm:text-2xl font-black font-geist tracking-tight text-white dark:text-white light:text-slate-900 border-b border-white/10 dark:border-white/10 light:border-slate-200 pb-2">
              {section.heading}
            </h2>

            {section.subheading && (
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#d6baff]">
                {section.subheading}
              </h3>
            )}

            {/* Paragraphs */}
            {section.body.map((para, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}

            {/* Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="space-y-2 pl-2 my-1">
                {section.bulletPoints.map((point, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e1e3e4] dark:text-[#e1e3e4] light:text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9D5CFF] shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Callout box (Tip / Warning / Quote) */}
            {section.callout && (
              <div
                className={`p-4 rounded-2xl border my-2 flex items-start gap-3 ${
                  section.callout.type === 'tip'
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                    : section.callout.type === 'warning'
                    ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                    : 'bg-[#9D5CFF]/15 border-[#9D5CFF]/30 text-[#ecdcff]'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {section.callout.type === 'tip' ? (
                    <Lightbulb className="w-5 h-5 text-emerald-400" />
                  ) : section.callout.type === 'warning' ? (
                    <AlertCircle className="w-5 h-5 text-amber-400" />
                  ) : (
                    <Quote className="w-5 h-5 text-[#d6baff]" />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wide uppercase">
                    {section.callout.title}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                    {section.callout.text}
                  </p>
                </div>
              </div>
            )}

            {/* Code / LaTeX Snippet */}
            {section.codeSnippet && (
              <div className="my-2 rounded-2xl overflow-hidden border border-white/10 bg-[#0c0d10]">
                {section.codeSnippet.caption && (
                  <div className="px-4 py-2 bg-white/5 border-b border-white/10 text-[11px] font-mono text-[#968da0] flex items-center justify-between">
                    <span>{section.codeSnippet.caption}</span>
                    <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">
                      {section.codeSnippet.language}
                    </span>
                  </div>
                )}
                <pre className="p-4 text-xs font-mono text-[#ecdcff] overflow-x-auto leading-relaxed">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* Conclusion Section */}
        <section className="mt-4 p-6 rounded-2xl glass-panel border border-[#9D5CFF]/20 flex flex-col gap-2">
          <h3 className="text-lg font-bold font-geist text-white dark:text-white light:text-slate-900">
            Final Verdict &amp; Implementation
          </h3>
          <p className="text-sm text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed">
            {post.content.conclusion}
          </p>
        </section>

        {/* Tags list */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-bold text-[#968da0]">Tags:</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#cdc2d7] hover:border-[#9D5CFF]/40 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {/* Interactive Reaction & Share Bar */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl glass-panel border border-white/10 my-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all active:scale-95 ${
              hasLiked
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                : 'bg-white/5 text-[#cdc2d7] hover:text-white border-white/10'
            }`}
          >
            <Heart className={`w-4 h-4 ${hasLiked ? 'fill-rose-400 text-rose-400 animate-bounce' : ''}`} />
            <span>{likes} Scholars Found This Helpful</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#9D5CFF]/15 hover:bg-[#9D5CFF]/25 border border-[#9D5CFF]/30 text-xs font-bold text-[#ecdcff] transition-all"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Copy Article Link'}</span>
          </button>
        </div>
      </section>

      {/* Author Bio Card */}
      <section className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#9D5CFF]/40 shrink-0"
        />
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <h3 className="font-geist text-base font-bold text-white dark:text-white light:text-slate-900">
              {post.author.name}
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#9D5CFF]/20 text-[#d6baff] border border-[#9D5CFF]/40">
              Lead Scholar
            </span>
          </div>
          <p className="text-xs text-[#968da0]">{post.author.role}</p>
          <p className="text-xs text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed mt-1">
            {post.author.bio ||
              'Computer science educator and author of the DeepStudy open-access academic portal. Passionate about algorithms, high-efficiency cognitive learning, and student mentorship.'}
          </p>
        </div>
      </section>

      {/* Student Discussion & Comments */}
      <section className="flex flex-col gap-6 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#d6baff]" />
            <h3 className="text-base font-bold text-white dark:text-white light:text-slate-900">
              Discussion &amp; Feedback ({comments.length})
            </h3>
          </div>
          <span className="text-xs text-[#968da0]">Student community peer review</span>
        </div>

        {/* Add comment form */}
        <form
          onSubmit={handleAddComment}
          className="p-4 rounded-2xl glass-panel border border-white/10 flex flex-col gap-3"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newCommentName}
              onChange={(e) => setNewCommentName(e.target.value)}
              placeholder="Your name or handle (e.g. Ali Khan)"
              className="sm:w-1/3 px-3.5 py-2 rounded-xl text-xs bg-white/5 text-white placeholder-[#968da0] border border-white/10 focus:outline-none focus:border-[#9D5CFF]"
            />
            <input
              type="text"
              required
              value={newCommentContent}
              onChange={(e) => setNewCommentContent(e.target.value)}
              placeholder="Ask a question or share how this strategy worked for you..."
              className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-white/5 text-white placeholder-[#968da0] border border-white/10 focus:outline-none focus:border-[#9D5CFF]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#9D5CFF] to-[#7c3aed] text-white text-xs font-bold shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Response</span>
            </button>
          </div>
        </form>

        {/* Existing comments list */}
        <div className="space-y-3">
          {comments.map((comm) => (
            <div
              key={comm.id}
              className="p-4 rounded-2xl bg-white/5 dark:bg-white/5 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-200 flex items-start gap-3"
            >
              <img
                src={comm.authorAvatar}
                alt={comm.authorName}
                className="w-8 h-8 rounded-full object-cover shrink-0"
              />
              <div className="flex-1 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white dark:text-white light:text-slate-800">
                    {comm.authorName}
                  </span>
                  <span className="text-[10px] text-[#968da0]">{comm.timeAgo}</span>
                </div>
                <p className="text-xs text-[#cdc2d7] dark:text-[#cdc2d7] light:text-slate-600 leading-relaxed">
                  {comm.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Academic Articles */}
      {relatedPosts.length > 0 && (
        <section className="flex flex-col gap-4 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-geist text-white dark:text-white light:text-slate-900">
              More Recommended Articles
            </h3>
            <button
              onClick={onBack}
              className="text-xs font-semibold text-[#d6baff] hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedPosts.map((related) => (
              <div
                key={related.id}
                onClick={() => onSelectRelatedPost(related.id)}
                className="group cursor-pointer rounded-2xl glass-panel border border-white/10 hover:border-[#9D5CFF]/40 overflow-hidden p-4 flex flex-col justify-between gap-3 transition-all hover:-translate-y-1"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#18191c]">
                  <img
                    src={related.coverImage}
                    alt={related.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-bold text-white">
                    {related.category}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-[#968da0]">{related.readTime}</span>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#d6baff] transition-colors line-clamp-2">
                    {related.title}
                  </h4>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#d6baff] pt-2 border-t border-white/10 font-semibold">
                  <span>Read Article</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
