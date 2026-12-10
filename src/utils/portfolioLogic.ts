import type { InsightArticle, InsightTopic } from '../data/insights';
import type { PortfolioProject, ProjectCategory } from '../data/projects';

export type ProjectFilter = 'All' | ProjectCategory;
export type InsightFilter = 'All' | InsightTopic;

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(current: number, total: number): number {
  return wrapSlideIndex(current + 1, total);
}

export function getPrevSlideIndex(current: number, total: number): number {
  return wrapSlideIndex(current - 1, total);
}

export function resolveSwipeDirection(
  startX: number,
  endX: number,
  thresholdPx = 45
): 'next' | 'prev' | null {
  const delta = endX - startX;
  if (Math.abs(delta) < thresholdPx) {
    return null;
  }
  return delta < 0 ? 'next' : 'prev';
}

export function filterProjectsByCategory(
  projects: readonly PortfolioProject[],
  category: ProjectFilter
): PortfolioProject[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function filterInsightsByTopic(
  articles: readonly InsightArticle[],
  topic: InsightFilter
): InsightArticle[] {
  if (topic === 'All') {
    return [...articles];
  }
  return articles.filter((article) => article.topic === topic);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a concise subject (at least 3 characters).';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
