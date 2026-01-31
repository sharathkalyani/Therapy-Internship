import Image from "next/image";

export default function AboutTherapist() {
  return (
    <section id="about" className="py-28 px-6 bg-white">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <Image
          src="/images/therapist.jpg"
          alt="Dr. Maya Reynolds"
          width={400}
          height={500}
          className="rounded"
        />

        <div>
          <h2 className="text-3xl font-light mb-6">
            Hi, I’m Dr. Maya Reynolds
          </h2>
          <p className="text-lg text-[#555] leading-relaxed">
            I’m a licensed clinical psychologist who works with adults navigating
            anxiety, relationship challenges, and emotional burnout. My approach
            is warm, collaborative, and grounded in evidence-based therapy,
            creating a space where clients feel supported and understood.
          </p>
        </div>
      </div>
    </section>
  );
}
