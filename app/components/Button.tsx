type ButtonProps = {
  label: string;
  href?: string;
};

export default function Button({ label, href = "#" }: ButtonProps) {
  return (
    <a
      href={href}
      className="inline-block rounded-full bg-teal-600 px-8 py-4 text-white font-medium hover:bg-teal-700 transition"
    >
      {label}
    </a>
  );
}
