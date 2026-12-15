import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('prerender-routes: dist/index.html not found');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    routePath: 'about',
    title: 'About | Priyanshu Rawat — Senior Software Engineer',
    description:
      'Learn about Priyanshu Rawat — Senior Software Engineer moving into product management, helping founders pressure-test ideas and ship scalable systems.',
    url: 'https://priyanshurawat.co.in/about',
  },
  {
    routePath: 'projects',
    title: 'Projects | Priyanshu Rawat — Senior Full-Stack & AI Engineer',
    description:
      'Selected full-stack and AI projects by Priyanshu Rawat, including SyncScripts, EchoMap, 4Her Health, and AI workflow systems.',
    url: 'https://priyanshurawat.co.in/projects',
  },
  {
    routePath: 'playground',
    title: 'Playground | Priyanshu Rawat — Interactive WebGL & UI Lab',
    description:
      'Interactive WebGL2 physics, tactile split-flap typography, and kinetic UI experiments by Priyanshu Rawat.',
    url: 'https://priyanshurawat.co.in/playground',
  },
];

for (const r of routes) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${r.title}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${r.url}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${r.url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${r.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${r.title}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${r.description}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${r.description}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:description" content="${r.description}" />`
  );

  const outDir = path.join(distDir, r.routePath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`prerender-routes: wrote static route HTML for ${routes.map((r) => `/${r.routePath}`).join(', ')}`);
