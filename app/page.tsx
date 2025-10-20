import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Users, Heart, Globe } from "lucide-react"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-gradient min-h-[600px] flex items-center justify-center text-center px-4 py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Beth EL International Church Ministry
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-semibold">
              Transforming Believers into Disciples
            </p>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              A global Christian organization connecting believers worldwide through discipleship, prayer, and community
              outreach
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/about"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
              >
                Learn More <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors border border-white/30"
              >
                Join Our Fellowship
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Bible Verse */}
        <section className="py-12 bg-muted">
          <div className="max-w-3xl mx-auto text-center px-4">
            <p className="text-lg italic text-foreground mb-2">
              "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son
              and of the Holy Spirit"
            </p>
            <p className="text-sm text-muted-foreground">Matthew 28:19</p>
          </div>
        </section>

        {/* Mission Overview */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We are committed to transforming believers into dedicated disciples of Christ through biblical teaching,
                spiritual growth, and community service
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Globe size={32} />,
                  title: "Global Reach",
                  description: "Serving believers in Nigeria, USA, and beyond with a unified vision of discipleship",
                },
                {
                  icon: <Users size={32} />,
                  title: "Community Focus",
                  description: "Building strong fellowship through prayer, worship, and mutual support",
                },
                {
                  icon: <Heart size={32} />,
                  title: "Spiritual Growth",
                  description: "Nurturing believers through Bible teaching and discipleship programs",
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

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Our Fellowship?</h2>
            <p className="text-lg mb-8 opacity-90">Connect with believers worldwide and grow in your faith journey</p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
