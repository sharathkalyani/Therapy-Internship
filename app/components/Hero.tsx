import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <Image
        src="/images/hero.jpg"
        alt="Calm therapy space"
        fill
        className="object-cover opacity-20"
        priority
      />

      <div className="relative z-10 max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-light leading-tight mb-6">
          Live a fulfilling life.
        </h1>
        <p className="text-lg text-[#555] mb-10">
          You're not alone. With empathy and guidance, we’ll work together to
          navigate anxiety, relationships, and emotional burnout.
        </p>
        <Button label="Get in Touch" href="#specialties" />
      </div>
    </section>
  );
}
