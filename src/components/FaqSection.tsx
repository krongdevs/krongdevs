"use client";

import { motion } from "framer-motion";
import type { FaqItem } from "@/data/site";

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section id="faq" className="relative py-12 sm:py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Quick Answers
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-amber-500/35 dark:border-white/10 dark:bg-[#0A101F]/70 dark:shadow-none dark:hover:border-amber-400/25"
            >
              <dt className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                {faq.question}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.answer}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
