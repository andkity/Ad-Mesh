"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  MapPin,
  Search,
  Filter,
  SlidersHorizontal,
  Grid3X3,
  List,
  Eye,
  Star,
  ChevronDown,
  X,
  ArrowLeft,
  ShoppingCart,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const allScreens = [
  {
    id: 1,
    name: "Times Square Digital",
    location: "New York, USA",
    type: "Outdoor Billboard",
    size: '48" LED',
    impressions: "2.4M/mo",
    price: 1200,
    rating: 4.9,
    reviews: 128,
    status: "live",
    image: "🏙️",
    tags: ["Premium", "High Traffic"],
  },
  {
    id: 2,
    name: "Mall of India Atrium",
    location: "Noida, India",
    type: "Indoor Display",
    size: '85" LCD',
    impressions: "890K/mo",
    price: 340,
    rating: 4.7,
    reviews: 89,
    status: "live",
    image: "🏬",
    tags: ["Verified", "Indoor"],
  },
  {
    id: 3,
    name: "Café Connect Wall",
    location: "Mumbai, India",
    type: "Café Screen",
    size: '55" Smart TV',
    impressions: "120K/mo",
    price: 45,
    rating: 4.5,
    reviews: 42,
    status: "live",
    image: "☕",
    tags: ["Budget", "Popular"],
  },
  {
    id: 4,
    name: "Metro Station Hub",
    location: "Delhi, India",
    type: "Transit Display",
    size: '65" OLED',
    impressions: "1.8M/mo",
    price: 780,
    rating: 4.8,
    reviews: 156,
    status: "live",
    image: "🚇",
    tags: ["High Traffic", "Transit"],
  },
  {
    id: 5,
    name: "Gym Flex Screens",
    location: "Bangalore, India",
    type: "Indoor Display",
    size: '43" LED',
    impressions: "65K/mo",
    price: 28,
    rating: 4.3,
    reviews: 23,
    status: "live",
    image: "💪",
    tags: ["Fitness", "Niche"],
  },
  {
    id: 6,
    name: "Airport Terminal 3",
    location: "Chennai, India",
    type: "Airport Display",
    size: '98" Video Wall',
    impressions: "3.1M/mo",
    price: 2100,
    rating: 4.9,
    reviews: 201,
    status: "live",
    image: "✈️",
    tags: ["Premium", "Airport"],
  },
  {
    id: 7,
    name: "Highway Billboard A1",
    location: "Pune, India",
    type: "Outdoor Billboard",
    size: '120" Digital',
    impressions: "4.2M/mo",
    price: 950,
    rating: 4.6,
    reviews: 67,
    status: "live",
    image: "🛣️",
    tags: ["Outdoor", "Highway"],
  },
  {
    id: 8,
    name: "Coworking Lobby Screen",
    location: "Hyderabad, India",
    type: "Indoor Display",
    size: '55" LCD',
    impressions: "45K/mo",
    price: 22,
    rating: 4.4,
    reviews: 18,
    status: "live",
    image: "🏢",
    tags: ["Budget", "Corporate"],
  },
  {
    id: 9,
    name: "Retail Flagship Window",
    location: "Mumbai, India",
    type: "Retail Store",
    size: '75" OLED',
    impressions: "680K/mo",
    price: 520,
    rating: 4.7,
    reviews: 74,
    status: "live",
    image: "🛍️",
    tags: ["Retail", "Premium"],
  },
];

const filterOptions = {
  types: [
    "All",
    "Indoor Display",
    "Outdoor Billboard",
    "Transit Display",
    "Café Screen",
    "Airport Display",
    "Retail Store",
  ],
  priceRanges: [
    "All",
    "Under $50/day",
    "$50-$500/day",
    "$500-$1000/day",
    "$1000+/day",
  ],
  cities: [
    "All Cities",
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Noida",
    "Pune",
    "Hyderabad",
    "New York",
  ],
};

export default function MarketplacePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedType, setSelectedType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 h-16 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-xl flex items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <Monitor className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold tracking-tight hidden sm:inline">
              Marketplace
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-border-subtle">
            <Search className="w-3.5 h-3.5 text-text-muted" />
            <input
              type="text"
              placeholder="Search screens, locations..."
              className="bg-transparent text-sm outline-none w-48 sm:w-64 text-text-primary placeholder:text-text-muted"
            />
          </div>
          <button
            className="relative p-2 rounded-lg hover:bg-bg-card border border-border-subtle transition-colors"
            title="Cart"
          >
            <ShoppingCart className="w-4 h-4 text-text-secondary" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-[10px] text-white flex items-center justify-center font-medium">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Explore Screens</h1>
          <p className="text-text-secondary">
            {allScreens.length} screens available across{" "}
            {filterOptions.cities.length - 1} cities
          </p>
        </motion.div>

        {/* Type Quick Filters */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={1}
          className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide"
        >
          {filterOptions.types.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                selectedType === type
                  ? "bg-accent text-white font-medium"
                  : "bg-bg-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default"
              }`}
            >
              {type}
            </button>
          ))}
        </motion.div>

        {/* Controls */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={2}
          className="flex items-center justify-between mb-6"
        >
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-all ${
              showFilters
                ? "border-accent bg-accent/10 text-accent"
                : "border-border-subtle bg-bg-card text-text-secondary hover:text-text-primary"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border-subtle bg-bg-card text-sm text-text-secondary">
              Sort by: Relevance
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="flex border border-border-subtle rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 transition-colors ${
                  viewMode === "grid"
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 transition-colors ${
                  viewMode === "list"
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Expanded Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-5 rounded-2xl border border-border-subtle bg-bg-card/50"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-1 rounded hover:bg-bg-elevated"
              >
                <X className="w-3.5 h-3.5 text-text-muted" />
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  City
                </label>
                <select className="w-full px-3 py-2 rounded-lg bg-bg-elevated border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                  {filterOptions.cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Price Range
                </label>
                <select className="w-full px-3 py-2 rounded-lg bg-bg-elevated border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                  {filterOptions.priceRanges.map((pr) => (
                    <option key={pr}>{pr}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Min Rating
                </label>
                <select className="w-full px-3 py-2 rounded-lg bg-bg-elevated border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                  <option>Any</option>
                  <option>4.0+</option>
                  <option>4.5+</option>
                  <option>4.8+</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen Grid */}
        <div
          className={
            viewMode === "grid"
              ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
              : "space-y-4"
          }
        >
          {allScreens.map((screen, i) => (
            <motion.div
              key={screen.id}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={i + 3}
              className={`group rounded-2xl border border-border-subtle bg-bg-card overflow-hidden card-hover ${
                viewMode === "list" ? "flex" : ""
              }`}
            >
              <div
                className={`bg-bg-elevated flex items-center justify-center text-5xl relative ${
                  viewMode === "list" ? "w-40 shrink-0" : "h-44"
                }`}
              >
                {screen.image}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {screen.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-bg-primary/80 text-[10px] font-medium text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() =>
                    setWishlist((prev) =>
                      prev.includes(screen.id)
                        ? prev.filter((id) => id !== screen.id)
                        : [...prev, screen.id]
                    )
                  }
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-bg-primary/80 hover:bg-bg-primary transition-colors"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      wishlist.includes(screen.id)
                        ? "text-red-400 fill-red-400"
                        : "text-text-muted"
                    }`}
                  />
                </button>
              </div>
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold group-hover:text-accent transition-colors">
                    {screen.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-warning shrink-0 ml-2">
                    <Star className="w-3 h-3 fill-warning" />
                    {screen.rating}
                    <span className="text-text-muted">
                      ({screen.reviews})
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-text-muted mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  {screen.location}
                </div>
                <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                  <span>{screen.type}</span>
                  <span>•</span>
                  <span>{screen.size}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {screen.impressions}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-accent">
                      ${screen.price}
                    </span>
                    <span className="text-xs text-text-muted">/day</span>
                  </div>
                  <button
                    onClick={() =>
                      setCart((prev) =>
                        prev.includes(screen.id)
                          ? prev.filter((id) => id !== screen.id)
                          : [...prev, screen.id]
                      )
                    }
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      cart.includes(screen.id)
                        ? "bg-success/10 text-success border border-success/30"
                        : "bg-accent hover:bg-accent-hover text-white"
                    }`}
                  >
                    {cart.includes(screen.id) ? "Added ✓" : "Book Screen"}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 rounded-xl border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default transition-all text-sm font-medium">
            Load More Screens
          </button>
        </div>
      </div>
    </div>
  );
}
