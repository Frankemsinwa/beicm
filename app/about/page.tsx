import Header from "@/components/header"
import Footer from "@/components/footer"
import { MapPin, Users, Target } from "lucide-react"

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero-gradient min-h-[400px] flex items-center justify-center text-center px-4 py-16">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-5xl font-bold text-white mb-4">About BEICM</h1>
            <p className="text-xl text-primary-foreground/90">Our Story, Mission, and Vision</p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">Beth EL International Church Ministry</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Beth EL International Church Ministry (BEICM) is a vibrant, Spirit-filled Christian organization dedicated
              to transforming believers into committed disciples of Jesus Christ. Founded in Nando, Anambra State,
              Nigeria, our ministry has grown to serve believers across Nigeria and the United States, with a vision to
              reach the world.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in the power of discipleship, community, and prayer to transform lives and spread the Gospel of
              Jesus Christ to all nations.
            </p>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16 px-4 bg-muted">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Target size={40} />,
                  title: "Our Mission",
                  description:
                    "To Transform Believers into Disciples through biblical teaching, spiritual mentorship, and community engagement",
                },
                {
                  icon: <Users size={40} />,
                  title: "Our Vision",
                  description:
                    "A global community of committed disciples living out the Great Commission and impacting their nations for Christ",
                },
                {
                  icon: <MapPin size={40} />,
                  title: "Our Values",
                  description: "Faith, Community, Discipleship, Prayer, Integrity, and Service to God and humanity",
                },
              ].map((item, idx) => (
                <div key={idx} className="p-8 bg-white rounded-lg border border-border">
                  <div className="text-primary mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Our History</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Founded in Nigeria</h3>
                <p className="text-muted-foreground">
                  BEICM was established in Nando, Anambra State, Nigeria, with a passion to build a community of
                  believers committed to discipleship and spiritual growth.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Expansion to USA</h3>
                <p className="text-muted-foreground">
                  As God opened doors, our ministry expanded to the United States, connecting believers across
                  continents and strengthening our global presence.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-bold text-foreground mb-2">Growing Impact</h3>
                <p className="text-muted-foreground">
                  Today, BEICM continues to grow, reaching more believers through discipleship programs, prayer
                  meetings, community outreach, and spiritual mentorship.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16 px-4 bg-muted">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Pastor Name",
                  role: "Senior Pastor & Founder",
                  bio: "Visionary leader dedicated to discipleship and spiritual growth",
                },
                {
                  name: "Co-Pastor Name",
                  role: "Co-Pastor",
                  bio: "Passionate about community outreach and prayer ministry",
                },
                {
                  name: "Ministry Director",
                  role: "Director of Ministries",
                  bio: "Oversees discipleship programs and spiritual development",
                },
              ].map((leader, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl">
                      👤
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-1">{leader.name}</h3>
                    <p className="text-sm text-accent font-semibold mb-3">{leader.role}</p>
                    <p className="text-muted-foreground text-sm">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Global Presence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-card rounded-lg border border-border">
                <h3 className="text-2xl font-bold text-primary mb-4">🇳🇬 Nigeria</h3>
                <p className="text-muted-foreground mb-4">
                  <strong>Headquarters:</strong> Nando, Anambra State
                </p>
                <p className="text-muted-foreground">
                  Our home base where the ministry was founded, serving believers across Nigeria with discipleship
                  programs, prayer meetings, and community outreach.
                </p>
              </div>
              <div className="p-8 bg-card rounded-lg border border-border">
                <h3 className="text-2xl font-bold text-primary mb-4">🇺🇸 United States</h3>
                <p className="text-muted-foreground mb-4">
                  <strong>Expanding Ministry:</strong> Serving believers across the USA
                </p>
                <p className="text-muted-foreground">
                  Growing fellowship connecting believers in America with our global mission of discipleship and
                  spiritual transformation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
