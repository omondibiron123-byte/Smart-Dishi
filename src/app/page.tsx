import Link from "next/link";
import {
  Heart,
  Users,
  Gift,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Shield,
  ArrowRight,
  CheckCircle,
  School,
  Briefcase,
  Target,
  Eye,
  TrendingUp,
  UtensilsCrossed,
  Building,
  Star,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ─── Navigation ─────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-brand-800">Smart</span>
                <span className="text-xl font-bold text-warm-600"> Dishi</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">
                About
              </a>
              <a href="#impact" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">
                Impact
              </a>
              <a href="#initiatives" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">
                Initiatives
              </a>
              <a href="#how-it-works" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">
                How It Works
              </a>
              <a href="#donate" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">
                Donate
              </a>
              <Link
                href="/admin"
                className="bg-brand-600 text-white px-5 py-2.5 rounded-xl hover:bg-brand-700 transition-colors font-semibold"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ───────────────────────────────── */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-warm-50 to-earth-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-brand-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-warm-200/30 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Heart className="w-4 h-4" />
                Non-Profit Organization · Kenya
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Feeding Communities,{" "}
                <span className="text-brand-600">Restoring Dignity</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                Smart Dishi bridges the food gap between the privileged and the
                underserved through technology, serialized pickup cards, and
                community empowerment — because everyone deserves to eat with
                dignity.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#donate"
                  className="inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-2xl hover:bg-brand-700 transition-all hover:scale-105 font-semibold text-lg shadow-lg shadow-brand-600/25"
                >
                  <Gift className="w-5 h-5" />
                  Donate Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-2xl hover:bg-gray-50 transition-all border border-gray-200 font-semibold text-lg"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl p-6 text-white mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium opacity-80">SMART DISHI</span>
                    <span className="text-xs bg-white/20 px-3 py-1 rounded-full">FOOD CARD</span>
                  </div>
                  <div className="text-lg font-bold mb-1">Korogocho Community</div>
                  <div className="text-sm opacity-80">Family Support Program</div>
                  <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs opacity-70">Family ID</div>
                      <div className="font-mono font-bold text-lg">SD-2024-001</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-brand-500" />
                    <span>Transparent food distribution</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-brand-500" />
                    <span>Serialized pickup cards</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-brand-500" />
                    <span>Dignified collection process</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-6 text-brand-500" />
                    <span>Community empowerment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ──────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Families Registered", value: "500+", icon: Users, color: "brand" },
              { label: "Food Distributed (kg)", value: "12,000+", icon: Gift, color: "warm" },
              { label: "Community Partners", value: "25+", icon: Building, color: "earth" },
              { label: "Volunteers", value: "150+", icon: Heart, color: "brand" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform bg-${stat.color}-100`}
                >
                  <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About Section ──────────────────────────────── */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Shield className="w-4 h-4" />
              Our Story
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Born From Korogocho, Built For Change
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Smart Dishi was founded by someone who lived through the daily
              struggle of food insecurity in Korogocho — one of Nairobi's largest
              informal settlements.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: "The Problem",
                description:
                  "In Korogocho, many youth turn to crime not because they want to, but because they need food for their families. Early pregnancies rise as young girls seek food from those who can provide. Children drop out of school to survive. There is no development, no opportunity — just daily survival.",
                color: "red",
              },
              {
                icon: Eye,
                title: "Our Vision",
                description:
                  "We believe food is a basic human right. Through technology and community-driven distribution, we connect food donors directly with families in need. Our serialized pickup card system ensures transparency, accountability, and most importantly — dignity.",
                color: "brand",
              },
              {
                icon: Target,
                title: "The Solution",
                description:
                  "Smart Dishi registers families, issues serialized pickup cards, and coordinates with food industries and donors. When food arrives, families scan their cards and receive their allocation — tracked, transparent, and dignified. Beyond food, we're building schools and vocational centers.",
                color: "warm",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${card.color}-100`}
                >
                  <card.icon className={`w-7 h-7 text-${card.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ───────────────────────────────── */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-warm-100 text-warm-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <TrendingUp className="w-4 h-4" />
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              How Smart Dishi Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A transparent, technology-driven system that ensures food reaches
              those who need it most — with full accountability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Users,
                title: "Family Registration",
                description:
                  "We register families with full details — names, ID numbers, phone, location, and number of dependents.",
              },
              {
                step: "02",
                icon: Shield,
                title: "Serialized Card Issued",
                description:
                  "Each family receives a unique serialized pickup card with a QR code linked to their profile and allocation.",
              },
              {
                step: "03",
                icon: Gift,
                title: "Food Collection",
                description:
                  "When food donations arrive, families present their cards for scanning and receive their allocated food items.",
              },
              {
                step: "04",
                icon: TrendingUp,
                title: "Track & Report",
                description:
                  "Every distribution is logged digitally for full transparency, reporting to donors, and impact measurement.",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 h-full">
                  <div className="text-5xl font-black text-brand-100 mb-4">
                    {step.step}
                  </div>
                  <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Initiatives ────────────────────────────────── */}
      <section id="initiatives" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-earth-100 text-earth-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Star className="w-4 h-4" />
              Beyond Food
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Community Empowerment Initiatives
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Smart Dishi goes beyond food — we invest in education, skills
              training, and community development to break the cycle of poverty.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: School,
                title: "School Construction",
                description:
                  "Building schools in underserved communities so children can access education without walking long distances or dropping out.",
                color: "blue",
                stats: "2 Schools Planned",
              },
              {
                icon: GraduationCap,
                title: "Vocational Centers",
                description:
                  "Establishing vocational training centers for youth to learn marketable skills — carpentry, tailoring, IT, and more.",
                color: "purple",
                stats: "3 Programs Planned",
              },
              {
                icon: Briefcase,
                title: "Youth Employment",
                description:
                  "Creating employment opportunities through community construction projects where youth build their own neighborhoods.",
                color: "amber",
                stats: "100+ Youth Target",
              },
            ].map((initiative, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  style={{
                    backgroundColor:
                      initiative.color === "blue"
                        ? "#dbeafe"
                        : initiative.color === "purple"
                          ? "#ede9fe"
                          : "#fef3c7",
                  }}
                >
                  <initiative.icon
                    className="w-7 h-7"
                    style={{
                      color:
                        initiative.color === "blue"
                          ? "#2563eb"
                          : initiative.color === "purple"
                            ? "#7c3aed"
                            : "#d97706",
                    }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {initiative.description}
                </p>
                <div
                  className="text-sm font-semibold"
                  style={{
                    color:
                      initiative.color === "blue"
                        ? "#2563eb"
                        : initiative.color === "purple"
                          ? "#7c3aed"
                          : "#d97706",
                  }}
                >
                  {initiative.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Impact Section ─────────────────────────────── */}
      <section id="impact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-white">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                  Our Impact So Far
                </h2>
                <p className="text-brand-100 text-lg leading-relaxed mb-8">
                  Every card scanned is a family fed. Every meal distributed is a
                  step toward dignity. Here's the difference your support has
                  made in Korogocho and surrounding communities.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold mb-1">
                      500+
                    </div>
                    <div className="text-brand-200 text-sm">
                      Families Registered
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold mb-1">
                      12K+
                    </div>
                    <div className="text-brand-200 text-sm">Kg Food Distributed</div>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold mb-1">
                      25+
                    </div>
                    <div className="text-brand-200 text-sm">
                      Donor Partnerships
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold mb-1">
                      98%
                    </div>
                    <div className="text-brand-200 text-sm">
                      Distribution Accuracy
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">What We're Working Toward</h3>
                <div className="space-y-4">
                  {[
                    { label: "Expand to 5,000 families", progress: 10 },
                    { label: "Build first vocational center", progress: 25 },
                    { label: "Launch mobile food trucks", progress: 15 },
                    { label: "Partner with 100+ industries", progress: 25 },
                  ].map((goal, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-brand-100">{goal.label}</span>
                        <span className="font-semibold">{goal.progress}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2.5">
                        <div
                          className="bg-white rounded-full h-2.5 transition-all"
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Donate / CTA Section ───────────────────────── */}
      <section id="donate" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-warm-100 text-warm-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Heart className="w-4 h-4" />
              Make a Difference
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              How You Can Help
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Whether you're a food industry, a corporate sponsor, or an
              individual — your contribution can change lives.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Food Industry Partners",
                description:
                  "Partner with us to donate surplus or near-expiry food. Help us reduce waste while feeding families. We handle pickup and distribution logistics.",
                benefits: [
                  "Tax deduction benefits",
                  "CSR reporting & recognition",
                  "Reduced food waste costs",
                  "Community goodwill",
                ],
                color: "brand",
              },
              {
                icon: Gift,
                title: "Corporate Sponsors",
                description:
                  "Sponsor a distribution point, fund a school project, or provide operational support. Your brand becomes synonymous with impact.",
                benefits: [
                  "Brand visibility & PR",
                  "Employee volunteering",
                  "Quarterly impact reports",
                  "Tax benefits",
                ],
                color: "warm",
              },
              {
                icon: Heart,
                title: "Individual Donors",
                description:
                  "Every shilling counts. Support our food programs, school construction, or vocational training through M-Pesa or direct bank transfer.",
                benefits: [
                  "M-Pesa donations",
                  "Impact updates",
                  "Community recognition",
                  "Volunteer opportunities",
                ],
                color: "earth",
              },
            ].map((donor, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${donor.color}-100`}
                >
                  <donor.icon className={`w-7 h-7 text-${donor.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {donor.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {donor.description}
                </p>
                <ul className="space-y-3">
                  {donor.benefits.map((benefit, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-brand-500 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600">+254 700 000 000</p>
                <p className="text-gray-600">+254 711 000 000</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-warm-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-warm-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600">info@smartdishi.org</p>
                <p className="text-gray-600">donate@smartdishi.org</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-earth-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-earth-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-gray-600">Korogocho, Nairobi</p>
                <p className="text-gray-600">Kenya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────── */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
                  <UtensilsCrossed className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white">Smart</span>
                  <span className="text-xl font-bold text-warm-400"> Dishi</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Smart Dishi is a registered non-profit organization dedicated to
                bridging the food gap in Kenya through technology, transparency,
                and community empowerment. From Korogocho to the world.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {["About", "Impact", "Initiatives", "Donate", "Admin Portal"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(" ", "-")}`}
                        className="hover:text-brand-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Annual Reports",
                  "Financial Transparency",
                  "Board Members",
                ].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-brand-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} Smart Dishi. All rights reserved. Built
              with ❤️ from Korogocho.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
