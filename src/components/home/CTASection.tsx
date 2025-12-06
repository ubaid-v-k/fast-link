import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Car, Package, Shield } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary-glow" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg">
              Join thousands of travelers and senders who trust FastLink for their daily commute and parcel delivery needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button variant="secondary" size="xl" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button 
                  variant="outline" 
                  size="xl" 
                  className="w-full sm:w-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">Verified Users</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Car className="w-5 h-5" />
                <span className="text-sm font-medium">50K+ Rides</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Package className="w-5 h-5" />
                <span className="text-sm font-medium">10K+ Parcels</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-primary-foreground/10 backdrop-blur-xl rounded-2xl p-6 border border-primary-foreground/20"
            >
              <Car className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                Offer Rides
              </h3>
              <p className="text-sm text-primary-foreground/70">
                Share your journey and earn while traveling
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-primary-foreground/10 backdrop-blur-xl rounded-2xl p-6 border border-primary-foreground/20 mt-8"
            >
              <Package className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                Send Parcels
              </h3>
              <p className="text-sm text-primary-foreground/70">
                Quick & affordable deliveries via travelers
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-primary-foreground/10 backdrop-blur-xl rounded-2xl p-6 border border-primary-foreground/20"
            >
              <Shield className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                Stay Safe
              </h3>
              <p className="text-sm text-primary-foreground/70">
                ID verified community you can trust
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-secondary rounded-2xl p-6 text-secondary-foreground mt-8"
            >
              <div className="text-3xl font-bold mb-2">₹0</div>
              <p className="text-sm opacity-90">
                Free to join. Pay only for rides you take.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
