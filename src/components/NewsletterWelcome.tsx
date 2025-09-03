import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Sparkles, Mail, TrendingUp, Star, Heart, Users, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

export function NewsletterWelcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-purple-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Hero Section */}
      <motion.div
        className="relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/30 z-10" />
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1690618514029-d2c1b512b9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBmYXNoaW9ufGVufDF8fHx8MTc1Njg5Mjg2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Beauty and Fashion"
            className="w-full h-[80vh] object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-5xl">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Badge variant="secondary" className="mb-6 bg-white/25 text-white border-white/40 backdrop-blur-sm px-6 py-2">
                <Sparkles className="size-4 mr-2" />
                Beauty & Fashion Insider
              </Badge>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-8xl mb-8 bg-gradient-to-r from-white via-pink-100 to-purple-100 bg-clip-text text-transparent"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Stay Beautiful, Stay Informed
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-12 text-gray-100 max-w-3xl mx-auto leading-relaxed"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Join thousands of beauty enthusiasts and fashion lovers who trust us to deliver the latest trends, expert tips, and exclusive insights directly to their inbox.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-6 text-sm text-gray-200"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Users className="size-4" />
                <span>50,000+ Subscribers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Star className="size-4" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Heart className="size-4" />
                <span>Loved by Influencers</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Newsletter Signup */}
      <motion.div
        className="relative mt-64 z-30 px-4"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <Card className="max-w-lg mx-auto bg-white/95 backdrop-blur-xl shadow-2xl border-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5" />
          <CardContent className="p-10 relative">
            <div className="text-center mb-8">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-lg opacity-20" />
                <Mail className="size-14 mx-auto text-pink-500 relative z-10" />
              </div>
              <h3 className="mb-3 text-2xl">Subscribe Now</h3>
              <p className="text-muted-foreground text-lg">Get weekly beauty and fashion updates delivered with love</p>
            </div>

            <form className="space-y-6">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="w-full h-14 bg-gray-50/50 border-gray-200 focus:border-pink-400 focus:ring-pink-400 rounded-xl text-lg"
              />
              <Button className="w-full h-14 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 text-lg rounded-xl">
                Subscribe for Free
                <Sparkles className="size-5 ml-2" />
              </Button>
            </form>

            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
              <CheckCircle className="size-4 text-green-500" />
              <span>No spam, unsubscribe at any time. We respect your privacy.</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Features Section */}
      <div className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 border-pink-300 text-pink-700 px-4 py-2">
              Why Choose Us
            </Badge>
            <h2 className="mb-6 text-4xl md:text-5xl bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              What You'll Receive
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
              Our carefully curated newsletter brings you the best of beauty and fashion, delivered weekly to your inbox with expert insights and exclusive content.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Latest Trends",
                description: "Stay ahead with the newest fashion trends and beauty innovations from around the world, curated by our expert team.",
                color: "pink",
                delay: 0.2
              },
              {
                icon: Sparkles,
                title: "Beauty Tips",
                description: "Expert advice, step-by-step tutorials, and insider secrets from professional makeup artists and renowned stylists.",
                color: "purple",
                delay: 0.4
              },
              {
                icon: Star,
                title: "Exclusive Deals",
                description: "Access to special discounts, early sales, and exclusive offers from top beauty and fashion brands worldwide.",
                color: "yellow",
                delay: 0.6
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: feature.delay }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card className="text-center p-10 hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50 group">
                  <CardContent className="p-0">
                    <motion.div
                      className={`size-20 mx-auto mb-6 bg-${feature.color}-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className={`size-10 text-${feature.color}-600`} />
                    </motion.div>
                    <h3 className="mb-4 text-xl">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4 border-purple-300 text-purple-700 px-4 py-2">
              Loved by Thousands
            </Badge>
            <h2 className="mb-4 text-4xl md:text-5xl">What Our Subscribers Say</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Beauty Influencer",
                image: "https://images.unsplash.com/photo-1590905775253-a4f0f3c426ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBpbmZsdWVuY2VyJTIwd29tYW4lMjBzbWlsaW5nfGVufDF8fHwxNzU2ODkzNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                quote: "This newsletter has completely transformed my beauty routine. The tips are practical and the trend predictions are always spot-on!",
                delay: 0.2
              },
              {
                name: "Emily Rodriguez",
                role: "Fashion Blogger",
                image: "https://images.unsplash.com/photo-1552109871-d159448eb560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYmxvZ2dlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1Njg5Mjk5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                quote: "I look forward to every issue! The content is fresh, inspiring, and the exclusive deals have saved me hundreds of dollars.",
                delay: 0.4
              },
              {
                name: "Jessica Kim",
                role: "Makeup Artist",
                image: "https://images.unsplash.com/photo-1600637070413-0798fafbb6c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBhcnRpc3QlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU2ODkzNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                quote: "As a professional, I appreciate the expert insights and industry trends. It keeps me ahead of the curve with my clients.",
                delay: 0.6
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: testimonial.delay }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-6">
                      <Avatar className="size-16 mr-4 ring-4 ring-pink-100">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                        <p className="text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex text-yellow-400 mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-4 fill-current" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-6 border-pink-300 text-pink-700 px-4 py-2">
                Newsletter Preview
              </Badge>
              <h2 className="mb-8 text-4xl md:text-5xl">A Sneak Peek Into Your Weekly Dose of Beauty & Fashion</h2>
              <div className="space-y-6 text-muted-foreground">
                {[
                  { icon: "🌟", title: "Trending Now", content: "The comeback of Y2K fashion and how to style it for 2024" },
                  { icon: "💄", title: "Beauty Spotlight", content: "5 Korean skincare products that changed our routine" },
                  { icon: "👗", title: "Style Guide", content: "Transition your wardrobe from winter to spring effortlessly" },
                  { icon: "🛍️", title: "Shopping Picks", content: "Best sustainable fashion brands to know about" },
                  { icon: "✨", title: "Celebrity Look", content: "Recreate this week's red carpet makeup look" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    viewport={{ once: true }}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}:</p>
                      <p>{item.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ duration: 0.3 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1610047402688-d87f677f4a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTY4Mzc1MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fashion Model"
                  className="rounded-2xl object-cover h-64 shadow-lg"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.3 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1624574966266-1cdd65b74500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9kdWN0cyUyMGNvc21ldGljc3xlbnwxfHx8fDE3NTY4NDk0NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Beauty Products"
                  className="rounded-2xl object-cover h-64 shadow-lg mt-8"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Final CTA */}
      <motion.div
        className="bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 text-white py-20 px-4 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.h2
            className="mb-6 text-4xl md:text-6xl text-white"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to Transform Your Style Game?
          </motion.h2>
          <motion.p
            className="text-pink-100 mb-10 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Join over 50,000 beauty and fashion enthusiasts who never miss a trend. Start your journey to effortless style today.
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-pink-600 hover:bg-gray-100 px-12 py-6 text-xl rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-200"
            >
              Start Your Style Journey
              <Sparkles className="size-6 ml-3" />
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center items-center mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Sparkles className="size-8 mr-3 text-pink-400" />
              </motion.div>
              <span className="text-2xl">Beauty & Fashion Insider</span>
            </div>
            <p className="text-gray-400 mb-6 text-lg">
              Empowering your beauty and style journey, one newsletter at a time.
            </p>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Contact Us</a>
            </div>
            <p className="text-gray-500 mt-6">
              © 2024 Beauty & Fashion Insider. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}