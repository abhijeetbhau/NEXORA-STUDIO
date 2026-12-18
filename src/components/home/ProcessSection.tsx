import SectionHeader from "@/components/ui/SectionHeader";

interface Step {
  number: string;
  name: string;
  title: string;
  description: string;
  deliverable: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    name: "DISCOVER",
    title: "Understand the project and objective.",
    description: "We begin with a deep dive into your vision, audience, timeline, and aesthetic standards. No assumptions made.",
    deliverable: "Creative brief, scope alignment, and milestone calendar.",
  },
  {
    number: "02",
    name: "STRATEGIZE",
    title: "Plan the creative and execution approach.",
    description: "We build the architecture—storyboards for films, wireframes for digital apps, shot-lists for shoots, run-of-shows for events.",
    deliverable: "Visual direction, technical spec, and production schedule.",
  },
  {
    number: "03",
    name: "CREATE",
    title: "Design, develop, shoot and edit.",
    description: "The intensive production phase. We shoot on cinema cameras, hand-code modular interfaces, and edit frame-by-frame.",
    deliverable: "First cut review, staging environment demo, and live iterations.",
  },
  {
    number: "04",
    name: "DELIVER",
    title: "Finalize and deliver the project.",
    description: "Color mastering, audio stems, Lighthouse speed optimization, cross-device QA, and live production deployment.",
    deliverable: "Master 4K files, production deployment, and raw file archives.",
  },
  {
    number: "05",
    name: "GROW",
    title: "Continue supporting the client's needs.",
    description: "Our work does not end at delivery. We stay involved for post-launch adjustments, content cutdowns, and future iterations.",
    deliverable: "Retainers, technical support, and ongoing creative collaboration.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#070709] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeader
          label="Methodology"
          number="06"
          title="THE PROCESS"
          subtitle="How we move from abstract ideas into real, tangible experiences."
        />

        {/* Timeline Layout */}
        <div className="relative mt-16">
          {/* Vertical progress line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-[2.25rem] w-px bg-white/10" />

          <div className="space-y-8 sm:space-y-12">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="group relative flex flex-col md:flex-row md:items-start gap-6 sm:gap-10 p-6 sm:p-8 rounded-2xl bg-[#09090e] border border-white/8 hover:border-white/20 transition-all duration-300"
              >
                {/* Step Marker */}
                <div className="flex items-center gap-4 md:block">
                  <div className="w-12 h-12 rounded-full bg-[#12121a] border border-white/15 flex items-center justify-center text-sm font-mono font-black text-white group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300 z-10 shrink-0">
                    {step.number}
                  </div>
                  <span className="md:hidden text-lg font-black tracking-tight text-white uppercase">
                    {step.name}
                  </span>
                </div>

                {/* Step Content */}
                <div className="flex-grow space-y-2">
                  <div className="hidden md:flex items-center gap-3">
                    <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                      {"PHASE "}{step.number}{" //"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
                      {step.name}
                    </h3>
                  </div>

                  <p className="text-base sm:text-lg font-semibold text-zinc-200">
                    {step.title}
                  </p>

                  <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                    {step.description}
                  </p>

                  <div className="pt-3 flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <span className="text-zinc-400 font-semibold">Key Output:</span>
                    <span>{step.deliverable}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
