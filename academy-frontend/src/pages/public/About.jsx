// About Page
import { Link } from "react-router-dom";
import { Award, CheckCircle2 } from "lucide-react";
import smita from "../../assates/smita.jpeg";
import indranil from "../../assates/indranil.jpeg";
import Suvosree from "../../assates/suvosree.png";
import Pic1 from "../../assets/biswajit_b.png";
import Pic2 from "../../assets/piu.jpeg";
import Trainer from "../../assets/tranner.png";
import AboutImg from "../../assates/about2.png";
import cto from "../../assates/cto.png";
import manager from "../../assates/manager.png";
import iteng from "../../assates/ITENG.png";
import Chiefarchitect from "../../assates/Chiefarchitect.png";
import j from "../../assates/BUS.png";
import advisor1 from "../../assates/advisor1.png";
import advisor2 from "../../assates/advisor2.png";
import advisor3 from "../../assates/advisor3.png";
import ceo from "../../assates/ceo2.png";
import sahana from "../../assates/Sahana.jpeg";

const team = [
  {
    index: 1,
    name: "Parth D.",
    role: "CTO",
    img: cto,
    bio: "Drives technology architecture, cloud systems, and scalable enterprise platforms across GIS and IT domains.",
  },
  {
    index: 2,
    name: "Lajuli B.",
    role: "Tiffin Hub Incharge",
    img: manager,
    bio: "Manages daily operations, inventory, and customer service for Tiffin Hub, ensuring timely delivery and quality food experiences.io. ",
  },
  {
    index: 3,
    name: "N. Wilson",
    role: "Head of IT & Engineering",
    img: iteng,
    bio: "Specialist in full-stack development, Web GIS platforms, and high-performance system integration.",
  },
  {
    index: 4,
    name: "jasindra ",
    role: "Head of Global Operations",
    img: j,
    bio: "Leads global operations, strategic partnerships, and cross-regional execution, ensuring efficient delivery and scalable growth across GIS and IT services.",
  },
  {
    index: 5,
    name: "Prosenjit D.",
    role: "BDM",
    img: Chiefarchitect,
    bio: "Leads project management, technical planning, resource allocation, and timely execution across enterprise GIS and IT projects.",
  },
  {
    index: 6,
    name: "Indranil B.",
    role: "BDM",
    img: indranil,
    bio: "Identifies opportunities, Builds Clint Relationships, and Develops Business Growth.",
  },
  {
    index: 7,
    name: "Smita S.",
    role: "HR Manager",
    img: smita,
    bio: "Leads talent acquisition, employee engagement, and organizational development initiatives, fostering a high-performance culture aligned with business goals.",
  },
  {
    index: 8,
    name: "Piu S.",
    role: "Operations Manager",
    img: Pic2,
    bio: "An Operations Manager oversees daily operations, manages teams, improves processes, and ensures efficient business performance and productivity.",
  },
  {
    index: 9,
    name: "Pradip G.",
    role: "IT Engineer",
    img: Trainer,
    bio: "An IT Engineer designs, develops, maintains, and troubleshoots computer systems, software, networks, and technology solutions efficiently.",
  },
  {
    index: 10,
    name: "Sahana S.",
    role: "Hospitality incharge ",
    img: sahana,
    bio:"Oversees guest services, facility management, and coordination across hospitality operations to ensure seamless and high-quality visitor experieio.",
  },
];

export default function About() {
  return (
    <div>
      {/* ABOUT DIGITALINDIAN GROUP (TOP HERO) */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">
              ABOUT DIGITALINDIAN GROUP
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Building Opportunities. Creating Impact.{" "}
              <span className="text-blue-600">Enabling Growth.</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              DigitalIndian Group is a diversified business and development
              organisation focused on creating opportunities through
              entrepreneurship, technology, innovation and professional
              services.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              With interests spanning Hospitality, E-commerce, Skill
              Development, GIS &amp; IT Solutions and emerging business
              ventures, the Group aims to connect ideas, people and
              opportunities to build sustainable business ecosystems.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Founded with a vision of empowering enterprises and individuals,
              DigitalIndian Group combines entrepreneurial initiative with
              professional expertise, strategic partnerships and
              technology-driven solutions.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Guided by experienced industry professionals and led by a
              commitment to integrity, innovation and sustainable growth, we
              aspire to build a future-ready organisation with meaningful
              contributions across industries and communities.
            </p>

            <div className="rounded-xl border-l-4 border-blue-600 bg-blue-50/70 p-4 sm:p-5">
              <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
                <span className="font-bold text-blue-700">Our Vision:</span>{" "}
                To build a diversified, technology-enabled enterprise that
                creates lasting value for customers, partners, professionals and
                society.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-900 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
                alt="DigitalIndian Group Corporate Ecosystem"
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-2">
                  Our Business Ecosystem
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Hospitality",
                    "E-commerce",
                    "Skill Development",
                    "GIS & IT Solutions",
                  ].map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-white/25 bg-white/15 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HERO */}
      {/* <div
        className="relative text-white min-h-[380px] md:min-h-[480px] py-16 px-4 text-center flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${AboutImg})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      > */}
      {/* Soft light gradient overlay to keep entire image 100% visible */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40"></div> */}

      {/* Text directly over image with crisp drop shadows */}
      {/* </div> */}
      {/* 🎥 YOUTUBE VIDEO SECTION */}
      {/* <div>
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Building Businesses for a Changing World
        </h2>

        <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.youtube.com/embed/wMLLPUOw_ro"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      </div> */}
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* ABOUT + MISSION */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* WHO WE ARE */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <div className="w-full h-64 mb-6 overflow-hidden rounded-xl bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                alt="DigitalIndian Group Strategy and Collaboration"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              DigitalIndian Group is an entrepreneurial business ecosystem
              focused on developing and managing businesses across multiple
              sectors.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              With interests spanning hospitality, food commerce, ecommerce,
              skill development and technology solutions, we bring together
              business innovation, digital capabilities and operational
              expertise to create sustainable opportunities.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              We focus on building customer-centric brands, scalable digital
              infrastructure, and strong institutional partnerships across
              India.
            </p>
            <ul className="mt-auto space-y-2 pt-4 border-t border-slate-100 text-sm text-gray-700">
              {[
                "Multi-sector ventures across hospitality, commerce & tech",
                "Entrepreneurship backed by structured operational execution",
                "Presence across Kolkata, Bhubaneswar & pan-India networks",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MISSION */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Approch 
            </h2>
            <div className="w-full h-64 mb-6 overflow-hidden rounded-xl bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop"
                alt="DigitalIndian Group Mission and Growth"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our approach is driven by a simple belief: businesses should
              create value not only for customers and stakeholders, but also for
              the communities and people they serve. We are continuously
              exploring new markets, developing strategic partnerships and
              building business models designed for long-term growth.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Through purposeful execution, practical training, and
              technology-enabled platforms, we aim to unlock lasting economic
              value for entrepreneurs, learners, and partner organisations.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              Our vision is to connect businesses, technology and people to
              create meaningful economic opportunities.
            </p>
            <ul className="mt-auto space-y-2 pt-4 border-t border-slate-100 text-sm text-gray-700">
              {[
                "Empowering local entrepreneurs and emerging regional brands",
                "Bridging practical education with real workplace demand",
                "Driving responsible, technology-enabled business growth",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* HIGHLIGHTS */}
          <div className="md:col-span-2 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Key Highlights
            </h2>
            <h4 className="text-lg font-bold text-blue-700 mb-2">
              Diverse Businesses. One Shared Vision
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Our business portfolio brings together distinct business
              initiatives under a common entrepreneurial vision.
            </p>
          </div>

          {/* STATS */}
          {/* <div className="grid grid-cols-2 gap-4">
            {[
              ["5000+", "Students Trained"],
              ["50+", "Courses"],
              ["95%", "Placement Rate"],
              ["10+", "Years Experience"],
            ].map(([n, l]) => (
              <div key={l} className="bg-blue-50 rounded-xl p-5 text-center">
                <p className="text-2xl font-bold text-blue-700">{n}</p>
                <p className="text-gray-500 text-xs mt-1">{l}</p>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* FOUNDER & GROUP CEO */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl border border-slate-800 grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-slate-950">
            <img
              src={ceo}
              alt="Santanu Das - Founder & Group CEO"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Santanu Das
              </h2>
              <p className="text-sky-400 font-semibold text-base sm:text-lg mt-1">
                Founder &amp; Group CEO
              </p>
            </div>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed border-l-2 border-sky-400 pl-4">
              Founder and driving force behind DigitalIndian Group, Santanu Das
              leads the Group&apos;s strategic vision, business development and
              institutional growth across its diverse business verticals, with a
              focus on innovation, entrepreneurship, technology and sustainable
              business development.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Innovation",
                "Entrepreneurship",
                "Technology",
                "Sustainable Growth",
              ].map((focus) => (
                <span
                  key={focus}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-sky-100"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GROUP ADVISORY COUNCIL */}
      <section className="bg-gradient-to-b from-slate-50 via-blue-50/40 to-white border-y border-slate-100 py-14 mb-16">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">
              <Award className="h-3.5 w-3.5" />
              GROUP ADVISORY COUNCIL
            </span>

            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
              Experience. Wisdom.{" "}
              <span className="text-blue-600">Strategic Direction.</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              At DigitalIndian Group, we believe that sustainable growth is
              built not only on innovation and entrepreneurship but also on
              experience, wisdom and sound institutional guidance.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Our Group Advisory Council brings together distinguished
              professionals from government administration, public sector
              enterprises, corporate leadership, financial services and
              technology.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed border-l-2 border-blue-600 pl-4">
              The Council provides strategic insights, professional mentorship
              and guidance across our diverse business verticals, helping us
              strengthen institutional relationships, explore new opportunities
              and build a sustainable, future-ready organisation.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Government Administration",
                "Public Sector Enterprises",
                "Corporate Leadership",
                "Financial Services",
                "Technology",
              ].map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                id: 1,
                img: advisor1,
                alt: "Avijit Ghosh",
                name: "Avijit Ghosh",
                role: "Former Director – HSCL",
                portfolio: "Advisory Portfolio: Corporate Strategy & Infrastructure Development",
              },
              {
                id: 2,
                img: advisor2,
                alt: "Tapas Chako",
                name: "Tapas Chako",
                role: "Retired CXO – GTFL (NBFC)",
                portfolio: "Advisory Portfolio: Financial Strategy & Corporate Development",
              },
              {
                id: 3,
                img: advisor3,
                alt: "Subhalaxmi Menon",
                name: "Subhalaxmi M",
                role: "Retired IAS Officer – Transport Department",
                portfolio: "Advisory Portfolio: Public Policy & Institutional Development",
              },
            ].map((advisor) => (
              <div
                key={advisor.id}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 bg-white"
              >
                <img
                  src={advisor.img}
                  alt={advisor.alt}
                  className="w-full h-72 object-cover object-top group-hover:scale-105 transition duration-500"
                />
                <div
                  className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent p-3.5 transition duration-300 ${
                    advisor.name ? "group-hover:opacity-0" : ""
                  }`}
                >
                  <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    Advisory Council
                  </span>
                </div>

                {advisor.name && (
                  <div className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4 text-white">
                    <h3 className="font-semibold text-lg mb-1">
                      {advisor.name}
                    </h3>
                    <p className="text-sky-300 text-xs font-semibold mb-2">
                      {advisor.role}
                    </p>
                    <p className="text-white/85 text-xs leading-relaxed">
                      {advisor.portfolio}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TEAM */}
      <div className="max-w-[1400px] mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Our Core Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {team.map(({ name, role, bio, img, index }, idx) => (
            <div
              key={`${index}-${name}-${idx}`}
              className="group relative rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {img ? (
                <img
                  src={img}
                  alt={name}
                  className="w-full h-64 object-cover object-top group-hover:scale-110 transition duration-500"
                />
              ) : (
                <div className="h-64 flex items-center justify-center bg-blue-500 text-white text-4xl font-bold">
                  {name.charAt(0)}
                </div>
              )}

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4 text-white">
                <h3 className="font-semibold text-lg mb-1">{name}</h3>
                <p className="text-blue-300 text-xs font-semibold mb-2">
                  {role}
                </p>
                <p className="text-white/80 text-xs leading-relaxed">{bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 pb-16">
        <div className="bg-blue-600 rounded-2xl p-10 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">
            Ready to Build Your Future?
          </h2>
          <p className="text-blue-100 mb-6">
            Join thousands of students who've transformed their careers.
          </p>
          <Link
            to="/courses"
            className="bg-white text-blue-700 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors inline-block"
          >
            Explore Courses →
          </Link>
        </div>
      </div>
    </div>
  );
}
