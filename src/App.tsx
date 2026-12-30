/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { loadSaved, saveSaved } from './utils/storage';
import {
  NavTab,
  UserProfile,
  Lecture,
  LectureSummary,
  Quiz,
  CommunityPost,
  SuggestedGroup,
  AppNotification,
  AppTheme,
  BlogPost
} from './types';
import {
  initialUserProfile,
  initialLectures,
  initialLectureSummaries,
  initialQuizzes,
  initialCommunityPosts,
  initialTrendingTopics,
  initialSuggestedGroups,
  initialNotifications,
  bscsSubjectsList,
  mastersPhdResourcesList,
  mdcatSubjectsList,
  mdcatPastPapersList,
  youtubeEducationalChannelsList
} from './data/mockData';
import { initialBlogPosts } from './data/blogData';
import { THEMES } from './utils/themeConfig';
import { usePWAInstall } from './hooks/usePWAInstall';

import { TopAppBar } from './components/Navigation/TopAppBar';
import { SideNav } from './components/Navigation/SideNav';
import { BottomNavBar } from './components/Navigation/BottomNavBar';
const DashboardScreen = React.lazy(() => import('./components/Dashboard/DashboardScreen').then((m) => ({ default: m.DashboardScreen })));
const AIToolsScreen = React.lazy(() => import('./components/AITools/AIToolsScreen').then((m) => ({ default: m.AIToolsScreen })));
const BSCSHubScreen = React.lazy(() => import('./components/BSCS/BSCSHubScreen').then((m) => ({ default: m.BSCSHubScreen })));
const MastersPhdScreen = React.lazy(() => import('./components/MastersPhD/MastersPhdScreen').then((m) => ({ default: m.MastersPhdScreen })));
const MDCATHubScreen = React.lazy(() => import('./components/MDCAT/MDCATHubScreen').then((m) => ({ default: m.MDCATHubScreen })));
const YouTubeHubScreen = React.lazy(() => import('./components/YouTube/YouTubeHubScreen').then((m) => ({ default: m.YouTubeHubScreen })));
const SummariesScreen = React.lazy(() => import('./components/Summaries/SummariesScreen').then((m) => ({ default: m.SummariesScreen })));
const QuizzesScreen = React.lazy(() => import('./components/Quizzes/QuizzesScreen').then((m) => ({ default: m.QuizzesScreen })));
const CommunityScreen = React.lazy(() => import('./components/Community/CommunityScreen').then((m) => ({ default: m.CommunityScreen })));
const BlogListingScreen = React.lazy(() => import('./components/Blog/BlogListingScreen').then((m) => ({ default: m.BlogListingScreen })));
const BlogDetailScreen = React.lazy(() => import('./components/Blog/BlogDetailScreen').then((m) => ({ default: m.BlogDetailScreen })));
import { AppFooter } from './components/Footer/AppFooter';

import { LiveLectureSessionModal } from './components/Lecture/LiveLectureSessionModal';
import { FocusSessionModal } from './components/Focus/FocusSessionModal';
import { PdfViewerModal } from './components/Community/PdfViewerModal';
import { PWAInstallModal } from './components/PWA/PWAInstallModal';
import { AIFloatingAssistant } from './components/AI/AIFloatingAssistant';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [user, setUser] = useState<UserProfile>(() => loadSaved('user', initialUserProfile));
  const [lectures, setLectures] = useState<Lecture[]>(initialLectures);
  const [summaries, setSummaries] = useState<LectureSummary[]>(() => loadSaved('summaries', initialLectureSummaries));
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => loadSaved('quizzes', initialQuizzes));
  const [posts, setPosts] = useState<CommunityPost[]>(() => loadSaved('posts', initialCommunityPosts));
  const [suggestedGroups, setSuggestedGroups] = useState<SuggestedGroup[]>(() => loadSaved('groups', initialSuggestedGroups));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => loadSaved('notifications', initialNotifications));
  
  // Blog state
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => loadSaved('blogPosts', initialBlogPosts));
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);

  // Theme state - Only Dark & Light
  const [currentTheme, setCurrentTheme] = useState<AppTheme>(() => loadSaved('theme', 'dark' as AppTheme));

  // PWA install state
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);

  // Modals
  const [activeLiveLecture, setActiveLiveLecture] = useState<Lecture | null>(null);
  const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);
  const [previewPdfFileName, setPreviewPdfFileName] = useState<string | null>(null);


  // Save on-device so refresh/reopen keeps progress, posts and summaries.
  useEffect(() => saveSaved('user', user), [user]);
  useEffect(() => saveSaved('summaries', summaries), [summaries]);
  useEffect(() => saveSaved('quizzes', quizzes), [quizzes]);
  useEffect(() => saveSaved('posts', posts), [posts]);
  useEffect(() => saveSaved('groups', suggestedGroups), [suggestedGroups]);
  useEffect(() => saveSaved('notifications', notifications), [notifications]);
  useEffect(() => saveSaved('blogPosts', blogPosts), [blogPosts]);
  useEffect(() => saveSaved('theme', currentTheme), [currentTheme]);

  // Handle URL synchronization for /blog, /blog/[id], #/blog, #/blog/[id]
  useEffect(() => {
    const parseUrlRoute = () => {
      const hash = window.location.hash.toLowerCase();
      const pathname = window.location.pathname.toLowerCase();

      // Check hash-based routing first (#/blog or #/blog/some-id)
      if (hash.startsWith('#/blog') || hash.startsWith('#blog')) {
        setActiveTab('blog');
        const parts = hash.replace(/^#\/?blog\/?/, '').split('/');
        const articleId = parts[0];
        if (articleId) {
          setSelectedBlogPostId(articleId);
        } else {
          setSelectedBlogPostId(null);
        }
        return;
      }

      // Check path-based routing (/blog or /blog/some-id)
      if (pathname.startsWith('/blog')) {
        setActiveTab('blog');
        const parts = pathname.replace(/^\/blog\/?/, '').split('/');
        const articleId = parts[0];
        if (articleId) {
          setSelectedBlogPostId(articleId);
        } else {
          setSelectedBlogPostId(null);
        }
      }
    };

    parseUrlRoute();
    window.addEventListener('popstate', parseUrlRoute);
    window.addEventListener('hashchange', parseUrlRoute);

    return () => {
      window.removeEventListener('popstate', parseUrlRoute);
      window.removeEventListener('hashchange', parseUrlRoute);
    };
  }, []);

  const handleSelectBlogPost = (postId: string) => {
    setSelectedBlogPostId(postId);
    setActiveTab('blog');
    window.history.pushState(null, '', `#/blog/${postId}`);
  };

  const handleBackToBlogListing = () => {
    setSelectedBlogPostId(null);
    window.history.pushState(null, '', '#/blog');
  };

  const handleTabChange = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'blog') {
      window.history.pushState(null, '', selectedBlogPostId ? `#/blog/${selectedBlogPostId}` : '#/blog');
    } else {
      setSelectedBlogPostId(null);
      if (window.location.hash.includes('blog')) {
        window.history.pushState(null, '', window.location.pathname);
      }
    }
  };

  const handleLikeBlogPost = (postId: string) => {
    setBlogPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likesCount: p.likesCount + 1 } : p))
    );
  };

  // Apply theme to document root
  useEffect(() => {
    const themeObj = THEMES[currentTheme];
    if (themeObj) {
      document.documentElement.style.setProperty('--accent-color', themeObj.accentHex);
    }
    if (currentTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [currentTheme]);

  // Handlers
  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleClearAllNotifications = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleAddSummary = (newSummary: LectureSummary) => {
    setSummaries((prev) => [newSummary, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'New Academic Summary Ready',
        message: `"${newSummary.title}" has been synthesized and indexed.`,
        timeAgo: 'Just now',
        read: false,
        type: 'lecture'
      },
      ...prev
    ]);
  };

  const handleUpdateQuizScore = (quizId: string, score: number) => {
    setQuizzes((prev) =>
      prev.map((q) => {
        if (q.id === quizId) {
          const newBest = q.bestScore === null ? score : Math.max(q.bestScore, score);
          return { ...q, bestScore: newBest };
        }
        return q;
      })
    );

    setUser((prev) => ({
      ...prev,
      quizzesMasteredCount: prev.quizzesMasteredCount + 1,
      studyGoalProgress: Math.min(100, prev.studyGoalProgress + 10)
    }));
  };

  const handleToggleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likesCount: isLiked ? post.likesCount + 1 : post.likesCount - 1
          };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId: string, commentText: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const newComment = {
            id: `comm-${Date.now()}`,
            authorName: user.name,
            authorAvatar: user.avatar,
            authorHandle: user.handle,
            timeAgo: 'Just now',
            content: commentText,
            likes: 0
          };
          return {
            ...post,
            commentsCount: post.commentsCount + 1,
            comments: [...(post.comments || []), newComment]
          };
        }
        return post;
      })
    );
  };

  const handleToggleJoinGroup = (groupId: string) => {
    setSuggestedGroups((prev) =>
      prev.map((g) => {
        if (g.id === groupId) {
          const isJoined = !g.isJoined;
          return {
            ...g,
            isJoined,
            membersCount: isJoined ? g.membersCount + 1 : g.membersCount - 1
          };
        }
        return g;
      })
    );
  };

  const handleToggleJoinEvent = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId && post.eventDetails) {
          return {
            ...post,
            eventDetails: {
              ...post.eventDetails,
              isJoined: !post.eventDetails.isJoined
            }
          };
        }
        return post;
      })
    );
  };

  const handleCreatePost = (newPost: CommunityPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleLogFocusMinutes = (minutes: number) => {
    const hoursAdded = +(minutes / 60).toFixed(1);
    setUser((prev) => ({
      ...prev,
      focusHoursThisWeek: +(prev.focusHoursThisWeek + hoursAdded).toFixed(1),
      studyGoalProgress: Math.min(100, prev.studyGoalProgress + 15),
      studyGoalRemainingTime:
        prev.studyGoalProgress >= 85 ? 'Goal Reached!' : '1h 20m remaining'
    }));
  };

  return (
    <div className={`min-h-screen flex flex-col ${currentTheme === 'light' ? 'bg-[#F8FAFC] text-[#0F172A]' : 'bg-[#0F0F12] text-[#e1e3e4]'} antialiased selection:bg-[#9D5CFF]/30 selection:text-[#ecdcff] transition-colors duration-200`}>
      {/* Top App Header */}
      <TopAppBar
        user={user}
        notifications={notifications}
        currentTheme={currentTheme}
        onThemeChange={setCurrentTheme}
        onOpenDownloadModal={() => setIsPwaModalOpen(true)}
        onMarkNotificationRead={handleMarkNotificationRead}
        onClearAllNotifications={handleClearAllNotifications}
        onOpenFocusMode={() => setIsFocusModalOpen(true)}
      />

      {/* Main Content Layout with Responsive SideNav */}
      <div className="flex-1 w-full max-w-[1240px] mx-auto px-4 md:px-8 py-6 flex gap-6 md:gap-8">
        {/* Desktop Side Navigation */}
        <SideNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          streakDays={user.streakDays}
          onOpenDownloadModal={() => setIsPwaModalOpen(true)}
        />

        {/* Dynamic Screen Content */}
        <main className="flex-1 w-full min-w-0 pb-20 md:pb-8">
          <Suspense fallback={<div className="py-16 text-center text-sm opacity-70">Loading DeepStudy…</div>}>
          {activeTab === 'dashboard' && (
            <DashboardScreen
              user={user}
              lectures={lectures}
              onJoinLecture={(lecture) => setActiveLiveLecture(lecture)}
              onNavigateTab={handleTabChange}
              onOpenFocusMode={() => setIsFocusModalOpen(true)}
              onOpenDownloadModal={() => setIsPwaModalOpen(true)}
            />
          )}

          {activeTab === 'ai_tools' && (
            <AIToolsScreen
              onNavigateTab={handleTabChange}
              onOpenPdfModal={(fileName) => setPreviewPdfFileName(fileName)}
            />
          )}

          {activeTab === 'bscs' && (
            <BSCSHubScreen
              subjects={bscsSubjectsList}
              onOpenPdfModal={(fileName) => setPreviewPdfFileName(fileName)}
            />
          )}

          {activeTab === 'masters_phd' && (
            <MastersPhdScreen
              resources={mastersPhdResourcesList}
              onOpenPdfModal={(fileName) => setPreviewPdfFileName(fileName)}
            />
          )}

          {activeTab === 'mdcat' && (
            <MDCATHubScreen
              subjects={mdcatSubjectsList}
              pastPapers={mdcatPastPapersList}
              onOpenPdfModal={(fileName) => setPreviewPdfFileName(fileName)}
            />
          )}

          {activeTab === 'youtube' && (
            <YouTubeHubScreen channels={youtubeEducationalChannelsList} />
          )}

          {activeTab === 'summaries' && (
            <SummariesScreen
              summaries={summaries}
              onAddSummary={handleAddSummary}
              onTakeQuizForSubject={() => setActiveTab('quizzes')}
            />
          )}

          {activeTab === 'quizzes' && (
            <QuizzesScreen
              quizzes={quizzes}
              user={user}
              onUpdateQuizScore={handleUpdateQuizScore}
            />
          )}

          {activeTab === 'community' && (
            <CommunityScreen
              posts={posts}
              trendingTopics={initialTrendingTopics}
              suggestedGroups={suggestedGroups}
              user={user}
              onToggleLikePost={handleToggleLikePost}
              onAddComment={handleAddComment}
              onToggleJoinGroup={handleToggleJoinGroup}
              onToggleJoinEvent={handleToggleJoinEvent}
              onCreatePost={handleCreatePost}
            />
          )}

          {activeTab === 'blog' && (
            selectedBlogPostId && blogPosts.find((p) => p.id === selectedBlogPostId || p.slug === selectedBlogPostId) ? (
              <BlogDetailScreen
                post={blogPosts.find((p) => p.id === selectedBlogPostId || p.slug === selectedBlogPostId)!}
                allPosts={blogPosts}
                onBack={handleBackToBlogListing}
                onSelectRelatedPost={handleSelectBlogPost}
              />
            ) : (
              <BlogListingScreen
                posts={blogPosts}
                onSelectPost={handleSelectBlogPost}
                onLikePost={handleLikeBlogPost}
              />
            )
          )}
          </Suspense>
        </main>
      </div>

      {/* App License & Attribution Footer (© All Rights Reserved 2026 Rabia Zafar) */}
      <AppFooter
        onNavigateTab={(tab) => handleTabChange(tab as NavTab)}
        onOpenDownloadModal={() => setIsPwaModalOpen(true)}
      />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNavBar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Live Lecture Session Modal */}
      <LiveLectureSessionModal
        lecture={activeLiveLecture}
        onClose={() => setActiveLiveLecture(null)}
      />

      {/* Focus / Pomodoro Timer Modal */}
      <FocusSessionModal
        isOpen={isFocusModalOpen}
        onClose={() => setIsFocusModalOpen(false)}
        onLogFocusMinutes={handleLogFocusMinutes}
      />

      {/* PDF Viewer & Notes Downloader Modal */}
      <PdfViewerModal
        isOpen={!!previewPdfFileName}
        onClose={() => setPreviewPdfFileName(null)}
        fileName={previewPdfFileName || 'Document.pdf'}
      />

      {/* PWA Google Chrome Download & Install Modal */}
      <PWAInstallModal
        isOpen={isPwaModalOpen}
        onClose={() => setIsPwaModalOpen(false)}
        onInstall={install}
        isInstallable={isInstallable}
        isInstalled={isInstalled}
      />

      {/* Full-Height AI Copilot Dock & Information Engine (Spans top-16 to bottom) */}
      <AIFloatingAssistant
        user={user}
        activeContext={activeTab.toUpperCase()}
        onNavigateTab={(tab) => handleTabChange(tab as NavTab)}
      />
    </div>
  );
}
