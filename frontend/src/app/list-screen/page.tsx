"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  MapPin,
  Upload,
  Image,
  Info,
  ChevronRight,
  Check,
  ArrowLeft,
  Wifi,
  Clock,
  Users,
  DollarSign,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const steps = [
  { id: 1, label: "Screen Details" },
  { id: 2, label: "Location & Audience" },
  { id: 3, label: "Availability" },
  { id: 4, label: "Review" },
];

const screenTypes = [
  { id: "indoor", label: "Indoor Display", icon: "🏬", desc: "Malls, offices, lobbies" },
  { id: "outdoor", label: "Outdoor Billboard", icon: "🏙️", desc: "Streets, highways, rooftops" },
  { id: "transit", label: "Transit Screen", icon: "🚇", desc: "Metro, bus, airport" },
  { id: "cafe", label: "Café / Restaurant", icon: "☕", desc: "Dining, cafes, bars" },
  { id: "gym", label: "Gym / Fitness", icon: "💪", desc: "Gyms, sports venues" },
  { id: "retail", label: "Retail Store", icon: "🛍️", desc: "Shops, showrooms" },
];

export default function ListScreenPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 h-16 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-xl flex items-center px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
        <div className="flex items-center gap-2 mx-auto">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
            <Monitor className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-semibold tracking-tight">List Your Screen</span>
        </div>
        <div className="w-16" />
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Progress */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, i) => (
              <div key={step.id} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                      currentStep > step.id
                        ? "bg-success text-white"
                        : currentStep === step.id
                        ? "bg-accent text-white"
                        : "bg-bg-card border border-border-subtle text-text-muted"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`hidden sm:block text-sm ${
                      currentStep === step.id
                        ? "text-text-primary font-medium"
                        : "text-text-muted"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`w-8 sm:w-16 h-px mx-3 ${
                      currentStep > step.id ? "bg-success" : "bg-border-subtle"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Step 1: Screen Details */}
        {currentStep === 1 && (
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
            >
              <h2 className="text-2xl font-bold mb-2">
                Tell us about your screen
              </h2>
              <p className="text-text-secondary">
                Basic details help advertisers find and evaluate your screen.
              </p>
            </motion.div>

            {/* Screen Type */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              <label className="block text-sm font-medium mb-3">
                Screen Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {screenTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      selectedType === type.id
                        ? "border-accent bg-accent/5"
                        : "border-border-subtle bg-bg-card/50 hover:border-border-default"
                    }`}
                  >
                    <div className="text-2xl mb-2">{type.icon}</div>
                    <div className="text-sm font-medium">{type.label}</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {type.desc}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Screen Name */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-medium mb-2">
                  Screen Name
                </label>
                <input
                  type="text"
                  placeholder='e.g. "Mall of India Atrium Display"'
                  className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-muted"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Screen Size
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                    <option>Select size</option>
                    <option>32&quot; - 43&quot;</option>
                    <option>43&quot; - 55&quot;</option>
                    <option>55&quot; - 75&quot;</option>
                    <option>75&quot; - 98&quot;</option>
                    <option>98&quot;+ / Video Wall</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Resolution
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                    <option>Select resolution</option>
                    <option>HD (1280×720)</option>
                    <option>Full HD (1920×1080)</option>
                    <option>4K (3840×2160)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe your screen location, foot traffic, and audience type..."
                  className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-muted resize-none"
                />
              </div>
            </motion.div>

            {/* Photo Upload */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={4}
            >
              <label className="block text-sm font-medium mb-2">
                Photos
              </label>
              <div className="border-2 border-dashed border-border-subtle rounded-xl p-8 text-center hover:border-accent/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-text-muted mx-auto mb-3" />
                <p className="text-sm text-text-secondary mb-1">
                  Drag & drop photos or{" "}
                  <span className="text-accent">browse</span>
                </p>
                <p className="text-xs text-text-muted">
                  PNG, JPG up to 10MB. At least 2 photos recommended.
                </p>
              </div>
              <div className="flex gap-3 mt-3">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="w-20 h-20 rounded-lg bg-bg-card border border-border-subtle flex items-center justify-center"
                  >
                    <Image className="w-5 h-5 text-text-muted" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Connectivity */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={5}
            >
              <label className="block text-sm font-medium mb-3">
                Connectivity
              </label>
              <div className="flex flex-wrap gap-3">
                {["WiFi", "Ethernet", "4G/LTE", "USB Playback"].map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border-subtle bg-bg-card/50 cursor-pointer hover:border-border-default transition-colors"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-border-subtle accent-accent"
                    />
                    <span className="text-sm text-text-secondary">{opt}</span>
                  </label>
                ))}
              </div>
            </motion.div>

            {/* Info Banner */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={6}
              className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/20"
            >
              <Info className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-accent">
                  Verification Required
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  After submission, our team will verify your screen within 24
                  hours before it goes live on the marketplace.
                </p>
              </div>
            </motion.div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
              <Link
                href="/"
                className="text-sm text-text-muted hover:text-text-primary transition-colors"
              >
                Cancel
              </Link>
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-all flex items-center gap-2"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Location & Audience */}
        {currentStep === 2 && (
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
            >
              <h2 className="text-2xl font-bold mb-2">
                Location & Audience
              </h2>
              <p className="text-text-secondary">
                Help advertisers understand who sees your screen.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai"
                    className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-muted"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Pincode / ZIP
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 400001"
                    className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-muted"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Address
                </label>
                <textarea
                  rows={2}
                  placeholder="Street address, landmark..."
                  className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-text-muted resize-none"
                />
              </div>

              {/* Map placeholder */}
              <div className="h-48 rounded-xl bg-bg-card border border-border-subtle flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-text-muted mx-auto mb-2" />
                  <p className="text-sm text-text-muted">
                    Pin your screen location on the map
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              <h3 className="text-lg font-semibold mb-4">
                Audience Estimates
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border-subtle bg-bg-card/50">
                  <Users className="w-5 h-5 text-accent mb-2" />
                  <label className="block text-xs text-text-muted mb-1">
                    Daily Foot Traffic
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 5000"
                    className="w-full bg-transparent text-lg font-bold outline-none placeholder:text-text-muted/40"
                  />
                </div>
                <div className="p-4 rounded-xl border border-border-subtle bg-bg-card/50">
                  <Clock className="w-5 h-5 text-accent mb-2" />
                  <label className="block text-xs text-text-muted mb-1">
                    Avg. Dwell Time
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 15 min"
                    className="w-full bg-transparent text-lg font-bold outline-none placeholder:text-text-muted/40"
                  />
                </div>
                <div className="p-4 rounded-xl border border-border-subtle bg-bg-card/50">
                  <Eye className="w-5 h-5 text-accent mb-2" />
                  <label className="block text-xs text-text-muted mb-1">
                    Est. Monthly Views
                  </label>
                  <input
                    type="text"
                    placeholder="Auto-calculated"
                    disabled
                    className="w-full bg-transparent text-lg font-bold outline-none text-text-muted"
                  />
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-between pt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-all flex items-center gap-2"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Availability */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
            >
              <h2 className="text-2xl font-bold mb-2">Availability</h2>
              <p className="text-text-secondary">
                Set when your screen is available for ads.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
            >
              <label className="block text-sm font-medium mb-3">
                Operating Hours
              </label>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-text-muted mb-1">
                    Start
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                    <option>6:00 AM</option>
                    <option>7:00 AM</option>
                    <option>8:00 AM</option>
                    <option>9:00 AM</option>
                    <option>10:00 AM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-text-muted mb-1">
                    End
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-bg-card border border-border-subtle text-sm focus:border-accent focus:outline-none appearance-none cursor-pointer text-text-secondary">
                    <option>10:00 PM</option>
                    <option>11:00 PM</option>
                    <option>12:00 AM</option>
                    <option>Always On</option>
                  </select>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              <label className="block text-sm font-medium mb-3">
                Available Days
              </label>
              <div className="flex flex-wrap gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day) => (
                    <button
                      key={day}
                      className="px-4 py-2 rounded-lg border border-accent bg-accent/10 text-accent text-sm font-medium"
                    >
                      {day}
                    </button>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
              className="p-5 rounded-xl border border-border-subtle bg-bg-card/50"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm font-medium">Smart Pricing</p>
                  <p className="text-xs text-text-muted mt-1">
                    Let our engine optimize your rate based on demand, time, and
                    location.
                  </p>
                </div>
                <div className="w-10 h-6 rounded-full bg-accent flex items-center justify-end p-0.5 cursor-pointer">
                  <div className="w-5 h-5 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/5 border border-accent/10">
                <DollarSign className="w-4 h-4 text-accent" />
                <p className="text-xs text-text-secondary">
                  <span className="text-accent font-medium">Recommended:</span>{" "}
                  Smart-priced screens earn 40% more on average.
                </p>
              </div>
            </motion.div>

            <div className="flex items-center justify-between pt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-all flex items-center gap-2"
              >
                Review Listing
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
            >
              <h2 className="text-2xl font-bold mb-2">Review Your Listing</h2>
              <p className="text-text-secondary">
                Make sure everything looks good before submitting.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="p-6 rounded-2xl border border-border-subtle bg-bg-card/50 space-y-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-bg-elevated flex items-center justify-center text-3xl">
                  ☕
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    Café Connect Wall Display
                  </h3>
                  <p className="text-sm text-text-muted flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Mumbai, India — 400001
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border-subtle">
                <div>
                  <p className="text-xs text-text-muted mb-1">Screen Type</p>
                  <p className="text-sm font-medium">Café / Restaurant</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Size</p>
                  <p className="text-sm font-medium">55&quot; Smart TV</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Resolution</p>
                  <p className="text-sm font-medium">Full HD (1920×1080)</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border-subtle">
                <div>
                  <p className="text-xs text-text-muted mb-1">Daily Traffic</p>
                  <p className="text-sm font-medium">~5,000</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Operating Hours</p>
                  <p className="text-sm font-medium">8 AM – 11 PM</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Pricing</p>
                  <p className="text-sm font-medium text-accent">
                    Smart Pricing Enabled
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-center gap-2">
                <Wifi className="w-4 h-4 text-success" />
                <span className="text-sm text-text-secondary">
                  WiFi + Ethernet connected
                </span>
              </div>
            </motion.div>

            <div className="flex items-center justify-between pt-4">
              <button
                onClick={() => setCurrentStep(3)}
                className="text-sm text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Edit Details
              </button>
              <button className="px-8 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium transition-all flex items-center gap-2 glow">
                <Check className="w-4 h-4" />
                Submit for Verification
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
