import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Gwen Stacy",
      fb:"https://www.facebook.com/profile.php?id=100074027482422",
      role: "Office Worker",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/568994918_837296722081236_8568365056513996526_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=lLy5hFaU7JMQ7kNvwGPm6j7&_nc_oc=AdnRr2whg_pSc4afq-B9uOn92Nq70yGod7yv88_oMdJ9KexNnW42q7KvTRMXZmPKWGQ&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=lLFzRn26I7MsM6jHBzQ-Cg&oh=00_Afmvjyw4SPQ89jlCxH2E2eYVVwG3J5CEn8SgE11vvJMPAA&oe=69396C61"
          alt=""
        />
      ),
      rating: 5,
      text: "മുൻപ് ഞാൻ എന്നും ലേറ്റ് ആയിട്ട് ആയിരുന്നു ഓഫീസിൽ എത്തിയിരുന്നത്, can you believe it?  അപ്പോൾ എന്റെ ഫ്രണ്ട് റിയ എനിക്ക് recommend ചെയ്തു fast link ഇപ്പോൾ ഞാൻ ആണ് ആദ്യം ഓഫീസിൽ എത്തുന്നത്.",
      location: "Mumbai → Kerala",
    },
    {
      name: "പാലക്കാരൻ അച്ചായൻ",
      fb: "https://www.facebook.com/profile.php?id=61576627727245",
      role: "Traveler & Courier",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/584000305_122144474900887590_3983960926914140017_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=lX_E6XVxdhEQ7kNvwGSrq5F&_nc_oc=AdlkbXP1NBQv5pZ6vS4Vek5cdalSBJ3PJKanoTNUxkCmt8LyVu9PTVdgNrDmW5RqAdM&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=BCEXyiwpNhimioz6zYA5hA&oh=00_Afkw8gN6gJ-r43IpsSGPRTqp0CkSxrhHbgtAdir-RYNBWg&oe=69396752"
          alt=""
        />
      ),
      rating: 5,
      text: "fast link വന്നതിൽ പിന്നെ പാല് വാങ്ങാനും, മെഴുകുതിരി വാങ്ങാനും auto വിളിക്കേണ്ടി വന്നിട്ടില്ല,daily 120 രൂപ ലാഭം 👏📈💯",
      location: "House → Store",
    },
    {
      name: "Umarul Farooq",
      fb:"https://www.facebook.com/Umarfarooooo",
      role: "Business Owner",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/594068240_2734460636897943_6031138055451319899_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=mPNwr1jT81MQ7kNvwHnBdTu&_nc_oc=AdlJ8SbZhYuESIAd_Q5c5iCflpEJboXKeAsLi_k_dpLr5aP4TDSK8HQwc6vHALI3Zng&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=Y8H5DqGa_W87RHjsegtarA&oh=00_Afnn2m8zoi5qJ_mK6oBMFaRseBjjV3eS7Kw_3McfWxhOWA&oe=69397FBE"
          alt=""
        />
      ),
      rating: 5,
      text: "ഇരട്ടി ലാഭം തന്നെ ഇത് 🔥🔥. Highly recommend!",
      location: "Home → office",
    },
    {
      name: "കരിമ്പൻ ജോണി",
      fb:"https://www.facebook.com/profile.php?id=100028509130658",
      role: "Bike Rider",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/545371828_1773770590249895_5497162421965918965_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=Kn7pgAPCHgEQ7kNvwGImloi&_nc_oc=Adm7FXdqamQDXEZnj4yeTdtgpM9aMuNRcH2UeK-KzmF8ipnsfc60sAQDetYK_YjCyBM&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=N_UF4CRRWZPcIvvZmrf53Q&oh=00_AfmZmLCJqZZ-isXY0EbmIid1CLNSYPJCnEBaft8BBM75lA&oe=69398C61"
          alt=""
        />
      ),
      rating: 4,
      text: "As a bike enthusiast, I love offering rides to people heading the same way. Great community and easy to use app!",
      location: "Bangalore → Kerala",
    },
    {
      name: "Dylan Slade",
      fb:"https://www.facebook.com/profile.php?id=61570622528529",
      role: "Student",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/541350912_122141689664687417_7210700249085898937_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=CXP0o03rQF0Q7kNvwEeX1P5&_nc_oc=AdkmVHPXaSIpdi--MWoDvXJunnXBcn1Sq3Qw74Gpq3pGuxcKpcKbzioPefDld1A72zk&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=WnvddQheYlAs2iXuL1O4jg&oh=00_AflM7mk1EwkbwNeaHwMhb5NIYcLe2kDoPLK3WjHLV-NfzA&oe=6939768C"
          alt=""
        />
      ),
      rating: 5,
      text: "Perfect for students! I travel home every weekend and FastLink makes it affordable. The verified profiles make my parents feel safe.",
      location: "Hyderabad → Kerala",
    },
    {
      name: "Hani Issac Mathew",
      fb:"https://www.facebook.com/haniissac.mathew.75",  
      role: "IT Professional",
      avatar: (
        <img
          src="https://scontent.fcok22-1.fna.fbcdn.net/v/t39.30808-6/518316431_1110218917590432_3901212295324425834_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=VexhnJF7exsQ7kNvwGcYeVF&_nc_oc=AdljY43Dgpx9_5mrFaDAUt0lzfS20B9SXEHsSQL75dtP-O5X2fYuNGK5nN-9fThGtdM&_nc_zt=23&_nc_ht=scontent.fcok22-1.fna&_nc_gid=SUTmP0c54SyEsSYH7yu0VA&oh=00_Afntu3HnqfBj3EuBpROIl3eE_oQ9q19NHIb9PExzl6oMjg&oe=69398EA2"
          alt=""
        />
      ),
      rating: 5,
      text: "The app is smooth and finding rides is effortless. Customer support is excellent too. Been using it for 6 months now.",
      location: "Bangalore → Kerala",
    },
  ];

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
            Loved by <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what our community says about their FastLink experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full relative overflow-hidden group">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10 group-hover:text-primary/20 transition-colors" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-semibold">
                    {testimonial.avatar}
                  </div>

                  <div>
                    {testimonial.fb ? (
                      <a
                        href={testimonial.fb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary hover:underline cursor-pointer"
                      >
                        {testimonial.name}
                      </a>
                    ) : (
                      <p className="font-semibold">{testimonial.name}</p>
                    )}

                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Route Badge */}
                <div className="mt-4 pt-4 border-t border-border">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {testimonial.location}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
