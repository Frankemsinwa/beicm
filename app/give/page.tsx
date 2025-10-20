import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { Heart, Gift, TrendingUp } from "lucide-react"

export default function Give() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-gradient min-h-[400px] flex items-center justify-center text-center px-4 py-16">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-5xl font-bold text-white mb-4">Partner With Us</h1>
            <p className="text-xl text-primary-foreground/90">Support the Gospel and Transform Lives</p>
          </div>
        </section>

        {/* Bible Verse */}
        <section className="py-12 bg-muted">
          <div className="max-w-3xl mx-auto text-center px-4">
            <p className="text-lg italic text-foreground mb-2">
              "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will
              be poured into your lap."
            </p>
            <p className="text-sm text-muted-foreground">Luke 6:38</p>
          </div>
        </section>

        {/* Why Give */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Support BEICM?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Heart size={40} />,
                  title: "Discipleship Programs",
                  description:
                    "Your giving supports Bible teaching, mentorship, and spiritual growth programs that transform believers into committed disciples",
                },
                {
                  icon: <Gift size={40} />,
                  title: "Community Outreach",
                  description:
                    "Help us serve the needy, support families in crisis, and spread the Gospel to unreached communities",
                },
                {
                  icon: <TrendingUp size={40} />,
                  title: "Global Expansion",
                  description:
                    "Partner with us to expand our ministry reach and establish new fellowship centers worldwide",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="text-primary mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Giving Options */}
        <section className="py-20 px-4 bg-muted">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Ways to Give</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Online Giving",
                  description: "Securely donate online through our payment partners",
                  methods: ["Paystack", "Stripe", "Bank Transfer"],
                  cta: "Give Now",
                },
                {
                  title: "Direct Bank Transfer",
                  description: "Transfer directly to our ministry account",
                  methods: ["Nigeria Account", "USA Account", "International Transfer"],
                  cta: "Get Details",
                },
              ].map((option, idx) => (
                <div key={idx} className="p-8 bg-white rounded-lg border border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-3">{option.title}</h3>
                  <p className="text-muted-foreground mb-6">{option.description}</p>
                  <ul className="space-y-2 mb-8">
                    {option.methods.map((method, i) => (
                      <li key={i} className="flex items-center gap-2 text-foreground">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        {method}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    {option.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Your Impact</h2>
            <div className="space-y-8">
              {[
                { amount: "$10", impact: "Supports one believer in a discipleship program" },
                { amount: "$50", impact: "Provides resources for a prayer meeting or Bible study" },
                { amount: "$100", impact: "Supports community outreach and mission activities" },
                { amount: "$500+", impact: "Helps establish new ministry centers and programs" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 p-6 bg-card rounded-lg border border-border">
                  <div className="text-3xl font-bold text-primary">{item.amount}</div>
                  <p className="text-lg text-foreground">{item.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact for Giving */}
        <section className="py-16 px-4 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions About Giving?</h2>
            <p className="text-lg mb-8 opacity-90">Contact us for more information about supporting BEICM</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:bethelnigeria2024@gmail.com"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
              >
                Email Us
              </a>
              <Link
                href="/contact"
                className="px-8 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors border border-white/30"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
