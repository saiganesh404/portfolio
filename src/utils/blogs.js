const blogModules = import.meta.glob('../pages/blogs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, content: raw };
  }

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    meta[key] = value;
  }

  return { meta, content: match[2] };
}

function formatSlugTitle(slug) {
  return slug
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function extractTitleAndExcerpt(content, slug) {
  const lines = content.split(/\r?\n/);
  let title = '';
  let excerpt = '';

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (!title && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim();
      continue;
    }

    if (!trimmed.startsWith('#') && !trimmed.startsWith('```') && !excerpt) {
      excerpt = trimmed.replace(/[*_`[\]]/g, '');
      break;
    }
  }

  return {
    title: title || formatSlugTitle(slug),
    excerpt,
  };
}

function estimateReadingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getAllBlogs() {
  const posts = Object.entries(blogModules).map(([path, raw]) => {
    const filename = path.split('/').pop() || '';
    const slug = filename.replace(/\.md$/i, '');
    const { meta, content } = parseFrontmatter(raw);
    const extracted = extractTitleAndExcerpt(content, slug);

    return {
      slug,
      title: meta.title || extracted.title,
      date: meta.date || '',
      excerpt: meta.description || meta.excerpt || extracted.excerpt,
      readingTime: estimateReadingTime(content),
      content,
    };
  });

  return posts.sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a.title.localeCompare(b.title);
  });
}

export function getBlogBySlug(slug) {
  return getAllBlogs().find((post) => post.slug === slug) || null;
}
