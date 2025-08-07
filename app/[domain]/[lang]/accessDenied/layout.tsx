interface _404LayoutProps {
  children: React.ReactNode;
}

export default function _accessDeniedLayout({ children }: _404LayoutProps) {
  return <div className="min-h-screen">{children}</div>;
}
