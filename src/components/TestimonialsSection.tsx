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
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFACD]/70 border-y-2 border-[#F0E68C]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Interactive Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-base font-semibold text-[#8A650B] mb-2">
              यजमान विश्वास एवं अनुभव · कालवाड़, जोबनेर, जयपुर एवं देशभर से
            </p>
            <h2
              id="testimonials-heading"
              className="font-display text-3xl sm:text-4xl text-[#0B1F44] leading-tight [text-wrap:balance]"
            >
              यजमानों के प्रामाणिक अनुभव
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="अनुभव श्रेणी चुनें"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-lg border border-[#DAA520] w-full sm:w-auto self-start md:self-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-1 sm:flex-none px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F52BA] text-white'
                    : 'text-[#0B1F44] hover:text-[#0F52BA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#DAA520]/65 hover:border-[#0F52BA] rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#8A650B] mb-3">
                  <span>{item.serviceCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>

                <blockquote className="text-base text-[#0B1F44] leading-relaxed">
                  “{item.quote}”
                </blockquote>

                <p className="mt-4 pt-3.5 border-t border-[#F0E68C] text-sm text-[#3A4E73] leading-relaxed">
                  <strong className="text-[#0F52BA] font-semibold">परिणाम:</strong> {item.outcome}
                </p>
              </div>

              <footer className="mt-5 pt-4 border-t border-[#F0E68C]">
                <p className="font-semibold text-base text-[#0B1F44]">{item.name}</p>
                <p className="text-sm text-[#3A4E73] mt-0.5">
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
