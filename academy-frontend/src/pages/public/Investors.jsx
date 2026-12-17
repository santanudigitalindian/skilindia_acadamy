import { Link } from "react-router-dom";
import {
  Handshake,
  TrendingUp,
  Building2,
  Cpu,
  Briefcase,
  ArrowRight,
  Landmark,
} from "lucide-react";

const PARTNER_CATEGORIES = [
  {
    icon: Briefcase,
    title: "Businesses & Entrepreneurs",
    desc: "Business collaborations, franchise/vendor onboarding, and shared growth initiatives across commerce and hospitality.",
  },
  {
    icon: Landmark,
    title: "Institutions & Organisations",
    desc: "Institutional engagements, skill development programs, apprenticeships, and industry-aligned training partnerships.",
  },
  {
    icon: Building2,
    title: "Property Owners",
    desc: "Managed hospitality properties, homestays, and curated travel experiences under DigitalIndian Hospitality.",
  },
  {
    icon: Cpu,
    title: "Technology Providers",
    desc: "Technology partnerships, GIS mapping, digital transformation, and scalable platform integrations.",
  },
];

export default function Investors() {
  return (
    <div className="bg-white">
      {/* ── HERO: INVESTOR RELATIONS ── */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300 mb-5">
            <TrendingUp className="h-3.5 w-3.5" />
            INVESTOR RELATIONS
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Be Part of{" "}
            <span className="text-sky-400">Our Growth Story.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto mb-4 leading-relaxed">
            DigitalIndian Group is exploring opportunities to expand its business
            portfolio through strategic collaborations, investment partnerships
            and sustainable business development.
          </p>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            We welcome conversations with investors, strategic partners and
            institutions interested in participating in our growth journey.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-7 py-3 text-sm transition-colors"
            >
              Explore Investment Opportunities
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#partnerships"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 text-white font-semibold px-7 py-3 text-sm transition-colors"
            >
              Partnerships &amp; Collaborations
            </a>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIPS & COLLABORATIONS ── */}
      <section id="partnerships" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              <Handshake className="h-4 w-4" />
              PARTNERSHIPS &amp; COLLABORATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Let&apos;s Build Something Together.
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3">
              We welcome partnerships with businesses, institutions,
              entrepreneurs, property owners, technology providers and
              organisations looking to explore new opportunities.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Whether it is a business collaboration, institutional engagement,
              technology partnership or strategic expansion, we believe in
              building relationships that create mutual value.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {PARTNER_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 p-8 sm:p-10 text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Interested in partnering or investing with DigitalIndian Group?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-6">
              Connect with our corporate team in Kolkata &amp; Bhubaneswar to
              discuss business collaborations, strategic expansion, or
              investment opportunities.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 text-sm transition-colors"
            >
              Become a Partner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
