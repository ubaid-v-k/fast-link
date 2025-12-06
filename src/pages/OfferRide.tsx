import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  MapPin, 
  Calendar, 
  Clock,
  Car, 
  Bike, 
  Bus,
  CarTaxiFront,
  Users,
  Package,
  IndianRupee,
  ArrowRight
} from "lucide-react";

const OfferRide = () => {
  const [selectedVehicle, setSelectedVehicle] = useState("car");
  const [acceptsParcel, setAcceptsParcel] = useState(false);

  const vehicles = [
    { id: "car", name: "Car", icon: Car },
    { id: "bike", name: "Bike", icon: Bike },
    { id: "auto", name: "Auto", icon: CarTaxiFront },
    { id: "taxi", name: "Taxi", icon: Car },
    { id: "bus", name: "Bus", icon: Bus },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Offer a <span className="gradient-text">Ride</span>
            </h1>
            <p className="text-muted-foreground">
              Share your journey and earn while helping others travel
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-8">
              <form className="space-y-8">
                {/* Route Section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Route Details
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="from">Starting From</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                        <Input id="from" placeholder="Enter starting location" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="to">Destination</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                        <Input id="to" placeholder="Enter destination" className="pl-10" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Date & Time Section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Date & Time
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Travel Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="date" type="date" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Departure Time</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="time" type="time" className="pl-10" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vehicle Section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Car className="w-5 h-5 text-primary" />
                    Vehicle Type
                  </h2>
                  
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {vehicles.map((vehicle) => (
                      <button
                        key={vehicle.id}
                        type="button"
                        onClick={() => setSelectedVehicle(vehicle.id)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          selectedVehicle === vehicle.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <vehicle.icon
                          className={`w-8 h-8 mx-auto mb-2 ${
                            selectedVehicle === vehicle.id
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                        <p
                          className={`text-sm font-medium ${
                            selectedVehicle === vehicle.id
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {vehicle.name}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seats & Price Section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Availability & Pricing
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="seats">Available Seats</Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          id="seats" 
                          type="number" 
                          min="1" 
                          max="10" 
                          placeholder="Number of seats" 
                          className="pl-10" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price per Seat (₹)</Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          id="price" 
                          type="number" 
                          min="0" 
                          placeholder="Enter amount" 
                          className="pl-10" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parcel Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h2 className="font-semibold">Accept Parcels?</h2>
                        <p className="text-sm text-muted-foreground">
                          Earn extra by carrying courier items
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={acceptsParcel}
                      onCheckedChange={setAcceptsParcel}
                    />
                  </div>

                  {acceptsParcel && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-4 bg-secondary/5 rounded-xl border border-secondary/20"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="parcelPrice">Parcel Delivery Charge (₹)</Label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input 
                            id="parcelPrice" 
                            type="number" 
                            min="0" 
                            placeholder="Enter amount" 
                            className="pl-10" 
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Submit */}
                <Button type="submit" size="lg" className="w-full">
                  Publish Ride
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OfferRide;
