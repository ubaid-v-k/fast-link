import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Filter, 
  Car, 
  Bike, 
  Star,
  Clock,
  Users,
  Package,
  ChevronRight
} from "lucide-react";

const FindRide = () => {
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");

  const mockRides = [
    {
      id: 1,
      fb: "https://www.facebook.com/profile.php?id=61576627727245",
      driver: "പാലക്കാരൻ അച്ചായൻ",
      avatar: "https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/584000305_122144474900887590_3983960926914140017_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=lX_E6XVxdhEQ7kNvwENMCwr&_nc_oc=Adm42QUHZrD-7bAL12KDq2j0FviE9jayQhiuM5QQhKO7b_IOoAnLsyRks6WTPfvS7Aw&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=CQYKSsV0oEOdatUigpauag&oh=00_AfmDwncdrEXAQP5Ny2D4pjp518QAPMmSHB4LN9G3ZS-DGg&oe=6938BE92",
      rating: 4.8,
      trips: 56,
      from: "Paala",
      to: "Thiruvananthapuram",
      time: "06:30 AM",
      vehicle: "Car",
      vehicleIcon: Car,
      seats: 3,
      price: 550,
      acceptsParcel: true,
      verified: true,
    },
    {
      id: 2,
      fb: "https://www.facebook.com/riya.mazi.37",
      driver: "വസീം കുഞ്ഞാവ",
      avatar: "https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/296525547_737827860666871_2259494910455126213_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=nUk_DaHN_rEQ7kNvwFbjjpl&_nc_oc=Adk1dLnsjkEvhahc9Wxt_owr5AaykAIZpeSgbMl4gSWwYewQxquc_RjvaFwV_K_TzOo&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=FBOS9dIaN9mgEmtA4dQC_Q&oh=00_AfkHwd2pFI50ngqJkFh7TEje3kTOwOrw87in5ME4N7K5gQ&oe=6938B7AB",
      rating: 4.9,
      trips: 89,
      from: "Palakkad",
      to: "Calicut",
      time: "07:00 AM",
      vehicle: "Car",
      vehicleIcon: Car,
      seats: 2,
      price: 450,
      acceptsParcel: false,
      verified: true,
    },
    {
      id: 3,
      fb: "https://www.facebook.com/BLADELORE.SAMURAI",
      driver: "ബ്ലേഡ്ലോർ സമുറായി",
      avatar: "https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/595324797_122156531084859923_2851995276680401586_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=Q2nuckouzvAQ7kNvwFJkylr&_nc_oc=AdkuDzBmBKFsPS1Moe7ezIOMVoo-W62zLtkBSa8in8JJTBLd1wdfebo21GTfRokm9Cs&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=TJSRFkoZE8GCpBGDLZGIBw&oh=00_AfkxLl_shCDMTMSEFHmsNBb2T94GpWr5OvbHqTWVj1wSuQ&oe=6938CC34",
      rating: 4.7,
      trips: 234,
      from: "Ernakulam",
      to: "Goa",
      time: "08:00 AM",
      vehicle: "Bike",
      vehicleIcon: Bike,
      seats: 1,
      price: 420,
      acceptsParcel: true,
      verified: true,
    },
    {
      id: 4,
      fb: "https://www.facebook.com/profile.php?id=61584017862826",
      driver: "വിഷ്ണു",
      avatar: "https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-1/588453556_122101669971133928_6035102966807498035_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=108&ccb=1-7&_nc_sid=1d2534&_nc_ohc=hGEQ9FM-jXEQ7kNvwHNx8Bs&_nc_oc=AdmGN94tBHi-Mhbwbh4yTLi6AYuM1KlbhSFfyAibt5rghHcw9dICf18ocdVzo9Mrt-Y&_nc_zt=24&_nc_ht=scontent.fcok22-1.fna&_nc_gid=xiBQJYBL2f6BfIgieIo7EQ&oh=00_AfmZlFEfoxzxqT8mFawexXQQEmCvtNC05ijedGYsQh-qvg&oe=6938CAE1",
      rating: 4.6,
      trips: 87,
      from: "Alappuzha",
      to: "Idukki",
      time: "09:00 AM",
      vehicle: "Car",
      vehicleIcon: Car,
      seats: 4,
      price: 500,
      acceptsParcel: true,
      verified: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container-custom">

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-bold mb-6">Find Your Ride</h1>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Input placeholder="From" value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} />
            <Input placeholder="To" value={searchTo} onChange={(e) => setSearchTo(e.target.value)} />
            <Input type="date" />
            <Button><Search className="mr-2" /> Search</Button>
          </div>

          <div className="space-y-4">
            {mockRides.map((ride, index) => (
              <motion.div key={ride.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }}>
                <Card className="p-6">
                  <div className="flex items-center justify-between flex-wrap gap-6">

                    {/* DRIVER */}
                    <div className="flex items-center gap-4">
                      <a href={ride.fb} target="_blank" rel="noopener noreferrer">
                        <img
                          src={ride.avatar}
                          className="w-14 h-14 rounded-full object-cover cursor-pointer"
                        />
                      </a>

                      <div>
                        <a
                          href={ride.fb}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold hover:underline"
                        >
                          {ride.driver}
                        </a>

                        <div className="flex items-center text-sm text-muted-foreground gap-2">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          {ride.rating} • {ride.trips} trips
                        </div>
                      </div>
                    </div>

                    {/* ROUTE */}
                    <div>
                      <p className="font-semibold">{ride.from} → {ride.to}</p>
                      <p className="text-sm text-muted-foreground">{ride.time}</p>
                    </div>

                    {/* DETAILS */}
                    <div className="flex gap-3">
                      <span className="px-3 py-1 bg-muted rounded">{ride.vehicle}</span>
                      <span className="px-3 py-1 bg-muted rounded">{ride.seats} seats</span>
                      {ride.acceptsParcel && <span className="px-3 py-1 bg-green-200 rounded">Parcel OK</span>}
                    </div>

                    {/* PRICE */}
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">₹{ride.price}</p>
                      <Button className="mt-2">
                        Book Now <ChevronRight className="ml-1 w-4 h-4" />
                      </Button>
                    </div>

                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FindRide;
