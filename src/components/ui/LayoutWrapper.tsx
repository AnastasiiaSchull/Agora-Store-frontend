import  '@/styles/layout-wrapper.css';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return <main className="layoutWrapper">{children}</main>;
}
