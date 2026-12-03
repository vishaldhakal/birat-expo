import ThematicRegistrationForm from "@/components/thematic/thematic-registration-form";
import { Suspense } from "react";
import { mainClass } from "@/components/thematic/registration-styles";

export default function ThematicRegistrationPage() {
  return (
    <div className="overflow-x-clip bg-gray-50 font-sans text-[15px] leading-normal text-gray-800 [&_*]:min-w-0 [&_fieldset]:border-0 [&_fieldset]:p-0 [&_fieldset:focus]:outline [&_fieldset:focus]:outline-2 [&_fieldset:focus]:outline-indigo-600">
      <section className="bg-[radial-gradient(circle_at_85%_20%,#6366f1_0,transparent_45%),linear-gradient(135deg,#312e81,#1e1b4b)] px-4 pb-14 pt-10 text-center text-white min-[601px]:px-5 min-[601px]:pb-16 min-[601px]:pt-14">
        <p className="text-xs font-semibold text-indigo-200">
          A Flagship Business Networking Platform · Birat Expo 2026
        </p>
        <h1 className="mb-1 mt-2.5 text-balance text-[clamp(28px,5vw,44px)] font-extrabold leading-[1.08] [overflow-wrap:anywhere]">
          Birat Business Summit 2026
        </h1>
        <p className="mt-2 text-lg font-semibold text-indigo-100">
          Opportunity Connect
        </p>
        <p className="mx-auto mt-2.5 max-w-[560px] text-indigo-200">
          Connecting Chambers, Industries, Investors, Buyers, Suppliers and
          Entrepreneurs Across Nepal.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <span className="rounded-full border border-white/[0.18] bg-white/[0.12] px-3.5 py-1.5 text-[13px]">
            📅 22, 23 &amp; 25 December 2026
          </span>
          <span className="rounded-full border border-white/[0.18] bg-white/[0.12] px-3.5 py-1.5 text-[13px]">
            📍 Degree Campus, Biratnagar, Nepal
          </span>
          <span className="rounded-full border border-white/[0.18] bg-white/[0.12] px-3.5 py-1.5 text-[13px]">
            🧱 Opportunity Wall: 4 Bazaars
          </span>
        </div>
      </section>
      <Suspense
        fallback={
          <div className={mainClass}>
            <p
              className="mb-[22px] rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm"
              role="status"
            >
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
