import Link from "next/link";
import { Check, Star, Zap, Shield, BarChart3, Palette, Globe, ArrowRight, Sparkles } from "lucide-react";
import ProfilePreview from "@/components/ProfilePreview";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-950 dark:to-indigo-950/30" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 rounded-full mb-6">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  No signup required — start in 10 seconds
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white mb-6">
                Your entire web
                <br />
                <span className="gradient-text">presence</span>{" "}
                <br />
                in one link.
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-lg">
                Create a stunning link-in-bio page that actually converts. Beautiful themes, zero watermarks, and built-in analytics — all free.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/create"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
                >
                  Create Your Page Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold rounded-xl transition-all hover:border-indigo-300 dark:hover:border-indigo-600 hover:-translate-y-0.5"
                >
                  See Live Demo
                </Link>
              </div>

              {/* Social proof */}
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex -space-x-2">
                  {[
                    "https://i.pravatar.cc/40?img=1",
                    "https://i.pravatar.cc/40?img=2",
                    "https://i.pravatar.cc/40?img=3",
                    "https://i.pravatar.cc/40?img=4",
                    "https://i.pravatar.cc/40?img=5",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                    Loved by <span className="text-gray-900 dark:text-white font-bold">2,400+</span> creators
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-72 sm:w-80 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="phone-frame">
                  <div className="phone-screen">
                    <ProfilePreview
                      profile={{
                        username: "johndoe",
                        displayName: "John Doe",
                        bio: "Designer & Creator | Making the web beautiful, one pixel at a time",
                        avatarUrl: "https://i.pravatar.cc/120?img=12",
                        theme: "midnight",
                        links: [
                          { id: "1", title: "My Portfolio", url: "#" },
                          { id: "2", title: "Latest YouTube Video", url: "#" },
                          { id: "3", title: "Free Design Resources", url: "#" },
                          { id: "4", title: "Follow Me on Instagram", url: "#" },
                          { id: "5", title: "Buy My Course", url: "#" },
                        ],
                        isPro: false,
                        createdAt: new Date().toISOString(),
                      }}
                      isPreview
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / Trust bar */}
      <section className="border-y border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600 mb-6">
            Trusted by creators on
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {["Instagram", "TikTok", "YouTube", "Twitter", "LinkedIn", "Twitch"].map((platform) => (
              <span key={platform} className="text-sm font-bold text-gray-400 dark:text-gray-600">
                {platform}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Everything you need to{" "}
              <span className="gradient-text">stand out</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Built by creators, for creators. LinkFuse has every feature you need to turn your link-in-bio into a conversion machine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Palette className="w-6 h-6" />,
                title: "6 Beautiful Themes",
                desc: "From midnight dark to vibrant sunset. Pick a theme that matches your brand, no design skills needed.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Built-in Analytics",
                desc: "See which links get the most clicks. Know your audience — no third-party tools required.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Lightning Fast",
                desc: "Pages load in under 100ms. Your audience never waits — they click.",
                color: "from-yellow-400 to-orange-500",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "No Watermarks",
                desc: "Unlike competitors, your LinkFuse page is 100% yours. No forced branding, ever.",
                color: "from-emerald-500 to-teal-500",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Custom URL",
                desc: "Your page lives at linkfuse.app/you — short, memorable, professional.",
                color: "from-indigo-500 to-purple-500",
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Pro: Analytics + Custom Domain",
                desc: "Deep analytics, password-protected links, custom domain, priority support.",
                color: "from-pink-500 to-rose-500",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="feature-card group p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
              >
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4 shadow-lg`}
                >
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 sm:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Why creators{" "}
              <span className="gradient-text">switch to LinkFuse</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Feature</th>
                  <th className="text-center py-4 px-4 text-sm font-semibold text-gray-400">Linktree</th>
                  <th className="text-center py-4 px-4 text-sm font-semibold text-gray-400">Carrd</th>
                  <th className="text-center py-4 px-4 text-sm font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 rounded-t-xl">LinkFuse</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["Free tier", true, true, true],
                  ["No watermarks on free", false, false, true],
                  ["Built-in analytics", false, false, true],
                  ["Multiple themes", true, true, true],
                  ["Dark mode", true, false, true],
                  ["Link scheduling", false, false, true],
                  ["Password protection", false, false, true],
                  ["Price for full features", "$8/mo", "$19/yr", "$7/mo Pro"],
                ].map(([feature, lt, crd, lf], i) => (
                  <tr key={i} className={`border-b border-gray-100 dark:border-gray-800 ${lf ? "bg-indigo-50/30 dark:bg-indigo-950/10" : ""}`}>
                    <td className="py-3.5 px-4 font-medium text-gray-700 dark:text-gray-300">{feature as string}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(lt as boolean)}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(crd as boolean)}</td>
                    <td className="py-3.5 px-4 text-center font-semibold text-indigo-600 dark:text-indigo-400">{renderCell(lf as boolean)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 sm:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider">Pricing</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Start free. Upgrade when you need more power.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free */}
            <div className="pricing-card p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Free</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">$0</span>
                  <span className="text-gray-500 dark:text-gray-400">/month</span>
                </div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Perfect for getting started
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Up to 5 links",
                  "All 6 themes",
                  "Built-in analytics",
                  "Custom username URL",
                  "Dark mode",
                  "No watermarks",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/create"
                className="block w-full py-3 px-4 text-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl transition-colors"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro */}
            <div className="pricing-card pricing-popular relative p-8 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-xl">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-indigo-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white">Pro</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$7</span>
                  <span className="text-indigo-200">/month</span>
                </div>
                <p className="mt-2 text-sm text-indigo-200">
                  For serious creators
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited links",
                  "All Free features",
                  "Deep analytics dashboard",
                  "Custom domain",
                  "Password-protected links",
                  "Link scheduling",
                  "Priority support",
                  "Export data",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-indigo-100">
                    <Check className="w-4 h-4 text-indigo-200 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://buy.stripe.com/test_dRmeVd5Nj4k75QUcSD0Jq00"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 px-4 text-center bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors"
              >
                Upgrade to Pro
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Is LinkFuse really free?",
                a: "Yes! The Free plan gives you up to 5 links, all 6 themes, built-in analytics, and no watermarks. No credit card required.",
              },
              {
                q: "How is this different from Linktree?",
                a: "LinkFuse is free forever with no watermarks. Linktree charges $8/month for basic features. We also offer deep analytics and link scheduling that Linktree doesn't include.",
              },
              {
                q: "How do I get my custom URL?",
                a: "When you create your page, you'll pick a username. Your page will be live at linkfuse.app/yourusername immediately.",
              },
              {
                q: "Can I use my own domain?",
                a: "Yes! Custom domain support is available on the Pro plan. You can point any domain to your LinkFuse page.",
              },
              {
                q: "What analytics do I get?",
                a: "Free users see total clicks per link. Pro users get a full analytics dashboard with click trends, referrer data, and geographic insights.",
              },
              {
                q: "Can I password-protect my page?",
                a: "Password protection is a Pro feature. Perfect for exclusive content, VIP audiences, or work-in-progress pages.",
              },
            ].map((faq, i) => (
              <details key={i} className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer p-5 font-semibold text-gray-900 dark:text-white hover:text-indigo-500 transition-colors list-none">
                  {faq.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </summary>
                <div className="px-5 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to stand out?
          </h2>
          <p className="text-lg text-indigo-100 mb-8">
            Join 2,400+ creators who use LinkFuse to connect their audiences.
            It takes 10 seconds.
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all shadow-xl hover:-translate-y-0.5"
          >
            Create Your Page Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function renderCell(value: boolean) {
  if (value === true) return <Check className="w-5 h-5 text-emerald-500 mx-auto" />;
  if (value === false) return <span className="text-gray-300 dark:text-gray-600">—</span>;
  return <span className="text-xs text-gray-500">{value}</span>;
}
