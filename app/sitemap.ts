import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/lib/business/config';
import { SERVICES } from '@/lib/services/content';

export const dynamic = 'force-static';

type SitemapEntry = MetadataRoute.Sitemap[number];
type PageSettings = Pick<SitemapEntry, 'changeFrequency' | 'priority'> & { lastModified: string };

// Known content dates also cover production builds without full Git history.
const corePages: Record<string, PageSettings> = {
  '/': { lastModified: '2026-12-09', changeFrequency: 'weekly', priority: 1 },
  '/about': { lastModified: '2026-08-28', changeFrequency: 'monthly', priority: 0.8 },
  '/about/leadership': { lastModified: '2026-10-02', changeFrequency: 'monthly', priority: 0.6 },
  '/about/location': { lastModified: '2026-10-15', changeFrequency: 'monthly', priority: 0.7 },
  '/educators': { lastModified: '2026-08-28', changeFrequency: 'monthly', priority: 0.9 },
  '/contact': { lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
  '/group-sat-prep': { lastModified: '2026-12-09', changeFrequency: 'weekly', priority: 0.95 },
  '/diagnostic-test': { lastModified: '2026-10-15', changeFrequency: 'monthly', priority: 0.9 },
};

const excludedPaths = new Set(['/api', '/auth', '/privacy', '/staff', '/tutor-photos']);
const pageFile = /^page\.(?:tsx?|jsx?)$/;

function collectPublicPages(directory: string, route = '/'): { route: string; source: string }[] {
  if (excludedPaths.has(route)) return [];

  const entries = readdirSync(directory, { withFileTypes: true });
  const page = entries.find((entry) => entry.isFile() && pageFile.test(entry.name));
  const children = entries
    .filter((entry) => entry.isDirectory() && !/^[@_\[.]/.test(entry.name))
    .flatMap(({ name }) => {
      const childRoute = name.startsWith('(') ? route : `${route === '/' ? '' : route}/${name}`;
      return collectPublicPages(join(directory, name), childRoute);
    });
  return page ? [{ route, source: join(directory, page.name) }, ...children] : children;
}

function readGit(args: string[]) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fullHistory = readGit(['rev-parse', '--is-shallow-repository']) === 'false';
  const services = new Map(SERVICES.map((service) => [service.path, service]));

  return collectPublicPages('app').map(({ route, source }) => {
    const settings = services.get(route) ?? corePages[route];
    const gitDate = fullHistory ? readGit(['log', '-1', '--format=%cs', '--', source]) : '';
    const lastModified = [settings?.lastModified ?? '', gitDate].sort().at(-1);

    return {
      url: route === '/' ? BUSINESS.url : `${BUSINESS.url}${route}`,
      ...(lastModified ? { lastModified } : {}),
      ...(settings ? { changeFrequency: settings.changeFrequency, priority: settings.priority } : {}),
    };
  });
}
