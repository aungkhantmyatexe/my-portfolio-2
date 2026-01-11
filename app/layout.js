import "./globals.css";
import CustomCursor from "../components/CustomCursor";

// IMPROVED SEO METADATA
export const metadata = {
  title: "Your Name | Creative Technologist",
  description: "Cybersecurity Analyst & Street Photographer. Exploring the intersection of code and fabric.",
  keywords: ["Cybersecurity", "Portfolio", "Street Photography", "Ethical Hacking", "Fashion Design"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name | Creative Technologist",
    description: "Cybersecurity Analyst & Street Photographer.",
    url: 'https://your-portfolio-url.vercel.app', // Update this after deploying
    siteName: 'Your Name Portfolio',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans bg-void-black text-white selection:bg-terminal-green selection:text-black">
        <div className="scanlines" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}