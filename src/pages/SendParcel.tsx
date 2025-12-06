import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Package, 
  MapPin, 
  Scale,
  Ruler,
  FileText,
  Search,
  Star,
  Clock,
  Shield,
  ArrowRight
} from "lucide-react";

const SendParcel = () => {
  const [step, setStep] = useState(1);

  const mockTravelers = [
    {
      id: 1,
      name: "Vikram Singh",
      avatar: "VS",
      rating: 4.9,
      deliveries: 89,
      route: "Mumbai → Pune",
      date: "Dec 5, 2024",
      time: "06:30 AM",
      price: 150,
      verified: true,
    },
    {
      id: 2,
      name: "Meera Patel",
      avatar: "MP",
      rating: 4.8,
      deliveries: 56,
      route: "Mumbai → Pune",
      date: "Dec 5, 2024",
      time: "08:00 AM",
      price: 180,
      verified: true,
    },
    {
      id: 3,
      name: "Arjun Reddy",
      avatar: "AR",
      rating: 4.7,
      deliveries: 124,
      route: "Mumbai → Pune",
      date: "Dec 5, 2024",
      time: "10:00 AM",
      price: 120,
      verified: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Send a <span className="gradient-text">Parcel</span>
            </h1>
            <p className="text-muted-foreground">
              Fast, affordable delivery through verified travelers
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s}
                </div>
                <span
                  className={`hidden sm:block text-sm font-medium ${
                    step >= s ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {s === 1 ? "Parcel Details" : s === 2 ? "Find Traveler" : "Confirm"}
                </span>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 ${
                      step > s ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </motion.div>

          {/* Step 1: Parcel Details */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Package className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Parcel Information</h2>
                    <p className="text-sm text-muted-foreground">
                      Tell us about your package
                    </p>
                  </div>
                </div>

                <form className="space-y-6">
                  {/* Locations */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pickup">Pickup Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                        <Input id="pickup" placeholder="Enter pickup address" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="drop">Drop Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                        <Input id="drop" placeholder="Enter delivery address" className="pl-10" />
                      </div>
                    </div>
                  </div>

                  {/* Size & Weight */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="weight">Approximate Weight</Label>
                      <div className="relative">
                        <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="weight" placeholder="e.g., 2 kg" className="pl-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size">Package Size</Label>
                      <div className="relative">
                        <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="size" placeholder="e.g., Small box (20x15x10 cm)" className="pl-10" />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Item Description</Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Textarea 
                        id="description" 
                        placeholder="Describe what you're sending (e.g., Documents, Clothing, Electronics)"
                        className="pl-10 min-h-[100px]"
                      />
                    </div>
                  </div>

                  <Button 
                    type="button" 
                    size="lg" 
                    className="w-full"
                    onClick={() => setStep(2)}
                  >
                    Find Travelers
                    <Search className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Find Traveler */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold">Available Travelers</h2>
                  <p className="text-sm text-muted-foreground">
                    Select a traveler for your delivery
                  </p>
                </div>
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
              </div>

              <div className="space-y-4">
                {mockTravelers.map((traveler) => (
                  <Card key={traveler.id} hover className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {/* Traveler Info */}
                      <div className="flex items-center gap-4 min-w-[180px]">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold">
                          {traveler.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{traveler.name}</h3>
                            {traveler.verified && (
                              <Shield className="w-4 h-4 text-green-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{traveler.rating}</span>
                            <span>•</span>
                            <span>{traveler.deliveries} deliveries</span>
                          </div>
                        </div>
                      </div>

                      {/* Route & Time */}
                      <div className="flex-1 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg text-sm">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>{traveler.route}</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg text-sm">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>{traveler.time}</span>
                        </div>
                      </div>

                      {/* Price & Action */}
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xl font-bold text-primary">₹{traveler.price}</p>
                          <p className="text-xs text-muted-foreground">delivery fee</p>
                        </div>
                        <Button onClick={() => setStep(3)}>
                          Select
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Your parcel delivery request has been sent. The traveler will contact you shortly to confirm pickup details.
                </p>

                <div className="bg-muted/50 rounded-xl p-6 mb-6 max-w-md mx-auto">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-left">
                      <p className="text-muted-foreground">Traveler</p>
                      <p className="font-semibold">Vikram Singh</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Delivery Fee</p>
                      <p className="font-semibold">₹150</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Route</p>
                      <p className="font-semibold">Mumbai → Pune</p>
                    </div>
                    <div className="text-left">
                      <p className="text-muted-foreground">Departure</p>
                      <p className="font-semibold">Dec 5, 06:30 AM</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Send Another Parcel
                  </Button>
                  <Button>
                    Track Delivery
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SendParcel;
