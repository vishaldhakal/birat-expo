import ThematicRegistrationForm from "@/components/thematic/thematic-registration-form";
import { Suspense } from "react";
import "@/components/thematic/registration.css";

export default function ThematicRegistrationPage() {
  return (
    <div className="summit-registration">
      <section className="hero">
        <p className="eyebrow">
          A Flagship Business Networking Platform · Birat Expo 2026
        </p>
        <h1>Birat Business Summit 2026</h1>
        <p className="tagline">Opportunity Connect</p>
        <p className="intro">
          Connecting Chambers, Industries, Investors, Buyers, Suppliers and
          Entrepreneurs Across Nepal.
        </p>
        <div className="pills">
          <span className="pill">📅 22, 23 &amp; 25 December 2026</span>
          <span className="pill">📍 Degree Campus, Biratnagar, Nepal</span>
          <span className="pill">🧱 Opportunity Wall: 4 Bazaars</span>
        </div>
      </section>
      <Suspense
        fallback={
          <div className="registration-main">
            <p className="card loading" role="status">
              Loading registration…
            </p>
          </div>
        }
      >
        <ThematicRegistrationForm />
      </Suspense>
    </div>
  );
}
