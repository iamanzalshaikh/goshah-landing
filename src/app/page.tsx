import { ScrollTopFab } from "@/components/ScrollTopFab";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { HeroStats } from "@/components/HeroStats";
import {
  ArrowRight,
  CalendarDays,
  Car,
  CarFront,
  CheckCircle2,
  ChevronRight,
  Diamond,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  PhoneCall,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";

function VerifiedPill() {
  return (
    <div className="flex items-center gap-1 rounded border border-green-100 bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
      <CheckCircle2 className="h-3.5 w-3.5" />
      <span>Verified</span>
    </div>
  );
}

function QuoteIcon() {
  return <span className="text-6xl font-serif text-accent-gold/30">“</span>;
}

function EyeIcon() {
  return <span className="text-lg font-semibold">👁️</span>;
}

const fleetCars = [
  {
    id: "baleno",
    badge: "Top Choice",
    badgeColor: "bg-primary",
    name: "Maruti Baleno Alpha",
    subtitle: "Premium Hatchback • Automatic",
    price: "₹2,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMr34Vpx0gg2zN2VRbwAxMoL9TYpK8RYjEtzL25L0QiD4t0MeCm9GbkFcQ8R0NOJ0HNSDYI55ft5JGdjoEKE2lr8NysoO9rx9vDyepRiL8KcW86qQ-F1hBlDDjJGziD-kSP9pA8XEqlwS32QN09HH534w79bkFsPSwHh6aZ4mWJ8uG3KN469NM4WWe54xYvBx2jcmSOmHkQMIJneP7MqqLXr4ZtaAnntYx9foHmEpPVxN2AjlLVw-LjLH6nvlnHgJ9_4c2KIHtPQ",
    highlights: [
      { icon: Users, label: "5 Seater" },
      { icon: ShieldCheck, label: "6 Airbags" },
      { icon: Car, label: "360° Camera" },
      { icon: Zap, label: "Heads-up Display" },
    ],
  },
  {
    id: "ertiga",
    badge: "Family Favorite",
    badgeColor: "bg-emerald-600",
    name: "Maruti Ertiga Zxi+",
    subtitle: "Luxury MUV • Automatic",
    price: "₹3,500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbAF22LJadk3iNm8VYY3IfVd1kh7awn9rRhzJ2BtoYFH3e-ej-ODFuUmNVVmF_hXyg6DpMo3CFU7-4-32KXNpD9amkeIlfI9Fxwc5aCSztuG5rySmCSwAk2Xao-3s8aNXAtck3EVSXRUgmJf9hJo4lKNF4AqDM3JmZs1qyMVOWJqv5viBKRb_tb3WxhuPWAM4IHQdX3Tmyw_Rj340t4EDZrZbnfZg6w6J041ZEWat5nVyRN4ZKeuTNw0ogJSWcR8rjhinJfGGHiA",
    highlights: [
      { icon: Users, label: "7 Comfortable Seats" },
      { icon: Zap, label: "Rear AC Vents" },
      { icon: Car, label: "Spacious Boot" },
      { icon: CheckCircle2, label: "Reclining Seats" },
    ],
  },
];

const featureCards = [
  {
    id: "pricing",
    title: "Transparent Pricing",
    description:
      "No hidden charges or last-minute surprises. The price you see is exactly what you pay, for complete peace of mind.",
    icon: Zap,
  },
  {
    id: "fleet",
    title: "Premium Fleet",
    description:
      "Meticulously maintained, sanitized vehicles with premium amenities so every drive feels business-class.",
    icon: CarFront,
  },
  {
    id: "booking",
    title: "Instant Booking",
    description:
      "Skip long forms. Confirm your ride in minutes via WhatsApp with real-time support from our team.",
    icon: MessageCircle,
  },
  {
    id: "doorstep",
    title: "Doorstep Delivery",
    description:
      "Pick up from our hub or have your car delivered to your home, office, or hotel across Mumbai & Kalyan.",
    icon: MapPin,
  },
  {
    id: "support",
    title: "24/7 Assistance",
    description:
      "Round-the-clock roadside and customer support so you’re never alone on the road—day or night.",
    icon: Headphones,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background-light font-display text-primary antialiased dark:bg-background-dark dark:text-white">
      {/* Premium Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-nav border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex cursor-pointer items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Diamond className="h-5 w-5" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-primary">
                GoShah
              </span>
            </div>
            {/* Desktop Menu */}
            <div className="hidden items-center space-x-8 md:flex">
              <a
                href="#top"
                className="font-medium text-primary/80 transition-colors hover:text-primary"
              >
                Home
              </a>
              <a
                href="#fleet"
                className="font-medium text-primary/80 transition-colors hover:text-primary"
              >
                Our Fleet
              </a>
              <a
                href="#services"
                className="font-medium text-primary/80 transition-colors hover:text-primary"
              >
                Services
              </a>
              <a
                href="#about"
                className="font-medium text-primary/80 transition-colors hover:text-primary"
              >
                About Us
              </a>
            </div>
            {/* CTA + Mobile menu */}
            <div className="flex items-center gap-3">
              <div className="hidden md:inline-flex">
                <ThemeToggle />
              </div>
              <a
                href="https://wa.me/917208340169"
                className="hidden transform items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-whatsapp-dark md:flex"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Now</span>
              </a>
              <button className="p-2 text-primary md:hidden">
                <span className="sr-only">Open menu</span>
                <div className="flex h-6 w-6 flex-col justify-between">
                  <span className="h-[2px] w-full rounded-full bg-primary" />
                  <span className="h-[2px] w-full rounded-full bg-primary" />
                  <span className="h-[2px] w-full rounded-full bg-primary" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Premium Hero */}
        <section
          id="top"
          className="relative flex min-h-[600px] items-center justify-center overflow-hidden pb-28"
        >
          {/* Background image + overlays */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Hk3UGnhKRX951FIA2FhJHBj642yR7bA8BOn9jSFKVtX-vF3hIaagoSEQyJdJ4Kk9YnudT8E3OUqP4_PWS6DAxFNR2xSf-6fdsI1WJXXiE6fboeSh6yHoHjpnc5UWp1-7plaqFHhF7PtQiq02JvubyGNUYBfR62u8fWd-P11eS6DBr8Iz0NG5D9wJ3S6EMYx0vkNoEKpcNVuL29w1YwtukQpvZvfDitn3bJuZTSc8redmvos8Efta8ZJvGe5GQv4wAB-ZLpHhqg"
              alt="Luxury Car Background"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/20" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 text-center sm:px-6 lg:px-8">
            <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-white drop-shadow-lg animate-fade-in-up md:text-5xl lg:text-7xl">
              Experience Luxury
              <br className="hidden md:block" /> at Every Mile
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg font-light text-gray-200 md:text-xl">
              Premium car rentals in Mumbai &amp; Kalyan. Transparent pricing,
              zero hidden fees, and chauffeur-driven excellence.
            </p>
            <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://wa.me/917208340169"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-whatsapp-dark hover:shadow-xl sm:w-auto"
              >
                <CalendarDays className="h-5 w-5" />
                Reserve Your Ride
          </a>
          <a
                href="#fleet"
                className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white hover:text-primary sm:w-auto"
              >
                <CarFront className="h-5 w-5" />
                View Premium Fleet
              </a>
            </div>
          </div>

          {/* Stats bar with running numbers */}
          <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-white/5 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <HeroStats
                stats={[
                  { label: "Premium Vehicles", value: 4, suffix: "+" },
                  { label: "Happy Customers", value: 500, suffix: "+" },
                  { label: "Average Rating", value: 4.9 },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Seamless booking process */}
        <section className="relative overflow-hidden bg-white py-20 dark:bg-background-dark">
          {/* Background decorative pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-5 dark:opacity-10"
            style={{
              backgroundImage: "radial-gradient(#1fc140 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary dark:text-white md:text-4xl">
                Seamless Booking Process
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 md:text-base">
                Get on the road in 4 simple steps.
              </p>
            </div>

            <div className="relative">
              {/* Connecting line (desktop) */}
              <div className="pointer-events-none absolute left-0 top-1/2 hidden h-1 w-full -translate-y-1/2 bg-slate-100 dark:bg-slate-700 md:block">
                <div className="h-full w-3/4 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
              </div>

              <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-4">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-100 bg-white shadow-lg transition-colors duration-300 dark:border-slate-700 dark:bg-background-dark">
                    <Search className="h-8 w-8 text-primary" />
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-sm font-bold text-white dark:border-background-dark">
                      1
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                    Search
                  </h3>
                  <p className="px-4 text-sm text-slate-500 dark:text-slate-400">
                    Browse our fleet and check availability for your dates.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-100 bg-white shadow-lg transition-colors duration-300 dark:border-slate-700 dark:bg-background-dark">
                    <CarFront className="h-8 w-8 text-primary" />
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-sm font-bold text-white dark:border-background-dark">
                      2
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                    Choose
                  </h3>
                  <p className="px-4 text-sm text-slate-500 dark:text-slate-400">
                    Select the perfect vehicle that suits your travel needs.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-100 bg-white shadow-lg transition-colors duration-300 dark:border-slate-700 dark:bg-background-dark">
                    <MessageCircle className="h-8 w-8 text-primary" />
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-sm font-bold text-white dark:border-background-dark">
                      3
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                    Confirm
                  </h3>
                  <p className="px-4 text-sm text-slate-500 dark:text-slate-400">
                    Send us a message on WhatsApp to instantly lock your booking.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-100 bg-white shadow-lg transition-colors duration-300 dark:border-slate-700 dark:bg-background-dark">
                    <Car className="h-8 w-8 text-primary" />
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-sm font-bold text-white dark:border-background-dark">
                      4
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                    Pick Up
                  </h3>
                  <p className="px-4 text-sm text-slate-500 dark:text-slate-400">
                    Pick up your sanitized car or get it delivered to your
                    doorstep.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust indicators */}
        <section className="border-b border-gray-100 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="group flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-bold text-primary">Verified Customers</h3>
                <p className="text-sm text-gray-500">
                  Identity checked for safety
                </p>
              </div>
              <div className="group flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-bold text-primary">Top Rated Service</h3>
                <p className="text-sm text-gray-500">
                  Consistent 5-star reviews
                </p>
              </div>
              <div className="group flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-bold text-primary">24/7 Support</h3>
                <p className="text-sm text-gray-500">
                  Always here when you need us
                </p>
              </div>
              <div className="group flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-bold text-primary">Fully Insured</h3>
                <p className="text-sm text-gray-500">
                  Comprehensive coverage
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium features - running row */}
        <section
          id="services"
          className="bg-background-light py-20 dark:bg-background-dark"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="mb-2 block text-sm font-semibold uppercase tracking-wide text-teal-accent">
                Why Choose Us
              </span>
              <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-4xl">
                Why GoShah Stands Apart
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-gray-600 dark:text-gray-300 md:text-base">
                A premium experience built on honest pricing, meticulous cars, and
                service that moves at your speed.
              </p>
            </div>

            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-background-light to-transparent dark:from-background-dark" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background-light to-transparent dark:from-background-dark" />

              <div className="marquee-track gap-6">
                {[...featureCards, ...featureCards].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <article
                      key={`${card.id}-${idx}`}
                      className={`flex min-w-[260px] max-w-sm flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-1 dark:border-gray-700 dark:bg-gray-900 md:min-w-[300px] ${
                        idx % 2 === 0 ? "mt-2" : "-mt-2"
                      }`}
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-accent/10">
                        <Icon className="h-6 w-6 text-teal-accent" />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-primary dark:text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        {card.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Fleet + pricing sections from second HTML */}
        {/* Header */}
        <section className="w-full bg-white py-16 px-4 text-center dark:bg-background-dark/50 md:px-8">
          <div className="mx-auto max-w-4xl">
            <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-primary/70 dark:text-gray-400">
              Premium Car Rental in Mumbai &amp; Kalyan
            </span>
            <h2 className="mb-6 text-3xl font-bold text-primary dark:text-white md:text-5xl">
              Experience the Luxury of Choice
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              Select from our meticulously maintained fleet. Whether it&apos;s a
              city drive or a family getaway, we have the perfect ride for you.
            </p>
          </div>
        </section>

        {/* Fleet showcase */}
        <section id="fleet" className="w-full scroll-mt-24 pb-20 px-4 md:px-8">
          <div className="mx-auto max-w-6xl space-y-12">
            {fleetCars.map((carData, idx) => {
              const ImageFirst = idx % 2 === 0;
              const CardHighlights = (
                <div className="mb-8 grid grid-cols-2 gap-x-2 gap-y-4">
                  {carData.highlights.map((h) => {
                    const Icon = h.icon;
                    return (
                      <div
                        key={`${carData.id}-${h.label}`}
                        className="flex items-center text-gray-700 dark:text-gray-300"
                      >
                        <Icon className="mr-2 h-5 w-5 text-primary/60 dark:text-primary/80" />
                        <span className="text-sm font-medium">{h.label}</span>
                      </div>
                    );
                  })}
                </div>
              );

              const ImageBlock = (
                <div
                  className={`relative flex w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-8 dark:from-gray-800 dark:to-gray-900 md:w-1/2`}
                >
                  <div className="absolute left-4 top-4 z-10">
                    <span
                      className={`rounded-full ${carData.badgeColor} px-3 py-1 text-xs font-bold uppercase tracking-wide text-white`}
                    >
                      {carData.badge}
                    </span>
                  </div>
                  <img
                    src={carData.image}
                    alt={carData.name}
                    className="relative z-10 h-64 w-full transform object-contain object-center transition-transform duration-500 hover:scale-105 md:h-80"
                  />
                  <div className="absolute bottom-0 h-1/2 w-full bg-gradient-to-t from-black/5 to-transparent" />
                </div>
              );

              const ContentBlock = (
                <div className="flex w-full flex-col justify-center p-8 md:w-1/2 md:p-10">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="mb-1 text-2xl font-bold text-primary dark:text-white">
                        {carData.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {carData.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-3xl font-bold text-primary dark:text-white">
                        {carData.price}
                      </span>
                      <span className="text-xs uppercase tracking-wide text-gray-400">
                        per day
                      </span>
                    </div>
                  </div>
                  <hr className="my-6 border-gray-100 dark:border-gray-800" />
                  {CardHighlights}
                  <div className="mt-auto">
                    <button className="group flex w-full items-center justify-center rounded-lg bg-primary py-4 px-6 text-sm font-medium text-white transition-colors hover:bg-primary/90">
                      <MessageCircle className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                      Book {carData.name.split(" ")[1]} via WhatsApp
                    </button>
                    <p className="mt-3 flex items-center justify-center gap-1 text-center text-xs text-gray-400">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      Zero hidden fees
                    </p>
                  </div>
                </div>
              );

              return (
                <div
                  key={carData.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl transition-transform duration-300 hover:scale-[1.01] dark:border-gray-800 dark:bg-gray-900 md:flex-row"
                >
                  {ImageFirst ? (
                    <>
                      {ImageBlock}
                      {ContentBlock}
                    </>
                  ) : (
                    <>
                      {ContentBlock}
                      {ImageBlock}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing comparison */}
        <section className="w-full bg-primary py-20 text-white">
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                Transparent Pricing Plans
              </h2>
              <p className="text-blue-200/80">
                Rent longer, save more. No deposit required for verified
                profiles.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 bg-black/20 text-xs uppercase tracking-wider text-blue-200">
                      <th className="p-6 font-semibold">Duration</th>
                      <th className="p-6 font-semibold">Baleno Alpha</th>
                      <th className="p-6 font-semibold">Ertiga Zxi+</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm md:text-base">
                    <tr className="transition-colors hover:bg-white/5">
                      <td className="p-6 font-medium text-white">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-5 w-5 text-blue-300" />
                          Daily (24 hrs)
                        </div>
                      </td>
                      <td className="p-6 text-gray-300">₹2,000</td>
                      <td className="p-6 text-gray-300">₹3,500</td>
                    </tr>
                    <tr className="bg-white/[0.02] transition-colors hover:bg-white/5">
                      <td className="p-6 font-medium text-white">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-5 w-5 text-blue-300" />
                          Weekly (7 Days)
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white">
                            ₹12,600
                          </span>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                            Save 10%
                          </span>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white">
                            ₹22,050
                          </span>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                            Save 10%
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr className="transition-colors hover:bg-white/5">
                      <td className="p-6 font-medium text-white">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-5 w-5 text-blue-300" />
                          Monthly (30 Days)
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white">
                            ₹48,000
                          </span>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                            Save 20%
                          </span>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white">
                            ₹84,000
                          </span>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                            Save 20%
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="border-t border-white/10 bg-black/20 p-4 text-center text-xs text-blue-200/60">
                * Fuel is excluded. Rates include basic insurance coverage.
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials - running carousel */}
        <TestimonialsCarousel />

        {/* About + values */}
        <section
          id="about"
          className="bg-white py-24 dark:bg-background-dark"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-16 lg:flex-row">
              <div className="lg:w-1/2">
                <h2 className="mb-6 text-4xl font-bold leading-tight text-primary dark:text-white lg:text-5xl">
                  Meet GoShah <br />
                  <span className="text-accent-gold">Driving Excellence.</span>
                </h2>
                <div className="mb-8 h-1 w-20 bg-primary dark:bg-white" />
                <p className="mb-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                  Founded with a vision to redefine luxury mobility in Mumbai
                  and Kalyan, GoShah isn&apos;t just a car rental service; it&apos;s
                  a promise of reliability. We understand that your journey is
                  as important as your destination.
                </p>
                <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                  Whether it&apos;s a corporate delegation, a grand wedding entry,
                  or a simple airport transfer, our fleet of premium vehicles and
                  professionally trained chauffeurs ensure you arrive in style
                  and comfort.
                </p>
                <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJwPGVbzbXfcaJq64vYTl0JD3ehqsVlUDLgbFGk3UvDq_EJzViTUgHlnrdIrEvXnuAfuFovLiNh_ZSnzb6c9MgkXBPVuGzBa_DXBdvbwzIQ7Ro7G3Y7lGYqhJH2hN7OUcjrJ1AtdF9kBriWEJhX2JXWXgMGWLw1hpU1btg6hGzOekDC5OTUqZ0394ShDKd--FI7dTPhPvEiX-U060LYc45AT_lQGORwIJVfNXM5isTpUgZTvGOiH8Sl7WJWayi8qq-yWutBQZTmQ"
                    alt="Hands on a luxury car steering wheel"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center bg-gradient-to-r from-primary/80 to-transparent p-8">
                    <div className="text-white">
                      <p className="text-3xl font-bold">1000+</p>
                      <p className="opacity-90">Premium Rides Completed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="group rounded-xl border-l-4 border-primary bg-background-light p-8 transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                      Unmatched Reliability
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Punctuality is our virtue. We value your time as much as
                      you do, guaranteeing on-time pickups every time.
                    </p>
                  </div>
                  <div className="group rounded-xl border-l-4 border-accent-gold bg-background-light p-8 transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-gold/10 text-accent-gold transition-colors group-hover:bg-accent-gold group-hover:text-white">
                      <Diamond className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                      Premium Quality
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Our fleet consists of top-tier, rigorously maintained
                      vehicles to ensure a smooth, luxurious ride.
                    </p>
                  </div>
                  <div className="group rounded-xl border-l-4 border-accent-gold bg-background-light p-8 transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-gold/10 text-accent-gold transition-colors group-hover:bg-accent-gold group-hover:text-white">
                      <EyeIcon />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                      Total Transparency
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      No hidden costs. What you see is what you pay. We believe
                      in building trust through honesty.
                    </p>
                  </div>
                  <div className="group rounded-xl border-l-4 border-primary bg-background-light p-8 transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Headphones className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                      Stellar Service
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Our support team and chauffeurs are dedicated to providing
                      a courteous and helpful experience 24/7.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA banner */}
        <section className="relative overflow-hidden bg-primary py-20">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary-light to-transparent opacity-30" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent-gold opacity-10 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Ready to Drive in Style?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100 md:text-xl">
              Reserve your luxury vehicle in under 2 minutes. Experience the
              GoShah standard of travel today.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="flex items-center gap-2 rounded-lg bg-whatsapp-green py-4 px-8 text-lg font-bold text-white shadow-lg shadow-green-900/20 transition-all hover:scale-105 hover:bg-green-600">
                <MessageCircle className="h-5 w-5" />
                Book via WhatsApp
              </button>
              <button className="flex items-center gap-2 rounded-lg border-2 border-white/20 py-4 px-8 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                <ArrowRight className="h-4 w-4" />
                View Fleet Details
              </button>
            </div>
            <p className="mt-6 text-sm text-blue-200/60">
              No credit card required for inquiry.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-background-light -mt-10 py-24 dark:bg-background-dark">
          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="transform rounded-xl border-t-4 border-whatsapp-green bg-white p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 transition-transform group-hover:scale-110 dark:bg-green-900/20">
                  <MessageCircle className="h-8 w-8 text-whatsapp-green" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                  WhatsApp Us
                </h3>
                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                  Instant quotes &amp; fastest booking confirmation.
                </p>
                <a
                  href="https://wa.me/917208340169"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-whatsapp-green/10 px-4 py-3 font-semibold text-whatsapp-green transition-colors hover:bg-whatsapp-green hover:text-white"
                >
                  Start Chat
                </a>
              </div>

              <div className="transform rounded-xl border-t-4 border-primary bg-white p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-transform group-hover:scale-110 dark:bg-primary/30">
                  <PhoneCall className="h-8 w-8 text-primary dark:text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                  Call Support
                </h3>
                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                  Speak directly to our booking agents 24/7.
                </p>
                <a
                  href="tel:+919876543210"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-primary/10 px-4 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white dark:text-white"
                >
                  +91 98765 43210
                </a>
              </div>

              <div className="transform rounded-xl border-t-4 border-accent-gold bg-white p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent-gold/10 transition-transform group-hover:scale-110 dark:bg-accent-gold/20">
                  <Mail className="h-8 w-8 text-accent-gold" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-primary dark:text-white">
                  Email Inquiry
                </h3>
                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                  For corporate tie-ups and long-term rentals.
                </p>
                <a
                  href="mailto:bookings@goshah.com"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-accent-gold/10 px-4 py-3 font-semibold text-accent-gold transition-colors hover:bg-accent-gold hover:text-white"
                >
                  bookings@goshah.com
          </a>
        </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t-4 border-accent-gold bg-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <Car className="h-6 w-6 text-accent-gold" />
                </div>
                <span className="text-2xl font-bold tracking-tight">GoShah</span>
              </div>
              <p className="text-sm leading-relaxed text-blue-200">
                Redefining luxury car rentals in Mumbai &amp; Kalyan.
                Transparency, Quality, and Reliability in every mile.
              </p>
              <div className="flex space-x-4">
                <a className="flex h-8 w-8 items-center justify-center rounded bg-white/10 transition-colors hover:bg-accent-gold hover:text-primary">
                  <i className="material-icons text-sm">facebook</i>
                </a>
                <a className="flex h-8 w-8 items-center justify-center rounded bg-white/10 transition-colors hover:bg-accent-gold hover:text-primary">
                  <i className="material-icons text-sm">photo_camera</i>
                </a>
                <a className="flex h-8 w-8 items-center justify-center rounded bg-white/10 transition-colors hover:bg-accent-gold hover:text-primary">
                  <i className="material-icons text-sm">alternate_email</i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-6 text-lg font-bold text-accent-gold">
                Explore
              </h4>
              <ul className="space-y-4 text-sm text-blue-200">
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-white">
                    <ChevronRight className="h-3 w-3" />
                    Our Fleet
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-white">
                    <ChevronRight className="h-3 w-3" />
                    Corporate Services
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-white">
                    <ChevronRight className="h-3 w-3" />
                    Wedding Rentals
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2 transition-colors hover:text-white">
                    <ChevronRight className="h-3 w-3" />
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-lg font-bold text-accent-gold">
                Service Areas
              </h4>
              <ul className="space-y-4 text-sm text-blue-200">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4" />
                  <span>Mumbai Central &amp; Suburbs</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4" />
                  <span>Kalyan &amp; Dombivli</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4" />
                  <span>Navi Mumbai</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4" />
                  <span>Thane District</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-lg font-bold text-accent-gold">Office</h4>
              <p className="mb-4 text-sm text-blue-200">
                104, Golden Plaza,
                <br />
                Near Station Road,
                <br />
                Kalyan (W), 421301
              </p>
              <p className="text-sm text-blue-200">
                <span className="mb-1 block text-xs uppercase text-white/50">
                  Support
                </span>
                +91 98765 43210
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 py-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-blue-200/60 md:flex-row">
              <p>© 2023 GoShah Rentals. All rights reserved.</p>
              <div className="flex gap-6">
                <a className="hover:text-white">Privacy Policy</a>
                <a className="hover:text-white">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <ScrollTopFab />
    </div>
  );
}
