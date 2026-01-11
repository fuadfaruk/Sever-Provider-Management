import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground relative overflow-x-hidden">

      {/* Navbar - Fixed and Solid for usability */}
      <header className="fixed top-0 z-[100] w-full border-b border-border/20 bg-white shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <div className="brand-monogram" style={{ marginBottom: 0, fontSize: '14px' }}>
              ServicePro // CORE
            </div>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium hidden md:flex">
            <Link href="#" className="sub-data hover:text-[var(--accent-pneumatic)] transition-colors">
              FEATURES
            </Link>
            <Link href="#" className="sub-data hover:text-[var(--accent-pneumatic)] transition-colors">
              PRICING
            </Link>
            <Link href="#" className="sub-data hover:text-[var(--accent-pneumatic)] transition-colors">
              ABOUT
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="sub-data hover:text-[var(--accent-pneumatic)] transition-colors"
            >
              LOGIN
            </Link>
            <Link
              href="/register"
              className="btn-pneumatic"
              style={{
                padding: '10px 24px',
                fontSize: '12px',
                width: 'auto',
                marginTop: 0,
                borderRadius: '12px',
                boxShadow: '4px 4px 8px var(--ceramic-shadow), -4px -4px 8px var(--ceramic-highlight)'
              }}
            >
              INITIALIZE
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-24 sm:py-32">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center space-y-8 pb-16">
          <div className="ceramic-block" style={{ padding: '10px 20px', borderRadius: '50px', display: 'inline-block' }}>
            <span className="sub-data" style={{ color: 'var(--accent-pneumatic)' }}>● SYSTEM UPDATE v1.0.0 ONLINE</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--text-main)]" style={{ fontFamily: 'var(--font-jakarta)' }}>
            Manage Your <br className="hidden sm:inline" />
            <span className="text-[var(--accent-pneumatic)]">Service Infrastructure</span>
          </h1>

          <p className="max-w-[42rem] leading-normal text-[var(--text-mono)] sm:text-xl sm:leading-8">
            Comprehensive platform for client telemetry, provider tracking, and daily log analysis.
            Streamline operations with pneumatic precision.
          </p>

          <div className="flex gap-4 flex-col sm:flex-row">
            <Link
              href="/dashboard"
              className="btn-pneumatic"
              style={{ width: 'auto', padding: '18px 40px' }}
            >
              ACCESS DASHBOARD
            </Link>
            <Link
              href="#"
              className="ceramic-input"
              style={{
                width: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              VIEW PROTOCOLS
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Client Database", desc: "Manage client entities with detailed profile telemetry.", icon: "DATA" },
            { title: "Appointments", desc: "Schedule and track secure meetings via calendar interface.", icon: "TIME" },
            { title: "Analytics", desc: "Generate PDF/CSV reports for operational oversight.", icon: "RPT" },
            { title: "Service Logs", desc: "Daily activity logging for transparent operations.", icon: "LOG" },
            { title: "Secure Access", desc: "Role-based authentication architecture (RBAC).", icon: "SEC" },
            { title: "Provider Tracking", desc: "Real-time monitoring of service provider units.", icon: "GPS" }
          ].map((feature, i) => (
            <div key={i} className="ceramic-block hover:scale-105 transition-transform duration-300">
              <div className="brand-monogram" style={{ marginBottom: '16px' }}>
                {feature.icon} // 0{i + 1}
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">{feature.title}</h3>
              <p className="sub-data" style={{ fontSize: '13px' }}>{feature.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-white/20 mt-12 py-8 text-center bg-white">
        <p className="sub-data">
          BUILT BY ANTIGRAVITY // SOURCE AVAILABLE ON GITHUB
        </p>
      </footer>
    </div>
  );
}

