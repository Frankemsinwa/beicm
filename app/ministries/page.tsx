import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { BookOpen, Users, Hand as Hands, Heart, Smile, Zap } from "lucide-react"

export default function Ministries() {
  const ministries = [
    {
      icon: <BookOpen size={40} />,
      title: "Discipleship & Bible Teaching",
      description:
        "In-depth biblical teaching and mentorship programs designed to help believers grow in their faith and understanding of God's Word",
    },
    {
      icon: <Users size={40} />,
      title: "Youth Fellowship",
      description:
        "Dynamic programs for young believers to connect, grow spiritually, and serve their communities with purpose and passion",
    },
    {
      icon: <Hands size={40} />,
      title: "Prayer & Intercession",
      description:
        "Regular prayer meetings and intercession sessions where believers gather to seek God's guidance and pray for the world",
    },
    {
      icon: <Heart size={40} />,
      title: "Community Outreach",
      description:
        "Missions and outreach programs serving the needy, spreading the Gospel, and making a tangible difference in communities",
    },
    {
      icon: <Smile size={40} />,
      title: "Women & Family Support",
      description:
        "Dedicated ministry supporting women and families with spiritual guidance, counseling, and community support",
    },
    {
      icon: <Zap size={40} />,
      title: "Worship & Praise",
      description:
        "Vibrant worship experiences celebrating God's goodness and creating spaces for spiritual connection and renewal",
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-gradient min-h-[400px] flex items-center justify-center text-center px-4 py-16">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-5xl font-bold text-white mb-4">Our Ministries & Programs</h1>
            <p className="text-xl text-primary-foreground/90">Serving believers through diverse spiritual programs</p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 px-4 bg-muted">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              BEICM offers a variety of ministries designed to meet believers at every stage of their spiritual journey.
              From discipleship and prayer to community outreach, we provide opportunities for growth, connection, and
              service.
            </p>
          </div>
        </section>

        {/* Ministries Grid */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ministries.map((ministry, idx) => (
                <div
                  key={idx}
                  className="p-8 bg-card rounded-lg border border-border hover:shadow-lg hover:border-primary transition-all"
                >
                  <div className="text-primary mb-4">{ministry.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{ministry.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{ministry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get Involved */}
        <section className="py-16 px-4 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Involved</h2>
            <p className="text-lg mb-8 opacity-90">
              Whether you're looking to deepen your faith, serve others, or connect with a community of believers,
              there's a place for you in our ministries.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Join a Ministry
            </Link>
          </div>
        </section>

        {/* Ministry Details */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Join Our Ministries?</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Spiritual Growth</h3>
                  <p className="text-muted-foreground">
                    Deepen your relationship with God through biblical teaching, prayer, and community support
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Community Connection</h3>
                  <p className="text-muted-foreground">
                    Build meaningful relationships with believers who share your faith and values
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Make a Difference</h3>
                  <p className="text-muted-foreground">
                    Serve others and spread the Gospel through community outreach and missions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
