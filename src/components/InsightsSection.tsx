import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  INSIGHT_ARTICLES,
  INSIGHT_TOPICS,
  type InsightArticle,
} from '../data/insights';
import {
  filterInsightsByTopic,
  type InsightFilter,
} from '../utils/portfolioLogic';
import { InsightModal } from './InsightModal';

const TOPIC_OPTIONS: readonly InsightFilter[] = ['All', ...INSIGHT_TOPICS];

export function InsightsSection() {
  const [selectedTopic, setSelectedTopic] = useState<InsightFilter>('All');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const visibleArticles = filterInsightsByTopic(INSIGHT_ARTICLES, selectedTopic);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="bg-[#F8F9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              Essays &amp; Reflections
            </p>
            <h2
              id="insights-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#111317] [text-wrap:balance]"
            >
              Insights &amp; Writing
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Perspectives on leadership, bureaucratic reform, engineering discipline, and
            thoughtful digital transformation.
          </p>
        </div>

        {/* Topic Filter Buttons */}
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
        >
          {TOPIC_OPTIONS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                aria-pressed={isActive}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-[#111317] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#111317]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Editorial Articles Grid */}
        <div
          data-testid="insights-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleArticles.map((article, idx) => {
            const isFeaturedWide =
              selectedTopic === 'All' && idx === 0;

            return (
              <article
                key={article.id}
                className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-150 hover:border-slate-300 ${
                  isFeaturedWide ? 'md:col-span-2 bg-[#0F172A] text-white border-[#0F172A]' : ''
                }`}
              >
                <div>
                  <div
                    className={`flex flex-wrap items-center gap-2 text-sm ${
                      isFeaturedWide ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    <span className={isFeaturedWide ? 'text-[#60A5FA] font-medium' : 'text-[#2563EB] font-medium'}>
                      {article.topic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.readTime}</span>
                  </div>

                  <h3
                    className={`mt-3 font-display font-bold leading-snug ${
                      isFeaturedWide
                        ? 'text-white text-2xl sm:text-3xl'
                        : 'text-[#111317] text-xl'
                    }`}
                  >
                    {article.title}
                  </h3>

                  <p
                    className={`mt-3 text-base leading-relaxed ${
                      isFeaturedWide ? 'text-slate-300 max-w-2xl' : 'text-slate-600'
                    }`}
                  >
                    {article.excerpt}
                  </p>
                </div>

                <div
                  className={`mt-6 border-t pt-4 ${
                    isFeaturedWide ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm ${
                      isFeaturedWide
                        ? 'text-white hover:text-[#60A5FA]'
                        : 'text-[#111317] hover:text-[#2563EB]'
                    }`}
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <InsightModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
