import {
  bscsSubjectsList,
  mastersPhdResourcesList,
  mdcatPastPapersList,
  mdcatSubjectsList,
  youtubeEducationalChannelsList,
} from '../data/academicData';
import { initialBlogPosts } from '../data/blogData';
import { getMDCATNotes } from '../data/mdcatNotes';
import { initialQuizzes, initialSummaries } from '../data/mockData';

/**
 * On-device study agent.
 *
 * When live Gemini AI is configured, the copilot uses it. Until then (or if
 * the AI service is unreachable), this agent still answers real questions by
 * searching DeepStudy's own content: BSCS subjects, MDCAT subjects and sample
 * MCQs, quiz questions with explanations, lecture summaries, research
 * resources, blog articles and YouTube channels. It never invents an answer
 * it cannot ground in that content — if nothing matches, it says so and
 * suggests what to ask instead.
 */

interface KnowledgeEntry {
  title: string;
  source: string;
  tab?: string;
  keywords: string;
  answer: string;
}

const STOP_WORDS = new Set([
  'what', 'is', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or',
  'how', 'why', 'when', 'which', 'explain', 'tell', 'me', 'about', 'please',
  'kya', 'hai', 'ka', 'ki', 'ke', 'mein', 'aur', 'batao', 'samjhao',
]);

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word))
    .map((word) => (word.length > 4 && word.endsWith('s') ? word.slice(0, -1) : word));
}

function buildKnowledge(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];

  for (const subject of bscsSubjectsList) {
    entries.push({
      title: `${subject.code} — ${subject.title}`,
      source: 'BSCS Hub',
      tab: 'bscs',
      keywords: `${subject.title} ${subject.code} ${subject.keyTopics.join(' ')} ${subject.cheatSheetSummary} ${subject.topAlgorithmsOrConcepts.map((c) => c.name).join(' ')}`,
      answer: [
        `### ${subject.title} (${subject.code})`,
        subject.overview,
        '',
        `**Key topics:** ${subject.keyTopics.join(', ')}`,
        '',
        `**Cheat sheet:** ${subject.cheatSheetSummary}`,
        '',
        ...subject.topAlgorithmsOrConcepts.map(
          (c) => `- **${c.name}** (${c.complexityOrFormula}): ${c.summary}`
        ),
      ].join('\n'),
    });
    for (const mod of subject.lectureModules) {
      entries.push({
        title: `${subject.title}: ${mod.title}`,
        source: 'BSCS Hub',
        tab: 'bscs',
        keywords: `${subject.title} ${mod.title} ${mod.keyPoints.join(' ')}`,
        answer: [
          `### ${mod.title}`,
          mod.description,
          '',
          ...mod.keyPoints.map((point) => `- ${point}`),
          ...(mod.codeSnippet ? ['', '```', mod.codeSnippet, '```'] : []),
        ].join('\n'),
      });
    }
  }

  for (const subject of mdcatSubjectsList) {
    entries.push({
      title: `MDCAT ${subject.name}`,
      source: 'MDCAT Hub',
      tab: 'mdcat',
      keywords: `mdcat ${subject.name} ${subject.highYieldTopics.join(' ')}`,
      answer: [
        `### MDCAT ${subject.name}`,
        `Weightage: ${subject.weightage} (${subject.totalMarks} marks).`,
        '',
        `**High-yield topics:** ${subject.highYieldTopics.join(', ')}`,
        '',
        ...subject.formulaSheet.map(
          (f) => `- **${f.title}:** ${f.formula} — ${f.explanation}`
        ),
      ].join('\n'),
    });
  }

  for (const subject of mdcatSubjectsList) {
    for (const chapter of getMDCATNotes(subject.id)) {
      entries.push({
        title: `MDCAT ${subject.name} — ${chapter.title}`,
        source: 'MDCAT original notes',
        tab: 'mdcat',
        keywords: `mdcat ${subject.name} ${chapter.title} ${chapter.keyPoints.join(' ')}`,
        answer: [
          `### ${chapter.title} (MDCAT ${subject.name})`,
          chapter.overview,
          '',
          ...chapter.keyPoints.map((point) => `- ${point}`),
          '',
          `**Exam trap:** ${chapter.examTrap}`,
        ].join('\n'),
      });
    }
  }

  for (const paper of mdcatPastPapersList) {
    for (const q of paper.sampleQuestions) {
      entries.push({
        title: `MDCAT ${paper.year} ${q.subject} MCQ`,
        source: 'MDCAT sample paper',
        tab: 'mdcat',
        keywords: `${q.subject} ${q.question}`,
        answer: [
          `### ${q.subject} MCQ (MDCAT ${paper.year} sample)`,
          q.question,
          '',
          ...q.options.map(
            (option, i) =>
              `${String.fromCharCode(65 + i)}. ${option}${i === q.correctIndex ? '  ✅' : ''}`
          ),
          '',
          `**Correct answer:** ${q.options[q.correctIndex]}`,
          `**Why:** ${q.rationale}`,
        ].join('\n'),
      });
    }
  }

  for (const quiz of initialQuizzes) {
    for (const q of quiz.questions) {
      entries.push({
        title: `${quiz.title} — practice question`,
        source: 'Quizzes',
        tab: 'quizzes',
        keywords: `${quiz.subject} ${quiz.title} ${q.question}`,
        answer: [
          `### ${quiz.subject} practice question`,
          q.question,
          '',
          ...q.options.map(
            (option, i) =>
              `${String.fromCharCode(65 + i)}. ${option}${i === q.correctIndex ? '  ✅' : ''}`
          ),
          '',
          `**Correct answer:** ${q.options[q.correctIndex]}`,
          ...(q.explanation ? [`**Why:** ${q.explanation}`] : []),
        ].join('\n'),
      });
    }
  }

  for (const summary of initialSummaries) {
    entries.push({
      title: summary.title,
      source: 'Lecture summaries',
      tab: 'summaries',
      keywords: `${summary.subject} ${summary.title} ${summary.excerpt} ${summary.keyTakeaways.join(' ')} ${summary.glossary.map((g) => g.term).join(' ')} ${summary.fullContent.slice(0, 600)}`,
      answer: [
        `### ${summary.title}`,
        summary.fullContent,
        '',
        '**Key takeaways:**',
        ...summary.keyTakeaways.map((point) => `- ${point}`),
      ].join('\n'),
    });
  }

  for (const resource of mastersPhdResourcesList) {
    entries.push({
      title: resource.title,
      source: 'MS & PhD Hub',
      tab: 'masters_phd',
      keywords: `${resource.field} ${resource.title} ${resource.keyContributions.join(' ')}`,
      answer: [
        `### ${resource.title}`,
        `_${resource.author} (${resource.year}) — ${resource.level}_`,
        '',
        resource.abstract,
        '',
        '**Key contributions:**',
        ...resource.keyContributions.map((point) => `- ${point}`),
        '',
        `**Methodology:** ${resource.methodologyOverview}`,
      ].join('\n'),
    });
  }

  for (const post of initialBlogPosts) {
    entries.push({
      title: post.title,
      source: 'DeepStudy Blog',
      tab: 'blog',
      keywords: `${post.category} ${post.title} ${post.shortDescription} ${post.tags.join(' ')}`,
      answer: [
        `### ${post.title}`,
        post.shortDescription,
        '',
        post.content.intro,
        '',
        'Open the **Blog** tab to read the full article with examples and a study plan.',
      ].join('\n'),
    });
  }

  for (const channel of youtubeEducationalChannelsList) {
    entries.push({
      title: channel.channelName,
      source: 'YouTube Hub',
      tab: 'youtube',
      keywords: `youtube channel lectures ${channel.category} ${channel.channelName} ${channel.tags.join(' ')}`,
      answer: [
        `### ${channel.channelName}`,
        channel.description,
        '',
        `**Best for:** ${channel.category}`,
        `**Featured:** ${channel.featuredVideoTitle}`,
        '',
        'Open the **YouTube Hub** tab for direct playlist links.',
      ].join('\n'),
    });
  }

  return entries;
}

let cachedKnowledge: KnowledgeEntry[] | null = null;

export interface LocalAgentAnswer {
  text: string;
  source: string;
  tab?: string;
  grounded: boolean;
}

/** Answer from DeepStudy's own content. `grounded:false` means no match. */
export function answerFromLibrary(question: string): LocalAgentAnswer {
  if (!cachedKnowledge) cachedKnowledge = buildKnowledge();
  const queryTokens = tokens(question);
  if (!queryTokens.length) {
    return { text: '', source: '', grounded: false };
  }

  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  let bestCoverage = 0;

  for (const entry of cachedKnowledge) {
    const titleTokens = new Set(tokens(entry.title));
    const keywordTokens = new Set(tokens(entry.keywords));
    let score = 0;
    let matched = 0;
    for (const token of queryTokens) {
      if (titleTokens.has(token)) { score += 3; matched += 1; }
      else if (keywordTokens.has(token)) { score += 1; matched += 1; }
    }
    if (entry.source === 'YouTube Hub' && queryTokens.includes('youtube')) score += 4;
    // Prefer entries that cover more of the question.
    score = score / Math.sqrt(queryTokens.length);
    if (score > bestScore) {
      bestScore = score;
      bestCoverage = matched / queryTokens.length;
      best = entry;
    }
  }

  if (!best || bestScore < 1.5 || (queryTokens.length > 2 && bestCoverage < 0.34)) {
    return { text: '', source: '', grounded: false };
  }

  return {
    text: `${best.answer}\n\n_Source: ${best.source} in DeepStudy._`,
    source: best.source,
    tab: best.tab,
    grounded: true,
  };
}
