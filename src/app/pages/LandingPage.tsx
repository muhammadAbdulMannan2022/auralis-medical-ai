import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Brain,
  Clock,
  CheckCircle,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Award,
  ChevronRight,
  Play,
  Menu,
  X,
  FileText,
  Activity,
  Target,
  Upload,
  Microscope,
  Sparkles,
  BarChart3,
  Stethoscope,
  Scan,
  Database,
  Globe,
} from "lucide-react";
import { useTranslation } from "react-i18next";
const logo = "/logo.png";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AnimatePresence } from "motion/react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function LandingPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "fr" : "en";
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate("/")}
            >
              <img src={logo} alt="Auralis" className="h-12" />
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {["Features", "How It Works", "Pricing", "About"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  whileHover={{ y: -2 }}
                  className="text-gray-700 hover:text-[#0891b2] transition-colors font-medium"
                >
                  {item === "How It Works"? t("nav.howItWorks") : t(`nav.${item.toLowerCase().replace(" ", "")}`)}
                </motion.a>
              ))}
              
              {/* Language Switcher */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
              >
                <Globe className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium uppercase">{i18n.language}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2.5 bg-gradient-to-r from-[#0891b2] to-[#14b8a6] text-white rounded-full hover:shadow-lg transition-all font-medium"
              >
                {t("nav.getStarted")}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="md:hidden mt-4 pb-4 space-y-4"
            >
              {["Features", "How It Works", "Pricing", "About"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="block text-gray-700 hover:text-[#0891b2]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(`nav.${item.toLowerCase().replace(" ", "")}`)}
                </a>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 text-gray-700 font-medium"
                >
                  <Globe className="w-5 h-5 text-[#0891b2]" />
                  <span className="uppercase">{i18n.language}</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-[#0891b2] to-[#14b8a6] text-white rounded-full"
                >
                  {t("nav.getStarted")}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section - Medical Focus */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e0f2fe] via-white to-[#f0fdfa] overflow-hidden pt-20">
        {/* Animated Medical Grid Background */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(to right, #0891b2 1px, transparent 1px),
              linear-gradient(to bottom, #0891b2 1px, transparent 1px)
            `,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#0891b2] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Animated blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#0891b2]/20 to-[#14b8a6]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: -360,
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-[#14b8a6]/20 to-[#0891b2]/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-6 border border-[#0891b2]/20"
              >
                <Sparkles className="w-4 h-4 text-[#0891b2]" />
                <span className="text-sm text-gray-700 font-medium">
                  {t("hero.badge")}
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
              >
                <span className="bg-gradient-to-r from-[#0891b2] to-[#14b8a6] bg-clip-text text-transparent">
                  {t("hero.title1")}
                </span>
                <br />
                <span className="text-gray-900">{t("hero.title2")}</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                {t("hero.description")}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group px-8 py-4 bg-gradient-to-r from-[#0891b2] to-[#14b8a6] text-white rounded-xl text-lg flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all font-medium"
                >
                  {t("hero.cta")}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowVideoModal(true)}
                  className="group px-8 py-4 bg-white text-[#0891b2] rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg border-2 border-[#0891b2]/20 hover:border-[#0891b2] transition-all font-medium"
                >
                  <Play className="w-5 h-5" />
                  {t("nav.demo")}
                </motion.button>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-3 gap-6 mt-12"
              >
                {[
                  { value: "99.8%", label: t("hero.accuracy"), icon: Target },
                  { value: "<10s", label: t("hero.analysisTime"), icon: Clock },
                  { value: "10K+", label: t("hero.doctors"), icon: Users },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-[#0891b2]/10"
                  >
                    <stat.icon className="w-6 h-6 text-[#0891b2] mb-2" />
                    <div className="text-2xl text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Product Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Main Dashboard Preview */}
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1691935152212-596d5ee37383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjB1c2luZyUyMHRhYmxldCUyMG1lZGljYWwlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MzI5MjEzMXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Medical Dashboard"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0891b2]/20 to-transparent" />
                </motion.div>

                {/* Floating Feature Cards */}
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                  className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-2xl p-4 border border-[#0891b2]/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0891b2]/10 rounded-lg flex items-center justify-center">
                      <Activity className="w-5 h-5 text-[#0891b2]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        AI Analysis
                      </div>
                      <div className="text-xs text-gray-500">In Progress</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, -2, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
                  className="absolute -right-6 bottom-1/4 bg-white rounded-xl shadow-2xl p-4 border border-[#14b8a6]/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#14b8a6]/10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-[#14b8a6]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        Results Ready
                      </div>
                      <div className="text-xs text-gray-500">100% Complete</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#0891b2] rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[#0891b2] rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Product Showcase - Blood Test Analysis Process */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#e0f2fe] rounded-full mb-4"
            >
              <Microscope className="w-4 h-4 text-[#0891b2]" />
              <span className="text-sm text-[#0891b2] font-medium">
                {t("steps.badge")}
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl mb-4"
            >
              {t("steps.title")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600">
              {t("steps.description")}
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-32 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0891b2] via-[#14b8a6] to-[#0891b2] opacity-30" />

            {[
              {
                step: "01",
                title: t("steps.step1.title"),
                description: t("steps.step1.desc"),
                icon: Upload,
                color: "#0891b2",
                features: [t("steps.step1.f1"), t("steps.step1.f2"), t("steps.step1.f3")],
              },
              {
                step: "02",
                title: t("steps.step2.title"),
                description: t("steps.step2.desc"),
                icon: Brain,
                color: "#14b8a6",
                features: [t("steps.step2.f1"), t("steps.step2.f2"), t("steps.step2.f3")],
              },
              {
                step: "03",
                title: t("steps.step3.title"),
                description: t("steps.step3.desc"),
                icon: FileText,
                color: "#0891b2",
                features: [t("steps.step3.f1"), t("steps.step3.f2"), t("steps.step3.f3")],
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-xl border border-gray-200 relative z-10 h-full"
                >
                  {/* Step Number Circle */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0891b2] to-[#14b8a6] text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 mx-auto shadow-lg">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon
                      className="w-8 h-8"
                      style={{ color: item.color }}
                    />
                  </div>

                  <h3 className="text-2xl mb-4 text-center text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-6">
                    {item.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {item.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle className="w-4 h-4 text-[#14b8a6]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Medical Specific */}
      <section
        id="features"
        className="py-24 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl mb-4"
            >
              {t("features.title")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600">
              {t("features.description")}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Scan,
                title: t("features.f1.title"),
                description: t("features.f1.desc"),
                color: "#0891b2",
                gradient: "from-[#0891b2] to-[#14b8a6]",
              },
              {
                icon: Brain,
                title: t("features.f2.title"),
                description: t("features.f2.desc"),
                color: "#14b8a6",
                gradient: "from-[#14b8a6] to-[#0891b2]",
              },
              {
                icon: Activity,
                title: t("features.f3.title"),
                description: t("features.f3.desc"),
                color: "#0891b2",
                gradient: "from-[#0891b2] to-[#14b8a6]",
              },
              {
                icon: BarChart3,
                title: t("features.f4.title"),
                description: t("features.f4.desc"),
                color: "#14b8a6",
                gradient: "from-[#14b8a6] to-[#0891b2]",
              },
              {
                icon: Stethoscope,
                title: t("features.f5.title"),
                description: t("features.f5.desc"),
                color: "#0891b2",
                gradient: "from-[#0891b2] to-[#14b8a6]",
              },
              {
                icon: Shield,
                title: t("features.f6.title"),
                description: t("features.f6.desc"),
                color: "#14b8a6",
                gradient: "from-[#14b8a6] to-[#0891b2]",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${feature.gradient} shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl mb-3 text-gray-900 group-hover:text-[#0891b2] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visual Demo Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e0f2fe] rounded-full mb-6">
                <Database className="w-4 h-4 text-[#0891b2]" />
                <span className="text-sm text-[#0891b2] font-medium">
                  {t("stats.badge")}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6">
                {t("stats.title")}
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t("stats.description")}
              </p>
              <div className="space-y-4">
                {[
                  { label: t("stats.s1"), value: "500K+" },
                  { label: t("stats.s2"), value: "10M+" },
                  { label: t("stats.s3"), value: "99.8%" },
                  { label: t("stats.s4"), value: "200+" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <span className="text-gray-700">{stat.label}</span>
                    <span className="text-2xl text-[#0891b2] font-bold">
                      {stat.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1656337426914-5e5ba162d606?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYmxvb2QlMjB0ZXN0JTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NzMyMzIyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Blood Test Laboratory"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0891b2]/30 to-transparent" />

                {/* Floating stat cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-8 right-8 bg-white rounded-xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Analysis</div>
                      <div className="text-lg font-bold text-gray-900">
                        Complete
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-[#0891b2] to-[#14b8a6] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl mb-4"
            >
              {t("testimonials.title")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl opacity-90">
              {t("testimonials.description")}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                name: t("testimonials.t1.name"),
                role: t("testimonials.t1.role"),
                hospital: "Mayo Clinic",
                avatar: "SJ",
                quote: t("testimonials.t1.quote"),
              },
              {
                name: t("testimonials.t2.name"),
                role: t("testimonials.t2.role"),
                hospital: "Johns Hopkins Hospital",
                avatar: "MC",
                quote: t("testimonials.t2.quote"),
              },
              {
                name: t("testimonials.t3.name"),
                role: t("testimonials.t3.role"),
                hospital: "Cleveland Clinic",
                avatar: "ER",
                quote: t("testimonials.t3.quote"),
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all"
              >
                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="text-yellow-300 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
                <p className="text-lg mb-8 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold border-2 border-white/30">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonial.name}</div>
                    <div className="text-sm opacity-90">{testimonial.role}</div>
                    <div className="text-xs opacity-75">
                      {testimonial.hospital}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-24 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl mb-4"
            >
              {t("pricing.title")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600">
              {t("pricing.description")}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {[
              {
                name: t("pricing.starter.name"),
                price: "$49",
                period: "per month",
                description: t("pricing.starter.desc"),
                features: [
                  t("pricing.features.f1"),
                  t("pricing.features.f2"),
                  t("pricing.features.f3"),
                  t("pricing.features.f4"),
                  t("pricing.features.f5"),
                  t("pricing.features.f6"),
                ],
                popular: false,
                cta: t("pricing.starter.cta"),
              },
              {
                name: t("pricing.professional.name"),
                price: "$149",
                period: "per month",
                description: t("pricing.professional.desc"),
                features: [
                  t("pricing.features.f7"),
                  t("pricing.features.f8"),
                  t("pricing.features.f9"),
                  t("pricing.features.f10"),
                  t("pricing.features.f11"),
                  t("pricing.features.f12"),
                  t("pricing.features.f13"),
                  t("pricing.features.f14"),
                ],
                popular: true,
                cta: t("pricing.professional.cta"),
              },
              {
                name: t("pricing.enterprise.name"),
                price: "Custom",
                period: "contact sales",
                description: t("pricing.enterprise.desc"),
                features: [
                  t("pricing.features.f15"),
                  t("pricing.features.f16"),
                  t("pricing.features.f17"),
                  t("pricing.features.f18"),
                  t("pricing.features.f19"),
                  t("pricing.features.f20"),
                  t("pricing.features.f21"),
                  t("pricing.features.f22"),
                ],
                popular: false,
                cta: t("pricing.enterprise.cta"),
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`rounded-2xl p-8 relative transition-all ${
                  plan.popular
                    ? "bg-gradient-to-br from-[#0891b2] to-[#14b8a6] text-white shadow-2xl scale-105"
                    : "bg-white shadow-lg border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p
                    className={`text-sm mb-4 ${
                      plan.popular ? "opacity-90" : "text-gray-600"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                  </div>
                  {plan.price !== "Custom" && (
                    <span
                      className={`text-sm ${
                        plan.popular ? "opacity-80" : "text-gray-600"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? "text-white" : "text-[#14b8a6]"
                        }`}
                      />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (plan.cta === t("pricing.enterprise.cta")) return;
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "bg-white text-[#0891b2] hover:bg-gray-100 shadow-lg"
                      : "bg-gradient-to-r from-[#0891b2] to-[#14b8a6] text-white hover:shadow-lg"
                  }`}
                >
                  {plan.cta}
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-gray-600 mb-6">Trusted and Certified</p>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {[
                "HIPAA Compliant",
                "GDPR Ready",
                "ISO 27001",
                "SOC 2 Type II",
              ].map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="px-6 py-3 bg-white rounded-lg shadow-md border border-gray-200"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#0891b2]" />
                    <span className="font-medium text-gray-700">{badge}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#0891b2] via-[#14b8a6] to-[#0891b2] text-white relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-6xl mb-6 leading-tight"
            >
              {t("cta.title")}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl mb-12 opacity-95 leading-relaxed"
            >
              {t("cta.description")}
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-5 bg-white text-[#0891b2] rounded-xl text-lg font-bold shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center gap-3"
              >
                {t("cta.primary")}
                <ArrowRight className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowVideoModal(true)}
                className="px-10 py-5 border-2 border-white text-white rounded-xl text-lg font-bold hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {t("cta.secondary")}
              </motion.button>
            </motion.div>
            <motion.p variants={fadeInUp} className="mt-8 text-sm opacity-80">
              No credit card required • 14-day free trial • Cancel anytime
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
            <div className="md:col-span-2">
              <img
                src={logo}
                alt="Auralis"
                className="h-12 mb-4 brightness-0 invert"
              />
              <p className="text-sm leading-relaxed mb-6">
                {t("footer.about")}
              </p>
              <div className="flex gap-4">
                {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0891b2] transition-colors"
                  >
                    <span className="text-xs">{social[0]}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">{t("footer.product")}</h4>
              <ul className="space-y-3 text-sm">
                {[
                  "Features",
                  "How It Works",
                  "Pricing",
                  "API Docs",
                  "Changelog",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-[#0891b2] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">{t("footer.company")}</h4>
              <ul className="space-y-3 text-sm">
                {["About Us", "Careers", "Blog", "Press Kit", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="hover:text-[#0891b2] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">{t("footer.legal")}</h4>
              <ul className="space-y-3 text-sm">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "HIPAA Compliance",
                  "Security",
                  "Cookie Policy",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-[#0891b2] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>{t("footer.rights")}</p>
            <div className="flex items-center gap-4">
              <Shield className="w-4 h-4 text-[#0891b2]" />
              <span>HIPAA & GDPR Compliant</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVideoModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <button
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Auralis Demo"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

