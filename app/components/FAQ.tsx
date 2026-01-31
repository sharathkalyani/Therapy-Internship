export default function FAQ() {
  return (
    <section className="py-28 px-6 bg-[#faf9f7]">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-light text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-10 text-[#555] text-lg">
          <div>
            <p className="font-medium mb-2">
              Do you take insurance?
            </p>
            <p>
              I work with select insurance providers and also offer self-pay
              options. Please feel free to reach out to confirm coverage
              details before scheduling.
            </p>
          </div>

          <div>
            <p className="font-medium mb-2">
              What are your session rates?
            </p>
            <p>
              Session rates vary depending on session length and type.
              Pricing and payment options are discussed during an initial
              consultation.
            </p>
          </div>

          <div>
            <p className="font-medium mb-2">
              Are you currently accepting new clients?
            </p>
            <p>
              Availability can change. Please contact me directly to check
              current openings and scheduling options.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
