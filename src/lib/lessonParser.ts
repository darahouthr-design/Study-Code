import type { Course, Lesson, LessonBlock, LessonBlockType, QuizQuestion } from '../types/academy';

const VALID_BLOCK_TYPES = new Set<LessonBlockType>([
  'heading',
  'paragraph',
  'image',
  'video',
  'code',
  'explanation',
  'warning',
  'info',
  'exercise',
  'quiz',
  'downloadable',
]);

export interface ParsedLessonDraft {
  id?: string;
  orderIndex?: number;
  title: string;
  description: string;
  objectives: string[];
  commonMistakes: string[];
  expectedOutput: string;
  summary: string;
  durationMinutes: number;
  published: boolean;
  blocks: LessonBlock[];
}

export interface LessonParseResult {
  lessons: ParsedLessonDraft[];
  blocksOnly?: LessonBlock[];
  warnings: string[];
}

export function makeSafeFirestoreId(raw: string, prefix = 'lesson'): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
  if (cleaned.length >= 2) return cleaned;
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function cleanBlock(raw: Partial<LessonBlock>, idx: number, defaultLang: string): LessonBlock {
  const type: LessonBlockType =
    raw.type && VALID_BLOCK_TYPES.has(raw.type) ? raw.type : 'paragraph';
  const id = makeSafeFirestoreId(raw.id || `blk-${Date.now()}-${idx}`, 'blk');

  const block: LessonBlock = {
    id,
    type,
  };

  if (typeof raw.title === 'string' && raw.title.trim()) {
    block.title = raw.title.trim().slice(0, 240);
  }
  if (typeof raw.content === 'string') {
    block.content = raw.content;
  }
  if (type === 'code' || type === 'exercise') {
    block.language =
      typeof raw.language === 'string' && raw.language.trim()
        ? raw.language.trim().slice(0, 40)
        : defaultLang || 'javascript';
  }
  if (type === 'image' && typeof raw.imageUrl === 'string' && raw.imageUrl.trim()) {
    block.imageUrl = raw.imageUrl.trim().slice(0, 1000);
  }
  if (type === 'video' && typeof raw.videoUrl === 'string' && raw.videoUrl.trim()) {
    block.videoUrl = raw.videoUrl.trim().slice(0, 1000);
  }
  if (type === 'downloadable' && typeof raw.fileName === 'string' && raw.fileName.trim()) {
    block.fileName = raw.fileName.trim().slice(0, 160);
  }
  if (type === 'exercise') {
    block.starterCode = typeof raw.starterCode === 'string' ? raw.starterCode : raw.content || '';
    if (typeof raw.expectedOutput === 'string' && raw.expectedOutput.trim()) {
      block.expectedOutput = raw.expectedOutput.trim().slice(0, 2000);
    }
  }
  if (type === 'quiz') {
    const rawQs = Array.isArray(raw.questions) ? raw.questions : [];
    const normalizedQs: QuizQuestion[] = rawQs
      .filter((q) => q && typeof q.question === 'string' && q.question.trim().length > 0)
      .slice(0, 20)
      .map((q) => {
        const opts = Array.isArray(q.options)
          ? q.options.map((o) => String(o)).filter((o) => o.trim().length > 0)
          : ['Option A', 'Option B'];
        const safeOpts = opts.length >= 2 ? opts : ['Option A', 'Option B'];
        const correctIdx =
          typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < safeOpts.length
            ? Math.trunc(q.correctIndex)
            : 0;
        return {
          question: q.question.trim(),
          options: safeOpts,
          correctIndex: correctIdx,
          ...(typeof q.explanation === 'string' && q.explanation.trim()
            ? { explanation: q.explanation.trim() }
            : {}),
        };
      });
    block.questions =
      normalizedQs.length > 0
        ? normalizedQs
        : [
            {
              question: 'Knowledge check question?',
              options: ['Option A', 'Option B'],
              correctIndex: 0,
              explanation: 'Option A is correct.',
            },
          ];
  }

  return block;
}

export function compactBlocksToLimit(blocks: LessonBlock[], maxBlocks = 50): {
  blocks: LessonBlock[];
  compacted: boolean;
} {
  if (blocks.length <= maxBlocks) {
    return { blocks, compacted: false };
  }
  const merged: LessonBlock[] = [];
  for (const blk of blocks) {
    const prev = merged[merged.length - 1];
    if (
      merged.length >= maxBlocks - 1 &&
      prev &&
      (prev.type === 'paragraph' || prev.type === 'explanation') &&
      (blk.type === 'paragraph' || blk.type === 'explanation' || blk.type === 'heading')
    ) {
      const addition =
        blk.type === 'heading'
          ? `\n\n### ${blk.title || blk.content || ''}`
          : `${blk.title ? `\n\n### ${blk.title}` : ''}\n${blk.content || ''}`;
      prev.content = `${prev.content || ''}${addition}`.trim();
    } else {
      merged.push({ ...blk });
    }
  }
  return {
    blocks: merged.slice(0, maxBlocks),
    compacted: true,
  };
}

export function sanitizeLessonForFirestore(
  input: Partial<Lesson> & { title: string; description: string },
  courseId: string,
  defaultOrderIndex: number,
  defaultLang = 'javascript'
): Omit<Lesson, 'createdAt' | 'updatedAt'> {
  const safeTitle = input.title.trim().slice(0, 160);
  const finalTitle = safeTitle.length >= 2 ? safeTitle : 'Untitled Lesson';
  const safeDesc = (input.description || finalTitle).trim().slice(0, 1000);
  const finalDesc = safeDesc.length >= 1 ? safeDesc : finalTitle;

  const cleanedBlocks = (Array.isArray(input.blocks) ? input.blocks : []).map((b, i) =>
    cleanBlock(b, i, defaultLang)
  );
  const { blocks } = compactBlocksToLimit(
    cleanedBlocks.length > 0
      ? cleanedBlocks
      : [{ id: `blk-${Date.now()}`, type: 'paragraph', content: finalDesc }],
    50
  );

  const objectives = (Array.isArray(input.objectives) ? input.objectives : [])
    .map((o) => String(o).trim())
    .filter(Boolean)
    .slice(0, 15);

  const commonMistakes = (Array.isArray(input.commonMistakes) ? input.commonMistakes : [])
    .map((m) => String(m).trim())
    .filter(Boolean)
    .slice(0, 15);

  const orderIndexRaw =
    typeof input.orderIndex === 'number' && Number.isFinite(input.orderIndex)
      ? Math.trunc(input.orderIndex)
      : defaultOrderIndex;
  const orderIndex = Math.max(0, Math.min(500, orderIndexRaw));

  const durationRaw =
    typeof input.durationMinutes === 'number' && Number.isFinite(input.durationMinutes)
      ? Math.trunc(input.durationMinutes)
      : 20;
  const durationMinutes = Math.max(1, Math.min(600, durationRaw));

  return {
    id: makeSafeFirestoreId(input.id || `lesson-${Date.now()}`, 'lesson'),
    courseId: makeSafeFirestoreId(courseId, 'course'),
    orderIndex,
    title: finalTitle,
    description: finalDesc,
    objectives:
      objectives.length > 0 ? objectives : ['Understand core concepts and complete practice steps'],
    blocks,
    expectedOutput: (input.expectedOutput || '').trim().slice(0, 2000),
    commonMistakes:
      commonMistakes.length > 0 ? commonMistakes : ['Review edge cases before submitting code'],
    summary: (input.summary || '').trim().slice(0, 2000),
    durationMinutes,
    published: input.published !== false,
  };
}

function parseMarkdownToBlocks(markdown: string, defaultLang: string): {
  title?: string;
  description?: string;
  blocks: LessonBlock[];
} {
  const normalized = markdown.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  const blocks: LessonBlock[] = [];

  let inferredTitle: string | undefined;
  let inferredDesc: string | undefined;
  let textBuffer: string[] = [];
  let currentSectionTitle: string | undefined;

  const flushText = () => {
    const joined = textBuffer.join('\n').trim();
    textBuffer = [];
    if (!joined) {
      if (currentSectionTitle) {
        blocks.push({
          id: `b-${Date.now()}-${blocks.length}`,
          type: 'heading',
          title: currentSectionTitle,
        });
        currentSectionTitle = undefined;
      }
      return;
    }

    if (!inferredDesc) {
      const plainFirst = joined.replace(/[#*`>|]/g, '').trim().slice(0, 280);
      if (plainFirst) inferredDesc = plainFirst;
    }

    const isWarning = /^(?:>\s*)?(?:\*\*|)?(?:warning|caution|common mistake|កំហុស|ប្រុងប្រយ័ត្ន)/i.test(joined);
    const isInfo = /^(?:>\s*)?(?:\*\*|)?(?:note|info|tip|reference|ដំបូន្មាន|ឯកសារយោង)/i.test(joined);

    blocks.push({
      id: `b-${Date.now()}-${blocks.length}`,
      type: isWarning ? 'warning' : isInfo ? 'info' : currentSectionTitle ? 'explanation' : 'paragraph',
      ...(currentSectionTitle ? { title: currentSectionTitle } : {}),
      content: joined,
    });
    currentSectionTitle = undefined;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Fenced code block ```lang ... ```
    const fenceMatch = /^```([a-zA-Z0-9_-]*)\s*$/.exec(trimmed);
    if (fenceMatch) {
      flushText();
      const lang = fenceMatch[1] || defaultLang || 'plaintext';
      i += 1;
      const codeLines: string[] = [];
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push({
        id: `b-${Date.now()}-${blocks.length}`,
        type: 'code',
        title: `${lang.toUpperCase()} Example`,
        language: lang,
        content: codeLines.join('\n'),
      });
      i += 1;
      continue;
    }

    // Top-level H1 title
    const h1Match = /^#\s+(.+)$/.exec(trimmed);
    if (h1Match && !inferredTitle) {
      inferredTitle = h1Match[1].trim().slice(0, 160);
      i += 1;
      continue;
    }

    // H2 section heading splits blocks cleanly
    const h2Match = /^##\s+(.+)$/.exec(trimmed);
    if (h2Match) {
      flushText();
      currentSectionTitle = h2Match[1].trim().slice(0, 200);
      i += 1;
      continue;
    }

    textBuffer.push(line);
    i += 1;
  }

  flushText();

  return {
    title: inferredTitle,
    description: inferredDesc,
    blocks,
  };
}

export function parseUploadedLessonContent(
  rawText: string,
  fileName: string,
  defaultLang: string,
  fallbackTitle = 'Uploaded Lesson'
): LessonParseResult {
  const warnings: string[] = [];
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('The uploaded content is empty.');
  }

  const looksJson =
    fileName.toLowerCase().endsWith('.json') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('[');

  if (looksJson) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      throw new Error(
        `Invalid JSON format: ${err instanceof Error ? err.message : 'Unable to parse JSON'}`
      );
    }

    // Support { blocks: [...] } for uploading detailed blocks directly
    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      Array.isArray((parsed as { blocks?: unknown[] }).blocks) &&
      !(parsed as { title?: string }).title
    ) {
      const rawBlocks = (parsed as { blocks: Partial<LessonBlock>[] }).blocks;
      const cleaned = rawBlocks.map((b, idx) => cleanBlock(b, idx, defaultLang));
      const { blocks, compacted } = compactBlocksToLimit(cleaned, 50);
      if (compacted) {
        warnings.push('Block count exceeded Firestore limit (50) and adjacent sections were merged.');
      }
      return { lessons: [], blocksOnly: blocks, warnings };
    }

    const rawItems: Array<Partial<Lesson>> = Array.isArray(parsed)
      ? (parsed as Array<Partial<Lesson>>)
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as { lessons?: unknown[] }).lessons)
        ? ((parsed as { lessons: Array<Partial<Lesson>> }).lessons)
        : [parsed as Partial<Lesson>];

    if (rawItems.length === 0) {
      throw new Error('No lessons found in JSON file.');
    }

    const lessons: ParsedLessonDraft[] = rawItems.map((item, idx) => {
      const title =
        typeof item.title === 'string' && item.title.trim().length >= 2
          ? item.title.trim()
          : `${fallbackTitle} ${idx + 1}`;
      const description =
        typeof item.description === 'string' && item.description.trim().length > 0
          ? item.description.trim()
          : title;

      const cleaned = (Array.isArray(item.blocks) ? item.blocks : []).map((b, bi) =>
        cleanBlock(b, bi, defaultLang)
      );
      const { blocks, compacted } = compactBlocksToLimit(
        cleaned.length > 0
          ? cleaned
          : [{ id: `b-${Date.now()}-${idx}`, type: 'paragraph', content: description }],
        50
      );
      if (compacted) {
        warnings.push(`Lesson "${title}" exceeded 50 blocks and was compacted automatically.`);
      }
      if (title.length > 160) {
        warnings.push(`Lesson "${title.slice(0, 30)}..." title was truncated to 160 characters.`);
      }

      return {
        ...(typeof item.id === 'string' && item.id.trim() ? { id: item.id.trim() } : {}),
        ...(typeof item.orderIndex === 'number' ? { orderIndex: item.orderIndex } : {}),
        title: title.slice(0, 160),
        description: description.slice(0, 1000),
        objectives: Array.isArray(item.objectives)
          ? item.objectives.map((o) => String(o).trim()).filter(Boolean).slice(0, 15)
          : [],
        commonMistakes: Array.isArray(item.commonMistakes)
          ? item.commonMistakes.map((m) => String(m).trim()).filter(Boolean).slice(0, 15)
          : [],
        expectedOutput: typeof item.expectedOutput === 'string' ? item.expectedOutput.slice(0, 2000) : '',
        summary: typeof item.summary === 'string' ? item.summary.slice(0, 2000) : '',
        durationMinutes:
          typeof item.durationMinutes === 'number' && item.durationMinutes > 0
            ? Math.min(600, Math.trunc(item.durationMinutes))
            : 25,
        published: item.published !== false,
        blocks,
      };
    });

    return { lessons, warnings };
  }

  // Markdown / Plain Text format
  const md = parseMarkdownToBlocks(trimmed, defaultLang);
  const { blocks, compacted } = compactBlocksToLimit(md.blocks, 50);
  if (compacted) {
    warnings.push('Markdown sections exceeded 50 blocks and were merged cleanly to fit Firestore rules.');
  }

  const baseName = fileName.replace(/\.(md|markdown|txt)$/i, '').trim() || fallbackTitle;
  const title = (md.title || baseName || fallbackTitle).slice(0, 160);
  const description = (md.description || title).slice(0, 1000);

  return {
    lessons: [
      {
        title,
        description,
        objectives: [],
        commonMistakes: [],
        expectedOutput: '',
        summary: '',
        durationMinutes: Math.max(10, Math.min(120, blocks.length * 3)),
        published: true,
        blocks,
      },
    ],
    blocksOnly: blocks,
    warnings,
  };
}

export function buildSampleLessonJson(course?: Course): string {
  const lang = course?.language || 'javascript';
  const sample = {
    title: `${course?.category || 'Web'} — Practical Lesson Template`,
    description: `Structured lesson uploaded for ${course?.title || 'Academy Course Library'}.`,
    durationMinutes: 30,
    published: true,
    objectives: [
      'Understand core engineering concepts cleanly',
      'Apply syntax examples and complete the practice quiz',
    ],
    commonMistakes: ['Forgetting to validate input boundaries'],
    expectedOutput: 'Clean console or rendered visual output.',
    summary: 'Lesson completed with verified code example and quiz.',
    blocks: [
      {
        type: 'heading',
        title: 'Chapter 1: Core Concept',
      },
      {
        type: 'explanation',
        title: 'Key Principles & Comparison',
        content:
          'Write clear Markdown prose, bullet lists, and tables here:\n\n- Supports **bold**, `inline code`, and lists\n- Supports structured tables\n\n| Feature | Purpose |\n|---|---|\n| Layout | Structure elements |\n| State | Manage dynamic UI |',
      },
      {
        type: 'code',
        title: 'Standard Code Example',
        language: lang,
        content: `// Replace with your ${lang} example\nconsole.log("Hello Academy");`,
      },
      {
        type: 'quiz',
        title: 'Knowledge Check',
        questions: [
          {
            question: 'Which option demonstrates best practice?',
            options: ['Option A (Correct)', 'Option B', 'Option C'],
            correctIndex: 0,
            explanation: 'Option A follows production engineering standards.',
          },
        ],
      },
    ],
  };
  return JSON.stringify(sample, null, 2);
}

export function buildSampleLessonMarkdown(course?: Course): string {
  const lang = course?.language || 'css';
  return `# ${course?.category || 'CSS3'} — Sample Lesson Title

## Chapter 1: Introduction & Concepts
Write your detailed lesson explanation here. You can include **bold text**, \`inline code\`, bullet lists, and Markdown tables:

- Point 1: Clear explanation
- Point 2: Practical example

| Property | Description |
|---|---|
| \`display\` | Defines layout behavior |
| \`gap\` | Adds spacing between items |

## Chapter 2: Standard Code Example
\`\`\`${lang}
/* Sample ${lang} code block */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
\`\`\`

## Note: Key Takeaways
Always test responsive breakpoints across Desktop, Tablet, and Mobile viewports.
`;
}
