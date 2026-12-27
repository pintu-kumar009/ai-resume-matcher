const SKILLS = {
  javascript: ['javascript'], typescript: ['typescript'], react: ['react', 'react.js', 'reactjs'],
  'node.js': ['node.js', 'nodejs', 'node'], express: ['express', 'express.js'], mongodb: ['mongodb'],
  sql: ['sql'], mysql: ['mysql'], postgresql: ['postgresql', 'postgres'], python: ['python'], java: ['java'],
  html: ['html'], css: ['css'], tailwind: ['tailwind'], redux: ['redux'], 'rest api': ['rest api', 'rest apis', 'restful'],
  jwt: ['jwt'], git: ['git'], aws: ['aws'], docker: ['docker'], testing: ['testing', 'jest'], 'power bi': ['power bi']
};

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function findSkills(text) {
  const lower = text.toLowerCase();
  return Object.keys(SKILLS).filter((skill) =>
    SKILLS[skill].some((alias) => new RegExp(`(^|[^a-z0-9])${escape(alias)}($|[^a-z0-9])`).test(lower)));
}

export function keywordMatch(resume, job) {
  const wanted = findSkills(job);
  const have = new Set(findSkills(resume));
  const matched = wanted.filter((s) => have.has(s));
  const missing = wanted.filter((s) => !have.has(s));
  return {
    score: wanted.length ? Math.round((matched.length / wanted.length) * 100) : null,
    matched,
    missing,
    suggestions: missing.map((s) => `If you have really used ${s}, show it in a project. If not, consider learning it.`),
    source: 'keywords'
  };
}
