import Button from "./Button";

export default function SupportMessage() {
  return (
    <section className="py-24 px-6 bg-[#f1f3f0]">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xl mb-8">
          You may be feeling:
        </p>

        <ul className="space-y-4 text-[#555]">
          <li>Trouble focusing or making decisions</li>
          <li>Difficulty maintaining healthy relationships</li>
          <li>Feeling emotionally drained or unmotivated</li>
          <li>A constant sense of being overwhelmed</li>
        </ul>

        <div className="mt-10">
          <Button label="Work with me" href="#about" />
        </div>
      </div>
    </section>
  );
}
