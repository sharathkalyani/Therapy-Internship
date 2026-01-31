import Image from "next/image";

export default function Specialties() {
  return (
    <section id="specialties" className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-light text-center mb-16">
          My Specialties
        </h2>

        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div>
            <Image
              src="/images/therapy-1.jpg"
              alt="Self-esteem therapy"
              width={400}
              height={300}
              className="rounded mb-6"
            />
            <h3 className="text-xl mb-4">Self-Esteem</h3>
            <p className="text-[#555]">
              Support for building confidence, self-worth, and emotional clarity.
            </p>
          </div>

          <div>
            <Image
              src="/images/therapy-2.jpg"
              alt="Relationship counseling"
              width={400}
              height={300}
              className="rounded mb-6"
            />
            <h3 className="text-xl mb-4">Relationships</h3>
            <p className="text-[#555]">
              Improving communication, boundaries, and emotional connection.
            </p>
          </div>

          <div>
            <Image
              src="/images/therapy-3.jpg"
              alt="Burnout and stress therapy"
              width={400}
              height={300}
              className="rounded mb-6"
            />
            <h3 className="text-xl mb-4">Burnout & Stress</h3>
            <p className="text-[#555]">
              Guidance through overwhelm, exhaustion, and chronic stress.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
