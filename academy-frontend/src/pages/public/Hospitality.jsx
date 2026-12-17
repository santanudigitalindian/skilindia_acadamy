import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Building2 } from "lucide-react";

/**
 * Placeholder page for DigitalIndian Hospitality that shows a "Coming Soon"
 * message and redirects back to the home page after 1 second.
 */
export default function Hospitality() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/", { replace: true });
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-gradient-to-b from-slate-50 to-white px-4">
      <div className="max-w-md w-full text-center rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Building2 size={28} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          DigitalIndian Hospitality
        </h1>
        <p className="text-lg font-semibold text-blue-600 mb-2">Coming Soon</p>
        <p className="text-sm text-gray-500">
          Stay. Travel. Experience. Redirecting to home page...
        </p>
      </div>
    </section>
  );
}
