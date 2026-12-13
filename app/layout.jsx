import './globals.css';
import './review-iteration.css';
import { preload } from 'react-dom';
import { business, canonical, indexable } from '@/lib/seo/site.js';
import { MotionReady } from '@/components/layout/motion-ready.jsx';

export const metadata = {
  metadataBase: new URL(canonical('/')),
  title: { default: `Maths Tuition in Kharadi, Pune | ${business.businessName}`, template: `%s | ${business.businessName}` },
  description: 'Mathematics coaching for Classes 7–12 at Equbal Classes in Kharadi, Pune. Explore programmes, Class 10 results and admissions.',
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false, noarchive: true },
};

export default function RootLayout({ children }) {
  preload('/fonts/satoshi-regular.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return <html lang="en-IN" className="font-sans"><body className="concept concept-a concept-a-plus"><MotionReady />{children}</body></html>;
}
