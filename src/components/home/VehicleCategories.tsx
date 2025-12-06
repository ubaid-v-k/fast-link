import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Car, Bike, Bus, Truck, CarTaxiFront } from "lucide-react";

const VehicleCategories = () => {
  const categories = [
    {
      id: "car",
      name: "Car",
      description: "Comfortable rides with AC",
      icon: Car,
      color: "from-blue-500/20 to-blue-600/20",
      iconColor: "text-blue-500",
      rides: "12K+ rides",
    },
    {
      id: "bike",
      name: "Bike",
      description: "Quick & economical",
      icon: Bike,
      color: "from-green-500/20 to-green-600/20",
      iconColor: "text-green-500",
      rides: "8K+ rides",
    },
    {
      id: "auto",
      name: "Auto",
      description: "City travel made easy",
      icon: CarTaxiFront,
      color: "from-yellow-500/20 to-yellow-600/20",
      iconColor: "text-yellow-600",
      rides: "15K+ rides",
    },
    {
      id: "taxi",
      name: "Taxi",
      description: "Professional drivers",
      icon: Car,
      color: "from-purple-500/20 to-purple-600/20",
      iconColor: "text-purple-500",
      rides: "6K+ rides",
    },
    {
      id: "bus",
      name: "Bus",
      description: "Long distance travel",
      icon: Bus,
      color: "from-red-500/20 to-red-600/20",
      iconColor: "text-red-500",
      rides: "3K+ rides",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your <span className="gradient-text">Vehicle Type</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find the perfect ride for your journey. From quick bike rides to comfortable car pools, 
            we've got you covered.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <motion.div key={category.id} variants={item}>
              <Link to={`/find-ride?vehicle=${category.id}`}>
                <Card hover className="p-6 text-center group h-full">
                  <div
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className={`w-8 h-8 ${category.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {category.description}
                  </p>
                  <span className="text-xs font-medium text-primary">
                    {category.rides}
                  </span>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VehicleCategories;
