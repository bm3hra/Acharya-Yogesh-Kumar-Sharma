import React, {useState} from 'react';
import {TESTIMONIALS, Testimonial} from '../data/siteData';

type FilterCategory = 'सभी' | Testimonial['serviceCategory'];

const CATEGORIES: FilterCategory[] = ['सभी', 'जन्म कुंडली', 'विवाह मिलान', 'वास्तु एवं व्यापार'];

export const TestimonialsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('सभी');

  const visibleTestimonials =
    selectedCategory === 'सभी'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.serviceCategory === selectedCategory);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 lg:py-24 bg-[#EEF2FB] border-y border-[#DCE3F2]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header Row + Interactive Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6D11] mb-2">
              यजमान विश्वास एवं अनुभव · जयपुर, जोबनेर एवं देशभर से
            </p>
            <h2
              id="testimonials-heading"
              className="font-display text-3xl sm:text-4xl text-[#121C3A] leading-tight [text-wrap:balance]"
            >
              यजमानों के प्रामाणिक अनुभव
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="अनुभव श्रेणी चुनें"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-[#DCE3F2] self-start md:self-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4169E1] text-white'
                    : 'text-[#4A5578] hover:text-[#1D44B8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#DCE3F2] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#8C6D11] mb-3">
                  <span>{item.serviceCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>

                <blockquote className="text-sm text-[#121C3A] leading-relaxed">
                  “{item.quote}”
                </blockquote>

                <p className="mt-4 pt-3 border-t border-[#EEF2FB] text-xs text-[#4A5578] leading-relaxed">
                  <strong className="text-[#1D44B8] font-medium">परिणाम:</strong> {item.outcome}
                </p>
              </div>

              <footer className="mt-5 pt-4 border-t border-[#DCE3F2]">
                <p className="font-semibold text-sm text-[#121C3A]">{item.name}</p>
                <p className="text-xs text-[#4A5578] mt-0.5">
                  {item.profession} · {item.location}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
