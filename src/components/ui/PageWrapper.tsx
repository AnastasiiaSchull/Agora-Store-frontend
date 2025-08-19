import  '@/styles/page-wrapper.css';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return <main className="pageWrapper">{children}</main>;
}
