// About Page
import { Link } from "react-router-dom";
import ABOUT from "../../assates/about.png";
import Mission from "../../assates/mission.png";
import smita from "../../assates/smita.jpeg";
import indranil from "../../assates/indranil.jpeg";
import Suvosree from "../../assates/suvosree.png";
import Pic1 from "../../assets/biswajit_b.png";
import Pic2 from "../../assets/piu.jpeg";
import Trainer from "../../assets/tranner.png";
import AboutImg from "../../assates/about2.png";
import cto from "../../assates/cto.png"
import manager from "../../assates/manager.png"
import iteng from "../../assates/ITENG.png"
import Chiefarchitect from "../../assates/Chiefarchitect.png"
import j from "../../assates/BUS.png"

const team = [
  {
    index: 1,
    name: "P",
    role: "CTO",
    img: cto,
    bio: "Drives technology architecture, cloud systems, and scalable enterprise platforms across GIS and IT domains.",
  },
  {
    index: 2,
    name: "S",
    role: "Head of GIS & Remote Sensing",
    img: manager,
    bio: "Expert in spatial data analysis, satellite imagery, and large-scale geospatial project execution.",
  },
  {
    index: 3,
    name: "S",
    role: "Head of IT & Engineering",
    img: iteng,
    bio: "Specialist in full-stack development, Web GIS platforms, and high-performance system integration.",
  },
  {
    index: 4,
    name: "J.",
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
    index: 5,
    name: "Indranil B.",
    role: "BDM",
    img: indranil,
    bio: "Identifies opportunities, Builds Clint Relationships, and Develops Business Growth.",
  },
  {
    index: 6,
    name: "Smita S.",
    role: "HR Manager",
    img: smita,
    bio: "Leads talent acquisition, employee engagement, and organizational development initiatives, fostering a high-performance culture aligned with business goals.",
  },
  {
    index: 7,
    name: "Piu S.",
    role: "Operations Manager",
    img: Pic2,
    bio: "An Operations Manager oversees daily operations, manages teams, improves processes, and ensures efficient business performance and productivity.",
  },
  {
    index: 8,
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
      <div>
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
              DigitalIndian Group is an entrepreneurial business ecosystem
              focused on developing and managing businesses across multiple
              sectors.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With interests spanning hospitality, food commerce, ecommerce,
              skill development and technology solutions, we bring together
              business innovation, digital capabilities and operational
              expertise to create sustainable opportunities.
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
              Our approach is driven by a simple belief: businesses should
              create value not only for customers and stakeholders, but also for
              the communities and people they serve. We are continuously
              exploring new markets, developing strategic partnerships and
              building business models designed for long-term growth.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our vision is to connect businesses, technology and people to
              create meaningful economic opportunities.
            </p>
          </div>

          {/* HIGHLIGHTS */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Key Highlights
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              <h4 className="text-lg font-bold">Diverse Businesses. One Shared Vision</h4>     
              Our business portfolio brings together distinct business initiatives
              under a common entrepreneurial vision.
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
