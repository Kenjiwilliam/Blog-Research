"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  Download,
  GraduationCap,
  HelpCircle,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { articles, stats, timeline } from "../data/articles";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

function useMouseGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });

  useEffect(() => {
    const move = (event) => setPos({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return pos;
}

export default function Home() {
  const [language, setLanguage] = useState("id");
  const [theme, setTheme] = useState("dark");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeSlug, setActiveSlug] = useState(articles[0].slug);
  const [copied, setCopied] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const mouse = useMouseGlow();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 120]);

  const activeArticle = articles.find((item) => item.slug === activeSlug) ?? articles[0];
  const activeSections = activeArticle.sections[language];
  const materialSections = activeSections.filter((section, index) => index === 0 && !/faq/i.test(section.heading));
  const faqSections = activeSections.filter((section, index) => index > 0 || /faq/i.test(section.heading));
  const categories = ["All", ...new Set(articles.map((item) => item.category))];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const text = [
        article.title.id,
        article.title.en,
        article.abstract.id,
        article.abstract.en,
        article.category,
        article.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      const matchesCategory = category === "All" || article.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [category, query]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("light", theme === "light");
  }, [theme]);

  const copyCitation = async () => {
    await navigator.clipboard.writeText(activeArticle.citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const downloadArticle = () => {
    const content = activeArticle.sections[language]
      .map((section) => `${section.heading}\n\n${section.body.join("\n\n")}`)
      .join("\n\n");
    const file = new Blob([`${activeArticle.title[language]}\n\n${content}`], { type: "text/plain" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeArticle.slug}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleBookmark = (slug) => {
    setBookmarks((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  };

  const selectArticle = (slug, target = "article") => {
    setActiveSlug(slug);
    requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const splitFaq = (text, fallback) => {
    const questionEnd = text.indexOf("?");
    if (questionEnd === -1) {
      return { question: fallback, answer: text };
    }

    return {
      question: text.slice(0, questionEnd + 1),
      answer: text.slice(questionEnd + 1).trim(),
    };
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50 transition-colors duration-500 light:bg-slate-50 light:text-slate-950">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-violet to-aqua"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl md:block"
        style={{ left: mouse.x, top: mouse.y }}
      />

      <div className="aurora pointer-events-none fixed inset-0 opacity-80 blur-3xl" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />

      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/55 backdrop-blur-2xl light:bg-white/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#hero" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet to-aqua shadow-glow">
              <GraduationCap size={21} />
            </span>
            Researchfolio
          </a>
          <div className="hidden items-center gap-7 text-sm text-slate-300 light:text-slate-600 md:flex">
            {["About", "Research", "Article", "Timeline", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white light:hover:text-slate-950">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-white/10 bg-white/5 p-1 text-xs font-bold uppercase light:border-slate-200 light:bg-slate-100">
              {["id", "en"].map((item) => (
                <button
                  key={item}
                  onClick={() => setLanguage(item)}
                  className={`rounded-full px-3 py-2 transition ${
                    language === item ? "bg-white text-slate-950" : "text-slate-300 light:text-slate-600"
                  }`}
                  aria-label={`Read in ${item === "id" ? "Indonesian" : "English"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-violet-300 light:border-slate-200"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden light:border-slate-200" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      <section id="hero" className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-28">
        <motion.div style={{ y: heroY }} className="absolute right-4 top-28 hidden h-72 w-72 rounded-full bg-violet/20 blur-3xl lg:block" />
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div {...fadeUp}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100 backdrop-blur light:border-slate-200 light:bg-white light:text-slate-700">
              <Sparkles size={16} /> Premium academic research portfolio
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-normal text-white light:text-slate-950 md:text-7xl">
              Research blog for finance, product education, and student scholarship portfolios.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 light:text-slate-600">
              A clean bilingual archive that turns complex topics like PTP, 2FA, options selling, Gotrade Social, and Return of Capital into readable academic articles.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 light:text-slate-600">
              Pengantar: website ini menghubungkan edukasi investasi, keamanan akun, fitur sosial, strategi options, dan konsep pajak dalam satu portfolio riset yang mudah dibaca oleh pelajar, investor pemula, maupun reviewer akademik.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#research" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
                Read Research <ArrowRight size={18} />
              </a>
              <a href="#about" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold transition hover:border-cyan-300 light:border-slate-300">
                About Me
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="glass relative rounded-[2rem] p-4">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-violet/30 to-cyan-500/20 p-8 light:from-slate-100 light:via-violet-100 light:to-cyan-100">
              <div className="mx-auto grid h-60 w-60 place-items-center rounded-full border border-white/15 bg-white/10 shadow-glow backdrop-blur-xl">
                <GraduationCap size={82} className="text-cyan-100 light:text-violet" />
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {["Academic", "Bilingual", "Responsive", "SEO Ready"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm font-semibold backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-7xl px-5 py-24">
        <motion.div {...fadeUp} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">About Me</p>
            <h2 className="text-4xl font-black tracking-normal md:text-5xl">Student researcher with a product-minded lens.</h2>
            <p className="mt-5 text-slate-300 light:text-slate-600">
              I write clear, structured research articles about investing, financial products, security, and user education. The goal is to make complex concepts easier to understand without losing academic rigor.
            </p>
          </div>
          <div className="glass rounded-[2rem] p-6">
            {[
              ["Financial Research", 92],
              ["Product Writing", 88],
              ["Security Literacy", 84],
              ["Bilingual Communication", 95],
            ].map(([skill, value]) => (
              <div key={skill} className="mb-6 last:mb-0">
                <div className="mb-2 flex justify-between text-sm font-semibold">
                  <span>{skill}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10 light:bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-violet to-aqua"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="research" className="relative mx-auto max-w-7xl px-5 py-24">
        <motion.div {...fadeUp} className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">Research Projects</p>
            <h2 className="text-4xl font-black tracking-normal md:text-5xl">Featured research library.</h2>
          </div>
          <div className="glass flex flex-col gap-3 rounded-3xl p-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm outline-none light:bg-white"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredArticles.map((article, index) => (
            <motion.article
              key={article.slug}
              {...fadeUp}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="glass group flex min-h-[430px] flex-col overflow-hidden rounded-[2rem]"
            >
              <div className={`h-40 bg-gradient-to-br ${article.accent} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.55),transparent_22%)]" />
                <BookOpen className="absolute bottom-5 right-5 opacity-70" size={52} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-100 light:bg-slate-100 light:text-slate-700">
                    {article.category}
                  </span>
                  <button
                    onClick={() => toggleBookmark(article.slug)}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-cyan-300"
                    aria-label="Bookmark article"
                  >
                    <Bookmark size={17} fill={bookmarks.includes(article.slug) ? "currentColor" : "none"} />
                  </button>
                </div>
                <h3 className="text-2xl font-bold tracking-normal">{article.title[language]}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-300 light:text-slate-600">{article.abstract[language]}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 light:border-slate-200 light:text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => selectArticle(article.slug)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition group-hover:bg-cyan-100"
                >
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 pb-10">
        <motion.div {...fadeUp} className="glass rounded-[2rem] p-5">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Quick Reading</p>
              <h2 className="mt-2 text-2xl font-black tracking-normal">Langsung pilih topik yang mau dibaca.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400 light:text-slate-600">
              Setiap tombol akan membuka artikel terkait, sementara FAQ-nya tetap dipisah di bagian bawah reader.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {articles.map((article) => (
              <button
                key={article.slug}
                onClick={() => selectArticle(article.slug)}
                className={`rounded-3xl border p-4 text-left transition hover:-translate-y-1 hover:border-cyan-300 ${
                  activeSlug === article.slug
                    ? "border-cyan-300 bg-cyan-300/10"
                    : "border-white/10 bg-white/5 light:border-slate-200 light:bg-white"
                }`}
              >
                <span className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-100 light:bg-slate-100 light:text-slate-700">
                  {article.category}
                </span>
                <span className="block text-sm font-bold leading-5">{article.title[language]}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-20">
        <motion.div {...fadeUp} className="glass grid gap-5 rounded-[2rem] p-6 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm text-slate-400">{stat.label}</p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="mt-3 text-4xl font-black"
              >
                {stat.value.toLocaleString()}
                {stat.suffix ?? ""}
              </motion.p>
              <div className="mt-5 h-2 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${55 + index * 10}%` }}
                  viewport={{ once: true }}
                  className="h-full rounded-full bg-gradient-to-r from-violet to-aqua"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="article" className="relative mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="glass top-24 h-fit rounded-[2rem] p-5 lg:sticky">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Contents</p>
            <a href="#material" className="mb-3 flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white light:text-slate-600">
              <BookOpen size={16} /> Materi
            </a>
            <a href="#faq" className="mb-3 flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white light:text-slate-600">
              <HelpCircle size={16} /> FAQ
            </a>
            <div className="my-5 h-px bg-white/10" />
            {activeSections.map((section) => (
              <a key={section.heading} href={`#${section.heading.replaceAll(" ", "-")}`} className="mb-3 block rounded-2xl px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white light:text-slate-600">
                {section.heading}
              </a>
            ))}
          </aside>

          <motion.article {...fadeUp} className="glass overflow-hidden rounded-[2rem]">
            <div className={`bg-gradient-to-br ${activeArticle.accent} p-8 md:p-12`}>
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold">{activeArticle.category}</span>
                <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold">{activeArticle.minutes} min read</span>
              </div>
              <h2 className="max-w-3xl text-4xl font-black tracking-normal text-white md:text-6xl">{activeArticle.title[language]}</h2>
            </div>

            <div className="p-6 md:p-12">
              <blockquote className="mb-8 rounded-3xl border-l-4 border-cyan-300 bg-white/5 p-6 text-xl font-semibold leading-8 text-cyan-100 light:bg-slate-100 light:text-slate-800">
                "Clear research turns complex financial systems into decisions people can understand."
              </blockquote>
              <div className="mb-8 flex flex-wrap gap-3">
                <a href="#material" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950">
                  <BookOpen size={17} /> Baca Materi
                </a>
                <a href="#faq" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold transition hover:border-cyan-300">
                  <HelpCircle size={17} /> Langsung ke FAQ
                </a>
              </div>

              <div id="material" className="article max-w-3xl scroll-mt-28 text-lg leading-8">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">Materi Utama</p>
                {materialSections.map((section) => (
                  <section key={section.heading} id={section.heading.replaceAll(" ", "-")}>
                    <h3>{section.heading}</h3>
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </section>
                ))}
              </div>

              <div id="faq" className="mt-12 max-w-3xl scroll-mt-28">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">FAQ</p>
                <h3 className="mb-5 text-3xl font-black tracking-normal">Pertanyaan yang sering muncul.</h3>
                <div className="grid gap-3">
                  {faqSections.flatMap((section) =>
                    section.body.map((paragraph, index) => {
                      const faq = splitFaq(paragraph, section.heading);
                      return (
                        <details
                          key={`${section.heading}-${paragraph}`}
                          open={index === 0}
                          className="group rounded-3xl border border-white/10 bg-white/5 p-5 light:border-slate-200 light:bg-slate-50"
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                            <span>{faq.question}</span>
                            <ChevronDown className="shrink-0 transition group-open:rotate-180" size={18} />
                          </summary>
                          <p className="mt-4 leading-7 text-slate-300 light:text-slate-600">{faq.answer}</p>
                        </details>
                      );
                    }),
                  )}
                </div>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 light:border-slate-200 light:bg-slate-50">
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-violet-300">Citation</p>
                  <p className="text-sm leading-6 text-slate-300 light:text-slate-600">{activeArticle.citation}</p>
                  <button onClick={copyCitation} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-950">
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? "Copied" : "Copy Citation"}
                  </button>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 light:border-slate-200 light:bg-slate-50">
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">References</p>
                  <p className="text-sm leading-6 text-slate-300 light:text-slate-600">
                    Educational notes, platform feature documentation draft, investor education framework, and public-market taxation overview.
                  </p>
                  <button onClick={downloadArticle} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-bold">
                    <Download size={16} /> Download PDF
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      <section id="timeline" className="relative mx-auto max-w-7xl px-5 py-24">
        <motion.div {...fadeUp}>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Timeline</p>
          <h2 className="text-4xl font-black tracking-normal md:text-5xl">Academic journey.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {timeline.map((item, index) => (
              <div key={item} className="glass rounded-3xl p-6">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet to-aqua font-black">
                  {index + 1}
                </div>
                <p className="text-slate-300 light:text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="contact" className="relative mx-auto max-w-7xl px-5 py-24">
        <motion.div {...fadeUp} className="glass grid gap-8 rounded-[2rem] p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">Contact</p>
            <h2 className="text-4xl font-black tracking-normal">Let's discuss research, writing, or portfolio work.</h2>
            <p className="mt-4 text-slate-300 light:text-slate-600">
              Penulis: Kenji William. Silakan hubungi lewat WhatsApp, Instagram, atau email untuk diskusi riset dan portfolio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:kenjiwilliam88@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-950">
                <Mail size={18} /> Email
              </a>
              <a href="https://wa.me/6282275327126" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-bold">
                <MessageCircle size={18} /> WhatsApp
              </a>
              <a href="https://instagram.com/kenjiwilliam_" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-bold">
                <Instagram size={18} /> Instagram
              </a>
            </div>
          </div>
          <form className="grid gap-4">
            <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none focus:border-cyan-300 light:bg-white" placeholder="Your name" />
            <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none focus:border-cyan-300 light:bg-white" placeholder="Email address" />
            <textarea className="min-h-36 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none focus:border-cyan-300 light:bg-white" placeholder="Message" />
            <button type="button" className="rounded-full bg-gradient-to-r from-violet to-aqua px-6 py-4 font-black text-white">
              Send Message
            </button>
          </form>
        </motion.div>
      </section>

      <footer className="relative border-t border-white/10 px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-400 md:flex-row">
          <p>© 2026 Researchfolio. Built for academic portfolio showcase.</p>
          <div className="flex gap-5">
            <a href="#hero">Home</a>
            <a href="#research">Research</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
