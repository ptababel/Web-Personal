import test from 'node:test';
import assert from 'node:assert/strict';
import { INSIGHT_ARTICLES } from '../data/insights';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import {
  filterInsightsByTopic,
  filterProjectsByCategory,
  getNextSlideIndex,
  getPrevSlideIndex,
  hasContactFormErrors,
  resolveSwipeDirection,
  validateContactForm,
  wrapSlideIndex,
} from './portfolioLogic';

test('slideshow index wraps forward and backward cleanly', () => {
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
  assert.equal(getPrevSlideIndex(2, 4), 1);
  assert.equal(wrapSlideIndex(-1, 4), 3);
  assert.equal(wrapSlideIndex(0, 0), 0);
});

test('swipe direction respects threshold', () => {
  assert.equal(resolveSwipeDirection(300, 220), 'next');
  assert.equal(resolveSwipeDirection(150, 240), 'prev');
  assert.equal(resolveSwipeDirection(200, 215), null);
});

test('project category filter returns matching entries', () => {
  assert.equal(filterProjectsByCategory(PORTFOLIO_PROJECTS, 'All').length, 6);
  const engineering = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Engineering Improvement');
  assert.equal(engineering.length, 2);
  assert.equal(engineering[0]?.category, 'Engineering Improvement');
});

test('insight topic filter returns matching essays', () => {
  assert.equal(filterInsightsByTopic(INSIGHT_ARTICLES, 'All').length, 5);
  const manufacturing = filterInsightsByTopic(INSIGHT_ARTICLES, 'Manufacturing & Quality');
  assert.equal(manufacturing.length, 1);
  assert.equal(manufacturing[0]?.topic, 'Manufacturing & Quality');
});

test('contact form validation rejects empty or malformed fields and passes valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(hasContactFormErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.subject);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Budi Santoso',
    email: 'budi@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Hello Dhana, I would like to discuss a public service technology initiative.',
  });
  assert.equal(hasContactFormErrors(valid), false);
});
