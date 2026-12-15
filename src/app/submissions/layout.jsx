import './submissions.css';

export const metadata = { title: 'Equbal Maths | Submissions', robots: { index: false, follow: false, noarchive: true } };

export default function OperatorLayout({ children }) {
  return <div className="operator">{children}</div>;
}
