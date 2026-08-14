// About Page
import { Link } from "react-router-dom";
import ABOUT from "../../assates/about.png";
import Mission from "../../assates/mission.png";
import Rimi from "../../assates/rimi.jpeg";
import Soumojit from "../../assates/soumojit.png";
import Suvosree from "../../assates/suvosree.png";
import Pic1 from "../../assets/pic1.jpeg";
import Pic2 from "../../assets/pic2.jpeg";
import Trainer from "../../assets/tranner.png";
import AboutImg from "../../assates/about2.png";

const team = [
  {
    index: 1,
    name: "Indranil B.",
    role: "Business Development Manager",
    img: Pic1,
    bio: "A Business Development Manager identifies opportunities, builds client relationships, drives sales, and develops strategies for business growth.",
  },
  {
    index: 2,
    name: "Rimi B.",
    role: "HR Manager",
    img: Rimi,
    bio: "Leads talent acquisition, employee engagement, and organizational development initiatives, fostering a high-performance culture aligned with business goals.",
  },
  {
    index: 3,
    name: "Soumojit M.",
    role: "IT Officer",
    img: Soumojit,
    bio: "Manages IT infrastructure, system security, and enterprise applications, ensuring seamless digital operations and scalable technology solutions.",
  },
  {
    index: 4,
    name: "Suvosree R.",
    role: "Training Officer",
    img: Suvosree,
    bio: "Designs and delivers industry-focused training programs, empowering learners with practical skills in GIS, IT, and emerging technologies.",
  },
  {
    index: 5,
    name: "Smita S.",
    role: "Operations Manager",
    img: Pic2,
    bio: "An Operations Manager oversees daily operations, manages teams, improves processes, and ensures efficient business performance and productivity.",
  },
  {
    index: 6,
    name: "Pradip G.",
    role: "IT Engineer",
    img: Trainer,
    bio: "An IT Engineer designs, develops, maintains, and troubleshoots computer systems, software, networks, and technology solutions efficiently.",
  },
];

export default function About() {
  return (
    <div>
      {/* HERO */}
      <div
        className="relative text-white min-h-[380px] md:min-h-[480px] py-16 px-4 text-center flex flex-col justify-center items-center overflow-hidden"
        style={{
          backgroundImage: `url(${AboutImg})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Soft light gradient overlay to keep entire image 100% visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40"></div>

        {/* Text directly over image with crisp drop shadows */}
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]">
            About DigitalIndian Skillacademy
          </h1>
          <p className="text-white text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            Empowering careers through industry-focused IT education since 2014.
          </p>
        </div>
      </div>
      {/* 🎥 YOUTUBE VIDEO SECTION */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Our Training Overview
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
      </div>
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* ABOUT + MISSION */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* ABOUT */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About Us</h2>
            <div className="w-full h-64 mb-6">
              <img
                src={ABOUT}
                alt="About Us"
                className="w-full h-full object-cover rounded-lg shadow-sm"
              />
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              Digital Indian Skill Academy is a premier training institute
              focused on building industry-ready professionals in cutting-edge
              technologies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We specialize in Artificial Intelligence (AI), Machine Learning
              (ML), and other high-demand IT and digital skills to help
              students, professionals, and entrepreneurs succeed in today’s
              digital economy.
            </p>
          </div>

          {/* MISSION */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <div className="w-full h-64 mb-6">
              <img
                src={Mission}
                alt="Our Mission"
                className="w-full h-full object-cover rounded-lg shadow-sm"
              />
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              DigitalIndian Skillacademy was founded with a single mission:
              bridge the gap between traditional education and industry demands.
              We provide career-ready skills through practical, hands-on
              training led by working professionals.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our curriculum is continuously updated to reflect the latest
              industry trends, tools, and technologies — ensuring every student
              graduates with skills that are relevant today.
            </p>
          </div>

          {/* HIGHLIGHTS */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Key Highlights
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Industry-focused curriculum Hands-on practical training Live
              projects & case studies Internship & placement assistance
              Experienced industry trainers Recognized certification programs
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4">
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
          </div>
        </div>

        {/* TEAM */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Our Core Team
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {team.map(({ name, role, bio, img, index }) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {img ? (
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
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
