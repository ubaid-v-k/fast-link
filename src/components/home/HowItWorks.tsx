import { motion } from "framer-motion";
import { UserPlus, Search, MessageCircle, CheckCircle, Package, MapPin } from "lucide-react";

const HowItWorks = () => {
  const rideSteps = [
    {
      icon: UserPlus,
      title: "Create Account",
      description: "Sign up and verify your ID for a trusted community",
      color: "from-primary to-primary-glow",
    },
    {
      icon: Search,
      title: "Find a Ride",
      description: "Search for rides matching your route and schedule",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: MessageCircle,
      title: "Connect & Book",
      description: "Chat with the traveler and confirm your booking",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: CheckCircle,
      title: "Travel Together",
      description: "Meet at the pickup point and enjoy the journey",
      color: "from-green-500 to-green-600",
    },
  ];

  const courierSteps = [
    {
      icon: Package,
      title: "Add Parcel Details",
      description: "Enter size, weight, and pickup/drop locations",
      color: "from-secondary to-secondary/80",
    },
    {
      icon: Search,
      title: "Find Traveler",
      description: "Match with verified travelers on your route",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: MessageCircle,
      title: "Agree on Terms",
      description: "Discuss delivery charges and timelines",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: MapPin,
      title: "Track Delivery",
      description: "Monitor your parcel until it reaches safely",
      color: "from-teal-500 to-teal-600",
    },
  ];

  const StepCard = ({ step, index, isLast }: { step: typeof rideSteps[0]; index: number; isLast: boolean }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="relative"
    >
      {/* Connector Line */}
      {!isLast && (
        <div className="hidden md:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-gradient-to-r from-border to-transparent" />
      )}
      
      <div className="text-center">
        <div className="relative inline-block mb-4">
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
          >
            <step.icon className="w-9 h-9 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-border flex items-center justify-center text-sm font-bold">
            {index + 1}
          </div>
        </div>
        <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
          {step.description}
        </p>
      </div>
    </motion.div>
  );

  return (
    <section className="py-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How <span className="gradient-text">FastLink</span> Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Simple steps to get started with ride-sharing or sending your parcels
          </p>
        </motion.div>

        {/* Ride Sharing Steps */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-center mb-10 flex items-center justify-center gap-2"
          >
            <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Search className="w-5 h-5 text-primary" />
            </span>
            Find or Offer a Ride
          </motion.h3>
          <div className="grid md:grid-cols-4 gap-8">
            {rideSteps.map((step, index) => (
              <StepCard
                key={step.title}
                step={step}
                index={index}
                isLast={index === rideSteps.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Courier Steps */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-center mb-10 flex items-center justify-center gap-2"
          >
            <span className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-secondary" />
            </span>
            Send a Parcel
          </motion.h3>
          <div className="grid md:grid-cols-4 gap-8">
            {courierSteps.map((step, index) => (
              <StepCard
                key={step.title}
                step={step}
                index={index}
                isLast={index === courierSteps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
