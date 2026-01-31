import "./globals.css";

export const metadata = {
  title: "Dr. Maya Reynolds | Therapy Practice",
  description: "Compassionate therapy for anxiety, relationships, and burnout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f9fafb] text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
