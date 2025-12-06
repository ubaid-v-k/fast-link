import { motion } from "framer-motion";
import { 
  Shield, 
  Wallet, 
  MessageCircle, 
  MapPin, 
  Star, 
  Clock,
  Smartphone,
  Users
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "ID Verified Users",
      description: "All users must upload valid ID proof. We verify every profile for your safety.",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Wallet,
      title: "Save Money",
      description: "Share fuel costs with co-travelers. Travelers earn, riders save - win-win!",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: MessageCircle,
      title: "In-App Chat",
      description: "Communicate with travelers directly through our secure messaging system.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description: "Track your ride or parcel in real-time. Know exactly where it is.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Star,
      title: "Ratings & Reviews",
      description: "Make informed decisions with our transparent rating system.",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      description: "Find rides that match your schedule. Multiple options available daily.",
      color: "from-teal-500 to-teal-600",
    },
    {
      icon: Smartphone,
      title: "Easy to Use",
      description: "Simple, intuitive interface. Book a ride or send a parcel in minutes.",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: Users,
      title: "Growing Community",
      description: "Join 50,000+ users who trust FastLink for their travel needs.",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  return (
    <section className="py-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="gradient-text">FastLink</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built with safety, convenience, and affordability in mind. 
            Here's what makes us different.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-6 h-full border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
