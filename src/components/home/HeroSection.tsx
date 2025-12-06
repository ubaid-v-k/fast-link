import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, ArrowRight, Shield, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");

  const stats = [
    { icon: Users, value: "50K+", label: "Active Users" },
    { icon: Shield, value: "100%", label: "Verified IDs" },
    { icon: Clock, value: "24/7", label: "Support" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4" />
              Trusted by 50,000+ travelers
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Share Rides,{" "}
              <span className="gradient-text">Send Parcels</span>,{" "}
              Save Money
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Connect with verified travelers heading your way. Share fuel costs, 
              send packages quickly, and build a community of trusted travelers.
            </p>

            {/* Search Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl p-4 shadow-card border border-border/50"
            >
              <div className="grid md:grid-cols-2 gap-3 mb-3">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                  <Input
                    placeholder="Leaving from..."
                    value={searchFrom}
                    onChange={(e) => setSearchFrom(e.target.value)}
                    className="pl-10 h-12 border-0 bg-muted/50"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
                  <Input
                    placeholder="Going to..."
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    className="pl-10 h-12 border-0 bg-muted/50"
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="date"
                    className="pl-10 h-12 border-0 bg-muted/50"
                  />
                </div>
                <Button size="lg" className="h-12 px-8">
                  <Search className="w-5 h-5 mr-2" />
                  Search Rides
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8 mt-10"
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="bg-card rounded-3xl p-8 shadow-card-hover border border-border/50">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full max-w-xs"
                    >
                      {/* Road */}
                      <path
                        d="M20 150 Q100 100 180 150"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="20"
                        strokeLinecap="round"
                      />
                      <path
                        d="M20 150 Q100 100 180 150"
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="2"
                        strokeDasharray="10 10"
                      />
                      {/* Car */}
                      <motion.g
                        animate={{ x: [-30, 30, -30] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <rect x="70" y="110" width="60" height="25" rx="8" fill="hsl(var(--primary))" />
                        <rect x="75" y="100" width="40" height="15" rx="5" fill="hsl(var(--primary))" />
                        <circle cx="85" cy="140" r="8" fill="hsl(var(--foreground))" />
                        <circle cx="115" cy="140" r="8" fill="hsl(var(--foreground))" />
                      </motion.g>
                      {/* Package */}
                      <motion.g
                        animate={{ y: [0, -5, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <rect x="140" y="60" width="30" height="30" rx="4" fill="hsl(var(--secondary))" />
                        <line x1="155" y1="60" x2="155" y2="90" stroke="hsl(var(--secondary-foreground))" strokeWidth="2" />
                        <line x1="140" y1="75" x2="170" y2="75" stroke="hsl(var(--secondary-foreground))" strokeWidth="2" />
                      </motion.g>
                      {/* Location Pins */}
                      <motion.g
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <circle cx="30" cy="150" r="12" fill="hsl(var(--primary))" />
                        <circle cx="30" cy="147" r="4" fill="hsl(var(--primary-foreground))" />
                      </motion.g>
                      <motion.g
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      >
                        <circle cx="170" cy="150" r="12" fill="hsl(var(--secondary))" />
                        <circle cx="170" cy="147" r="4" fill="hsl(var(--secondary-foreground))" />
                      </motion.g>
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-8 top-20 bg-card rounded-xl p-4 shadow-card border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">ID Verified</p>
                    <p className="text-xs text-muted-foreground">100% Secure</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 bottom-20 bg-card rounded-xl p-4 shadow-card border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">50K+ Users</p>
                    <p className="text-xs text-muted-foreground">Growing daily</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
