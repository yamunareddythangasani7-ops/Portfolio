import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolio.ts';
import {
  buildMailtoHref,
  buildPlainTextResume,
  countSkillsByCategory,
  filterProjects,
  filterSkills,
  getAdjacentIndex,
  getNextHeadlineIndex,
  validateContactForm,
} from './portfolio.ts';

test('filterSkills deduplicates All view while preserving category memberships', () => {
  const allSkills = filterSkills(SKILLS, 'All');
  const uniqueNames = new Set(allSkills.map((skill) => skill.name));
  assert.equal(allSkills.length, uniqueNames.size);
  assert.equal(allSkills.length, SKILLS.length - 1);

  const aiSkills = filterSkills(SKILLS, 'AI & Machine Learning');
  assert.equal(aiSkills.length, 5);
  assert.ok(aiSkills.every((skill) => skill.category === 'AI & Machine Learning'));
  assert.equal(countSkillsByCategory(SKILLS, 'Programming'), 5);
  assert.equal(countSkillsByCategory(SKILLS, 'Web Development'), 6);
});

test('filterSkills supports combined search query and proficiency filters', () => {
  const comfortable = filterSkills(SKILLS, {
    category: 'All',
    proficiency: 'Comfortable',
  });
  assert.ok(comfortable.length >= 3);
  assert.ok(comfortable.every((skill) => skill.proficiency === 'Comfortable'));

  const pythonSearch = filterSkills(SKILLS, {
    category: 'All',
    query: 'python',
  });
  assert.ok(pythonSearch.some((skill) => skill.name === 'Python'));

  const none = filterSkills(SKILLS, {
    category: 'All',
    query: 'nonexistent-tool-xyz',
  });
  assert.equal(none.length, 0);
});

test('getAdjacentIndex wraps cleanly in both directions', () => {
  assert.equal(getAdjacentIndex(0, -1, 5), 4);
  assert.equal(getAdjacentIndex(4, 1, 5), 0);
  assert.equal(getAdjacentIndex(2, 1, 5), 3);
  assert.equal(getAdjacentIndex(0, 1, 0), 0);
});

test('filterProjects scopes projects accurately', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, PROJECTS.length);
  const mlProjects = filterProjects(PROJECTS, 'AI & ML');
  assert.equal(mlProjects.length, 1);
  assert.equal(mlProjects[0]?.id, 'ml-concept-notebook');
});

test('getNextHeadlineIndex wraps safely around rotating headlines', () => {
  assert.equal(getNextHeadlineIndex(0, 5), 1);
  assert.equal(getNextHeadlineIndex(4, 5), 0);
  assert.equal(getNextHeadlineIndex(0, 0), 0);
});

test('validateContactForm enforces name, email, and message length', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: '',
    message: 'Hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aarav Patel',
    email: 'aarav@example.com',
    subject: 'Entry-level AI/ML role',
    message: 'Hello Yamuna, I would love to connect about an opportunity.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref returns null when no recipient email is configured and encodes valid mailto', () => {
  const sample = {
    name: 'Aarav',
    email: 'aarav@example.com',
    subject: 'Hello',
    message: 'Reaching out to connect regarding AI/ML work.',
  };
  assert.equal(buildMailtoHref('', sample), null);

  const href = buildMailtoHref('test@example.com', sample);
  assert.ok(href?.startsWith('mailto:test@example.com?'));
  assert.ok(href?.includes('subject=Hello'));
});

test('buildPlainTextResume includes verified identity and excludes invented LinkedIn URL when blank', () => {
  const resume = buildPlainTextResume(PROFILE, SKILLS);
  assert.ok(resume.includes('YAMUNA REDDY THANGASANI'));
  assert.ok(resume.includes('Rayalaseema University'));
  assert.ok(resume.includes('9.0 / 10'));
  assert.ok(resume.includes('https://github.com/yamunareddythangasani7-ops'));
  assert.equal(resume.includes('LinkedIn:'), false);
});
