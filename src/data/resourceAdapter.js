// Single entry point between raw content (freeResources.js today, Notion sync later)
// and the Free Resources UI. The UI only reads the shape returned by normalizeResource,
// so a new Notion field or a missing one is handled here and nowhere else.

const asArray = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const asString = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));

export function normalizeResource(raw, index = 0) {
  const content = raw.content || {};
  return {
    id: asString(raw.id) || `resource-${index}`,
    title: asString(raw.title),
    subtitle: asString(raw.subtitle),
    summary: asString(raw.summary),
    category: asString(raw.category) || 'อื่นๆ',
    badge: asString(raw.categoryBadge),
    readTime: asString(raw.readTime),
    date: asString(raw.date),
    tags: asArray(raw.tags).map(asString),
    coverImage: raw.coverImage || null,
    demo: raw.demoLink ? { href: raw.demoLink, label: raw.demoLabel || 'เปิด demo' } : null,
    download: raw.downloadFile ? { href: raw.downloadFile, label: raw.downloadLabel || 'ดาวน์โหลดไฟล์' } : null,
    directory: raw.skillCategories
      ? {
          label: raw.directoryLabel || 'Skills',
          groups: asArray(raw.skillCategories).map((c) => ({
            name: asString(c.name),
            items: asArray(c.skills).map((s) => ({
              name: asString(s.name),
              desc: asString(s.desc),
              href: s.link ? `https://${String(s.link).replace(/^https?:\/\//, '')}` : null,
              label: s.label || 'GitHub',
            })),
          })),
        }
      : null,
    intro: asString(content.intro),
    steps: asArray(content.workflowSteps).map((s) => ({ step: asString(s.step), desc: asString(s.desc) })),
    prompt: asString(content.promptCopyText),
    takeaways: asArray(content.takeaways).map(asString),
    cta: raw.cta
      ? {
          title: asString(raw.cta.title),
          description: asString(raw.cta.description),
          primary: asString(raw.cta.primaryBtnText),
          secondary: asString(raw.cta.secondaryBtnText),
        }
      : null,
  };
}

// Numbers follow publish order (date, then position in the source), so an entry keeps
// its number when newer ones are added. The list is shown newest first.
export function buildLibrary(rawList) {
  const items = rawList.map((r, i) => ({ ...normalizeResource(r, i), _i: i }));
  const asc = [...items].sort((a, b) => a.date.localeCompare(b.date) || a._i - b._i);
  asc.forEach((it, n) => { it.number = n + 1; });
  const list = [...asc].reverse();
  const counts = new Map();
  list.forEach((it) => counts.set(it.category, (counts.get(it.category) || 0) + 1));
  const categories = [...counts.entries()].map(([name, count]) => ({ name, count }));
  const latest = list.length ? list[0].date : '';
  return { list, categories, latest };
}

export const formatNumber = (n) => String(n).padStart(3, '0');
