"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Zap,
  TrendingUp,
  ArrowRight,
  MapPin,
  Eye,
  DollarSign,
  Shield,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const screens = [
  {
    id: 1,
    name: "Times Square Digital",
    location: "New York, NY",
    type: "Billboard",
    size: '48" LED',
    impressions: "2.4M/mo",
    price: "$1,200/day",
    status: "live",
    image: "🏙️",
  },
  {
    id: 2,
    name: "Mall of India Atrium",
    location: "Noida, India",
    type: "Indoor Display",
    size: '85" LCD',
    impressions: "890K/mo",
    price: "$340/day",
    status: "live",
    image: "🏬",
  },
  {
    id: 3,
    name: "Café Connect Wall",
    location: "Mumbai, India",
    type: "Café Screen",
    size: '55" Smart TV',
    impressions: "120K/mo",
    price: "$45/day",
    status: "live",
    image: "☕",
  },
  {
    id: 4,
    name: "Metro Station Hub",
    location: "Delhi, India",
    type: "Transit Display",
    size: '65" OLED',
    impressions: "1.8M/mo",
    price: "$780/day",
    status: "available",
    image: "🚇",
  },
  {
    id: 5,
    name: "Gym Flex Screens",
    location: "Bangalore, India",
    type: "Indoor Display",
    size: '43" LED',
    impressions: "65K/mo",
    price: "$28/day",
    status: "live",
    image: "💪",
  },
  {
    id: 6,
    name: "Airport Terminal 3",
    location: "Chennai, India",
    type: "Airport Display",
    size: '98" Video Wall',
    impressions: "3.1M/mo",
    price: "$2,100/day",
    status: "live",
    image: "✈️",
  },
];

const stats = [
  { label: "Active Screens", value: "2,400+", icon: Monitor },
  { label: "Cities", value: "86", icon: MapPin },
  { label: "Monthly Impressions", value: "340M+", icon: Eye },
  { label: "Revenue Generated", value: "$4.2M", icon: DollarSign },
];

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              ScreenVault
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
            <a href="#how-it-works" className="hover:text-text-primary transition-colors">
              How it works
            </a>
            <a href="#screens" className="hover:text-text-primary transition-colors">
              Explore Screens
            </a>
            <Link href="/dashboard" className="hover:text-text-primary transition-colors">
              Dashboard
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/marketplace"
              className="hidden sm:inline-flex text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Browse Screens
            </Link>
            <Link
              href="/list-screen"
              className="px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-all duration-200"
            >
              List Your Screen
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl animate-pulse-slow" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-subtle bg-bg-card/50 text-xs text-text-secondary mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            2,400+ screens live across 86 cities
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Every screen is a
            <br />
            <span className="gradient-text">revenue stream</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Turn idle TVs, digital signage, and displays into income-generating
            assets. Connect with advertisers who need your audience.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/list-screen"
              className="group px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium transition-all duration-200 flex items-center gap-2 glow"
            >
              Start Earning
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/marketplace"
              className="px-8 py-3.5 rounded-xl border border-border-subtle hover:border-border-default text-text-secondary hover:text-text-primary font-medium transition-all duration-200"
            >
              Browse Screens
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative border-y border-border-subtle bg-bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="text-center"
            >
              <stat.icon className="w-5 h-5 text-accent mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-bold mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Three steps to monetize any screen
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: Monitor,
                title: "List Your Screen",
                desc: "Add your TV, digital sign, or display. Set location, audience size, and availability.",
              },
              {
                step: "02",
                icon: Zap,
                title: "Get Matched",
                desc: "Our engine connects your screen with relevant advertisers. No cold outreach needed.",
              },
              {
                step: "03",
                icon: TrendingUp,
                title: "Earn Revenue",
                desc: "Ads play on your screen automatically. Get paid weekly. Track everything in real time.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="relative p-8 rounded-2xl border border-border-subtle bg-bg-card/50 card-hover group"
              >
                <div className="text-6xl font-bold text-border-subtle/50 absolute top-6 right-6">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen Preview */}
      <section id="screens" className="py-24 sm:py-32 bg-bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">
                Live Inventory
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Screens ready for your ads
              </h2>
            </div>
            <Link
              href="/marketplace"
              className="hidden sm:flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition-colors"
            >
              View all screens
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {screens.map((screen, i) => (
              <motion.div
                key={screen.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="group rounded-2xl border border-border-subtle bg-bg-card overflow-hidden card-hover"
              >
                <div className="h-40 bg-bg-elevated flex items-center justify-center text-5xl relative">
                  {screen.image}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-primary/80 text-xs">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        screen.status === "live"
                          ? "bg-success"
                          : "bg-warning"
                      }`}
                    />
                    {screen.status === "live" ? "Live" : "Available"}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors">
                    {screen.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-text-muted mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    {screen.location}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-text-muted">Type:</span>{" "}
                      <span className="text-text-secondary">{screen.type}</span>
                    </div>
                    <div className="font-semibold text-accent">
                      {screen.price}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <div>
                      <span className="text-text-muted">Size:</span>{" "}
                      <span className="text-text-secondary">{screen.size}</span>
                    </div>
                    <div className="text-text-muted">
                      {screen.impressions} views
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ScreenVault */}
      <section className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">
              Why ScreenVault
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built different
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Verified Screens Only",
                desc: "Every screen goes through our proprietary verification pipeline before going live.",
              },
              {
                icon: BarChart3,
                title: "Real-Time Analytics",
                desc: "Proof of play, impression data, and revenue tracking — all in one dashboard.",
              },
              {
                icon: Zap,
                title: "Instant Matching",
                desc: "Our engine pairs the right ad with the right screen. No manual negotiation.",
              },
              {
                icon: DollarSign,
                title: "Transparent Pricing",
                desc: "Dynamic pricing based on time, location, and audience. No hidden fees.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="p-6 rounded-2xl border border-border-subtle bg-bg-card/50 card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="relative p-12 sm:p-16 rounded-3xl border border-border-subtle bg-bg-card overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-purple-500/5" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Your screen is already worth something.
                <br />
                <span className="gradient-text">Let&apos;s prove it.</span>
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
                Join thousands of screen owners turning dead pixels into daily
                revenue.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/list-screen"
                  className="group px-8 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium transition-all duration-200 flex items-center gap-2"
                >
                  List Your Screen Free
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/marketplace"
                  className="px-8 py-3.5 rounded-xl border border-border-subtle hover:border-border-default text-text-secondary hover:text-text-primary font-medium transition-all duration-200"
                >
                  I&apos;m an Advertiser
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
              <Monitor className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-medium">ScreenVault</span>
          </div>
          <p className="text-xs text-text-muted">
            © 2025 ScreenVault. Turning attention into revenue.
          </p>
        </div>
      </footer>
    </main>
  );
}
