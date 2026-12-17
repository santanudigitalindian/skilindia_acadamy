import { Link } from "react-router-dom";
import {
  Briefcase,
  Store,
  Globe,
  Cpu,
  Handshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const IMPACT_AIMS = [
  {
    icon: Briefcase,
    title: "Create employment and practical learning opportunities.",
    detail:
      "Equipping learners and job seekers with industry-relevant vocational training, apprenticeships, and workplace-ready capabilities.",
  },
  {
    icon: Store,
    title: "Support local entrepreneurs and independent businesses.",
    detail:
      "Empowering homestay hosts, food providers, artisans, and independent business owners with reliable digital platforms and operational support.",
  },
  {
    icon: Globe,
    title: "Connect regional products with larger markets.",
    detail:
      "Helping regional creators, weavers, and local vendors reach wider customer bases across geographical boundaries.",
  },
  {
    icon: Cpu,
    title: "Encourage technology adoption and digital transformation.",
    detail:
      "Bringing geospatial intelligence, IT solutions, and modern digital tools to institutions, enterprises, and growing businesses.",
  },
  {
    icon: Handshake,
    title: "Develop sustainable partnerships across industries.",
    detail:
      "Collaborating with institutions, industry partners, and community stakeholders to build long-term, mutually beneficial ecosystems.",
  },
];

export default function Impact() {
  return (
    <div className="bg-white">
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300 mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            OUR IMPACT
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Beyond Business.{" "}
            <span className="text-sky-400">Towards Opportunity Creation.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            We see business as an opportunity to create wider economic value.
          </p>
          <a
            href="#impact-initiatives"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-7 py-3 text-sm transition-colors"
          >
            Discover Our Impact
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* ── IMPACT AIMS ── */}
      <section id="impact-initiatives" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Opportunity Creation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Through our business initiatives, we aim to:
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {IMPACT_AIMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all ${
                    idx === IMPACT_AIMS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CLOSING STATEMENT & CTA ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 p-8 sm:p-12 text-center">
          <p className="text-xl sm:text-2xl font-bold text-gray-900 leading-relaxed mb-6">
            &ldquo;We believe that growth becomes meaningful when it creates
            opportunities for others.&rdquo;
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 text-sm transition-colors"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white hover:bg-blue-50 text-blue-700 font-semibold px-7 py-3 text-sm transition-colors"
            >
              Discover Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
