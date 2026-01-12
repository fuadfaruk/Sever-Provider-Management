import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground relative overflow-x-hidden">

      {/* Navbar - Fixed and Solid for usability */}
      <header className="fixed top-0 z-[100] w-full border-b border-border/20 bg-white shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <div className="brand-monogram" style={{ marginBottom: 0, fontSize: '14px' }}>
              Service Management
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
              className="btn-pneumatic ceramic-active flex items-center justify-center transition-all"
              style={{
                padding: '10px 24px',
                fontSize: '12px',
                width: 'auto',
                marginTop: 0,
                borderRadius: '12px',
                boxShadow: '4px 4px 8px var(--ceramic-shadow), -4px -4px 8px var(--ceramic-highlight)'
              }}
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-24 sm:py-32">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center space-y-8 pb-16">
          <div className="ceramic-block" style={{ padding: '10px 20px', borderRadius: '50px', display: 'inline-block' }}>
            <span className="sub-data" style={{ color: 'var(--accent-pneumatic)' }}>● VERSION 1.0.0</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--text-main)]" style={{ fontFamily: 'var(--font-jakarta)' }}>
            Manage Your <br className="hidden sm:inline" />
            <span className="text-[var(--accent-pneumatic)]">Service Operations</span>
          </h1>

          <p className="max-w-[42rem] leading-normal text-[var(--text-mono)] sm:text-xl sm:leading-8">
            Comprehensive platform for client management, provider tracking, and daily activity logs.
            Streamline your workflow with professional precision.
          </p>

          <div className="flex gap-4 flex-col sm:flex-row">
            <Link
              href="/dashboard"
              className="btn-pneumatic ceramic-active flex items-center justify-center transition-all"
              style={{ width: 'auto', padding: '18px 40px' }}
            >
              DASHBOARD DEMO
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Client Database", desc: "Manage client profiles with comprehensive data tracking.", icon: "CLIENTS" },
            { title: "Appointments", desc: "Schedule and track appointments with an intuitive calendar.", icon: "SCHEDULE" },
            { title: "Reporting", desc: "Generate PDF and CSV reports for business insights.", icon: "REPORTS" },
            { title: "Activity Logs", desc: "Track daily operations with transparent activity logging.", icon: "LOGS" },
            { title: "Secure Access", desc: "Role-based access control for enhanced security.", icon: "SECURITY" },
            { title: "Provider Management", desc: "Manage and monitor service providers efficiently.", icon: "PROVIDERS" }
          ].map((feature, i) => (
            <div key={i} className="ceramic-block hover:scale-105 transition-transform duration-300">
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

