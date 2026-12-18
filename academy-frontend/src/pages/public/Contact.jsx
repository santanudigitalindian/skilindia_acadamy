import EnquiryForm from "../../components/forms/EnquiryForm";
import { Mail, Phone, MapIcon, Globe, MapPin, Clock } from "lucide-react";
import ContactImg from "../../assates/contact.png";

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: "Email",
    value: "corporate@digitalindian.org",
    href: "mailto:corporate@digitalindian.org",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.digitalindian.org",
    href: "https://www.digitalindian.org/",
    external: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "9830640814 | 7908735132",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kolkata | Bhubaneswar | Bengaluru | Mumbai | Guwahati | Badodara | Delhi ",
  },
  {
    icon: MapIcon,
    label: "Corporate Office",
    value: "Digital Indian EN-9, Sector V, Salt Lake Kolkata, West Bengal India - 700091",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 10 AM – 6 PM",
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 pb-4">
      <div
        className="relative text-white py-20 text-center px-4"
        style={{
          backgroundImage: `url(${ContactImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/65" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300 mb-2">
            LET&apos;S CONNECT
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Ideas. Partnerships. Opportunities.
          </h1>
          <p className="text-slate-100 text-sm sm:text-base">
            Have a business proposal, partnership opportunity or enquiry? We
            would be pleased to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Send an Enquiry
          </h2>
          <div className="bg-white rounded-xl border border-gray-100 p-7 shadow-sm">
            <EnquiryForm source="contact" />
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">
              DigitalIndian Group
            </p>
            <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>
          </div>
          {CONTACT_ITEMS.map((i) => {
            const Icon = i.icon;
            return (
              <div
                key={i.label}
                className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
              >
                <Icon size={22} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 font-medium">{i.label}</p>
                  {i.href ? (
                    <a
                      href={i.href}
                      target={i.external ? "_blank" : undefined}
                      rel={i.external ? "noopener noreferrer" : undefined}
                      className="text-gray-800 font-medium hover:text-blue-600 transition-colors break-all"
                    >
                      {i.value}
                    </a>
                  ) : (
                    <p className="text-gray-800 font-medium">{i.value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
       <div>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8 p-2 border-b border-gray-200">
            Our Location
          </h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3509.850985682433!2d88.4298909!3d22.57356!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275afb2b1cef1%3A0x181dda8377acf1d9!2sEn-9%20Roys%20It%20Park%2C%20EN%20Block%2C%20Sector%20V%2C%20Bidhannagar%2C%20Kolkata%2C%20West%20Bengal%20700091!5e1!3m2!1sen!2sin!4v1776840905282!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full rounded-xl shadow-sm"
          ></iframe>
        </div>
    </div>
  );
}
