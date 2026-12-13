
import {
  ArrowRight,
  CloudRain,
  ShieldCheck,
  Calculator,
  FileText,
} from "lucide-react";
import { useEffect } from "react";
import HomeNavbar from "../components/layout/Navbar";
import HomeFooter from "../components/layout/Footer";
import landImage from "../assets/tree-image.jpg";

const features = [
  {
    number: "01",
    icon: CloudRain,
    title: "Climate Risk Assessment",
    description:
      "Understand flood exposure and identify vulnerabilities across business assets and operations.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Adaptation Solutions",
    description:
      "Explore and compare practical adaptation options based on business needs and estimated costs.",
  },
  {
    number: "03",
    icon: Calculator,
    title: "Financial Simulation",
    description:
      "Evaluate investment costs, expected benefits, ROI, payback period and repayment capacity.",
  },
  {
    number: "04",
    icon: FileText,
    title: "Financing Assessment",
    description:
      "Generate structured financial insights to support climate adaptation financing reviews.",
  },
];

const steps = [
  {
    number: "01",
    title: "Business Profiling",
    description: "Provide business, asset and financial information.",
  },
  {
    number: "02",
    title: "Risk Assessment",
    description: "Identify climate exposure and potential business impacts.",
  },
  {
    number: "03",
    title: "Solution Comparison",
    description: "Explore and compare suitable adaptation options.",
  },
  {
    number: "04",
    title: "Financial Simulation",
    description: "Evaluate investment costs and financial outcomes.",
  },
  {
    number: "05",
    title: "Financing Review",
    description: "Generate an assessment report for review.",
  },
];

function FeatureVisual({ number }: { number: string }) {
  if (number === "01") {
    return (
      <div aria-hidden="true" className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface-secondary p-4">
        <div className="grid grid-cols-6 gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((cell) => (
            <span key={cell} className={`h-4 w-4 rounded-sm ${[2, 3, 8, 9, 14].includes(cell) ? "bg-brand" : [1, 7, 13].includes(cell) ? "bg-brand-light" : "bg-white"}`} />
          ))}
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-border bg-white px-2 py-1 text-[10px] font-medium text-text-secondary">Exposure map</span>
      </div>
    );
  }

  if (number === "02") {
    return (
      <div aria-hidden="true" className="flex h-28 flex-col justify-center gap-2 rounded-lg border border-border bg-surface-secondary p-3">
        {["Flood barrier", "Rainwater storage", "Raised equipment"].map((solution, index) => (
          <div key={solution} className="flex items-center gap-2 rounded-md border border-border bg-white px-2.5 py-1.5">
            <span className={`h-2 w-2 rounded-full ${index === 0 ? "bg-brand" : "bg-border"}`} />
            <span className="flex-1 text-[10px] font-medium text-text-secondary">{solution}</span>
            <span className="text-[9px] text-text-muted">0{index + 1}</span>
          </div>
        ))}
      </div>
    );
  }

  if (number === "03") {
    return (
      <div aria-hidden="true" className="flex h-28 items-end gap-2 rounded-lg border border-border bg-surface-secondary px-5 pb-4 pt-3">
        {[38, 58, 47, 76, 63, 92, 72, 100].map((height, index) => (
          <span key={index} className={`flex-1 rounded-t-sm ${index === 5 ? "bg-brand" : "bg-white"}`} style={{ height: `${height}%` }} />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex h-28 items-center justify-center rounded-lg border border-border bg-surface-secondary p-3">
      <div className="w-full max-w-[190px] rounded-md border border-border bg-white p-3">
        <div className="mb-3 h-1.5 w-16 rounded bg-brand" />
        {["Risk summary", "Adaptation plan", "Finance review"].map((item, index) => (
          <div key={item} className="flex items-center gap-2 border-t border-border py-1.5">
            <span className={`flex h-3 w-3 items-center justify-center rounded-sm border ${index < 2 ? "border-brand bg-brand text-white" : "border-border"}`}>{index < 2 && <span className="text-[8px]">✓</span>}</span>
            <span className="text-[9px] text-text-secondary">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-home-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => {
        item.dataset.visible = "true";
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => {
        item.dataset.visible = "true";
      });
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.visible = "true";
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home-background relative isolate min-h-screen bg-background text-text-primary">
      <HomeNavbar />

      {/* Hero */}
      <section id="home" className="scroll-mt-24 border-b border-border">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-20 lg:px-8 lg:py-24">
          <div data-home-reveal className="home-reveal max-w-xl py-4">
            <p className="text-sm font-semibold tracking-[0.16em] text-brand">CLIMATE RESILIENCE FOR BUSINESS</p>
            <h1 className="mt-6 text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-[60px]">
              Make climate risk part of your <span className="text-brand">next business decision.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-text-secondary">
              Assess flood risks, compare adaptation options and understand the financial impact before seeking financing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="/dashboard" className="inline-flex items-center gap-3 rounded-lg bg-text-primary px-6 py-3.5 text-sm font-medium text-white transition hover:bg-text-secondary">
                Get Started <ArrowRight size={17} />
              </a>
              <a href="#features" className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3.5 text-sm font-medium text-text-primary transition hover:border-brand hover:text-brand">
                Explore ClimaFi
              </a>
            </div>
            <p className="mt-7 text-xs leading-6 text-text-muted">For businesses and financial institutions planning for a changing climate.</p>
          </div>
          <div data-home-reveal className="home-reveal home-reveal-delay-2 relative">
            <img
              src="https://images.unsplash.com/photo-1754060760429-df81eaf6d9e2?auto=format&fit=crop&w=1600&q=85"
              alt="Green terraced fields following the contours of a Vietnamese mountainside"
              className="h-[360px] w-full rounded-card object-cover sm:h-[460px] lg:h-[540px]"
            />
            <div className="absolute bottom-5 left-5 max-w-[300px] rounded-card border border-border bg-white p-5 sm:bottom-8 sm:left-8">
              <p className="text-xs font-semibold tracking-wider text-brand">BUILDING RESILIENCE</p>
              <p className="mt-2 text-lg leading-snug font-semibold">Plan for risk. Invest in adaptation.</p>
              <p className="mt-2 text-sm leading-6 text-text-secondary">Clear insights to help protect the businesses and communities that depend on the land.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About and impact */}
      <section id="about" className="scroll-mt-24">
        <div data-home-reveal className="home-reveal border-b border-border">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-6 text-xs font-semibold tracking-wide text-text-muted sm:justify-between lg:px-8">
            <span>CLIMATE RISK</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand sm:block" />
            <span>ADAPTATION PLANNING</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand sm:block" />
            <span>FINANCIAL INSIGHTS</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand sm:block" />
            <span>BUSINESS RESILIENCE</span>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 md:grid-cols-[1fr_0.9fr] md:gap-16 md:py-20 lg:px-8 lg:py-24">
          <div data-home-reveal className="home-reveal">
            <p className="text-sm font-semibold tracking-[0.16em] text-brand">ABOUT CLIMAFI</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Climate insight for stronger business decisions.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-text-secondary">
              ClimaFi connects business-level climate risk assessments with adaptation planning and financial analysis. It helps SMEs understand their investment needs while giving financial institutions structured information to support financing reviews.
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
              <div>
                <p className="text-2xl font-semibold text-brand">01</p>
                <p className="mt-2 text-xs leading-5 text-text-secondary">Understand climate exposure</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-brand">02</p>
                <p className="mt-2 text-xs leading-5 text-text-secondary">Compare adaptation choices</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-brand">03</p>
                <p className="mt-2 text-xs leading-5 text-text-secondary">Review financial impact</p>
              </div>
            </div>
          </div>
          <div data-home-reveal className="home-reveal home-reveal-delay-2 relative">
            <img src={landImage} alt="Green landscape representing climate resilience and adaptation" className="h-[300px] w-full rounded-card object-cover sm:h-[380px]" />
            <div className="absolute -bottom-5 right-5 max-w-[260px] border border-border bg-white p-5 sm:right-8">
              <p className="text-xs font-semibold tracking-wider text-brand">CLIMAFI APPROACH</p>
              <p className="mt-2 text-base leading-snug font-semibold">From climate exposure to financing insight.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 border-t border-border bg-surface-secondary"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
          <div data-home-reveal className="home-reveal max-w-[600px]">
            <p className="text-sm font-semibold tracking-wide text-brand">
              CORE CAPABILITIES
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              What ClimaFi Does
            </h2>
            <p className="mt-4 leading-7 text-text-secondary">
              A connected workflow that links climate risk assessment with
              financial analysis.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.number}
                  data-home-reveal
                  className="home-reveal home-card-reveal group rounded-xl border border-border bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-brand sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon size={21} />
                    </div>
                    <span className="text-sm font-medium text-text-muted">
                      {feature.number}
                    </span>
                  </div>

                  <div className="mt-5">
                    <FeatureVisual number={feature.number} />
                  </div>

                  <h3 className="mt-5 text-base font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-[#EEEEEE]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
          <div data-home-reveal className="home-reveal max-w-[600px]">
            <p className="text-sm font-semibold tracking-wide text-[#FD8602]">
              WORKFLOW
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 leading-7 text-[#666666]">
              From business information to a structured financing assessment.
            </p>
          </div>

          <div data-home-reveal className="home-reveal mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF1E2] text-sm font-semibold text-[#C76800]">
                  {step.number}
                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute top-5 left-12 hidden h-px w-[calc(100%-24px)] bg-[#E5E5E5] lg:block" />
                )}

                <h3 className="mt-5 text-base font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#777777]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#EEEEEE]">
        <div data-home-reveal className="home-reveal mx-auto max-w-[1200px] px-5 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#111111] p-8 sm:p-12 md:flex-row md:items-center">
            <div className="max-w-[620px]">
              <h2 className="text-3xl font-semibold tracking-tight text-white">
                Make informed decisions for climate adaptation.
              </h2>
              <p className="mt-4 leading-7 text-[#BBBBBB]">
                Assess risks, compare solutions and understand the financial
                impact before making financing decisions.
              </p>
            </div>

            <a
              href="/dashboard"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-lg bg-[#FD8602] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#E87500]"
            >
              Explore ClimaFi
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
