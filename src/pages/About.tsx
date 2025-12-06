import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { 
  Target, 
  Heart, 
  Users, 
  Shield, 
  Leaf, 
  Globe,
  Award,
  TrendingUp
} from "lucide-react";

const About = () => {
  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "100K+", label: "Rides Completed" },
    { value: "25K+", label: "Parcels Delivered" },
    { value: "500+", label: "Cities Covered" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Every user is verified with valid ID. Your safety is our top priority.",
    },
    {
      icon: Heart,
      title: "Community Driven",
      description: "Built by travelers, for travelers. We're creating connections that matter.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce carbon footprint by sharing rides. Together, we make a difference.",
    },
    {
      icon: Globe,
      title: "Accessible",
      description: "Affordable travel for everyone. No hidden fees, transparent pricing.",
    },
  ];
 const team = [ 
  { name: "Thorfinn-T", role: "Founder & CEO", avatar: <img  src="https://scontent.fccj6-1.fna.fbcdn.net/v/t39.30808-6/581939022_122145907316899326_33286457760500242_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=WCp5clLVzBcQ7kNvwGZj_sl&_nc_oc=Adn3fEHzkWzusGznSVBJoHCX6tMm01YOdBtiOuNCt-LEXf3tIR5mp0QXcbWi0Z_3J-g&_nc_zt=23&_nc_ht=scontent.fccj6-1.fna&_nc_gid=dygwD-K2yYFS5gmvl_P6fg&oh=00_AfmOHp8yaZ0eOzjn88OqqVg1OF6-4HW4H1bVKxuP5h_WyQ&oe=6937098D" alt="" />},
  { name: "Thorfinn-T", role: "CTO", avatar:<img src="https://scontent.fccj6-1.fna.fbcdn.net/v/t39.30808-6/581939022_122145907316899326_33286457760500242_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=WCp5clLVzBcQ7kNvwGZj_sl&_nc_oc=Adn3fEHzkWzusGznSVBJoHCX6tMm01YOdBtiOuNCt-LEXf3tIR5mp0QXcbWi0Z_3J-g&_nc_zt=23&_nc_ht=scontent.fccj6-1.fna&_nc_gid=dygwD-K2yYFS5gmvl_P6fg&oh=00_AfmOHp8yaZ0eOzjn88OqqVg1OF6-4HW4H1bVKxuP5h_WyQ&oe=6937098D" alt="" /> },
  { name: "Thorfinn-T", role: "Head of Operations", avatar: <img src="https://scontent.fccj6-1.fna.fbcdn.net/v/t39.30808-6/581939022_122145907316899326_33286457760500242_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=WCp5clLVzBcQ7kNvwGZj_sl&_nc_oc=Adn3fEHzkWzusGznSVBJoHCX6tMm01YOdBtiOuNCt-LEXf3tIR5mp0QXcbWi0Z_3J-g&_nc_zt=23&_nc_ht=scontent.fccj6-1.fna&_nc_gid=dygwD-K2yYFS5gmvl_P6fg&oh=00_AfmOHp8yaZ0eOzjn88OqqVg1OF6-4HW4H1bVKxuP5h_WyQ&oe=6937098D" alt="" /> },
  { name: "Thorfinn-T", role: "Head of Safety", avatar: <img src="https://scontent.fccj6-1.fna.fbcdn.net/v/t39.30808-6/581939022_122145907316899326_33286457760500242_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=WCp5clLVzBcQ7kNvwGZj_sl&_nc_oc=Adn3fEHzkWzusGznSVBJoHCX6tMm01YOdBtiOuNCt-LEXf3tIR5mp0QXcbWi0Z_3J-g&_nc_zt=23&_nc_ht=scontent.fccj6-1.fna&_nc_gid=dygwD-K2yYFS5gmvl_P6fg&oh=00_AfmOHp8yaZ0eOzjn88OqqVg1OF6-4HW4H1bVKxuP5h_WyQ&oe=6937098D" alt="" /> },
];

  return (
  
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="gradient-text">FastLink</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                We're on a mission to revolutionize how people travel and send parcels. 
                By connecting travelers with those who need rides or deliveries, 
                we're building a community that saves money, time, and the environment.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
            >
              {stats.map((stat, index) => (
                <Card key={index} className="p-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold">Our Mission</h2>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  FastLink was born from a simple idea: what if we could connect 
                  travelers heading the same direction? What if empty car seats 
                  could help someone get home? What if that trip could also 
                  deliver a package to a loved one?
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we're India's fastest-growing ride-sharing and courier 
                  platform. We verify every user, ensure safe transactions, and 
                  create meaningful connections between people who share a journey.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {values.map((value, index) => (
                  <Card key={index} className="p-5">
                    <value.icon className="w-8 h-8 text-primary mb-3" />
                    <h3 className="font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </Card>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Passionate individuals working together to make travel better for everyone
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4">
                      {member.avatar}
                    </div>
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section className="py-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Recognition & Awards</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're proud to be recognized for our commitment to innovation and safety
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <Award className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Best Startup 2024</h3>
                <p className="text-sm text-muted-foreground">
                  TechCrunch India Awards
                </p>
              </Card>
              <Card className="p-6 text-center">
                <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Safety Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Ministry of Transport
                </p>
              </Card>
              <Card className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Fastest Growing</h3>
                <p className="text-sm text-muted-foreground">
                  Economic Times
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
