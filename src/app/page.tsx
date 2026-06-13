"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Calendar, LayoutDashboard, Shield, Zap, ChevronDown, ChevronUp, Mail, Globe, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-purple-500/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">EduCore</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Features</Link>
            <Link href="#faq" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">FAQ</Link>
            <Link href="#pricing" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link 
              href="/login" 
              className="text-sm font-medium px-4 py-2 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8 text-purple-300">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
            Introducing the Next Generation Organization ERP
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Manage your organization with <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 animate-gradient-x">
              unprecedented clarity
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
            A unified platform that brings administrators, teachers, students, and parents together. 
            Streamline operations, boost engagement, and focus on what matters most: education.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/login" 
              className="group relative inline-flex items-center justify-center px-8 py-4 font-medium text-white bg-white/10 border border-white/20 rounded-full overflow-hidden transition-all hover:scale-105 hover:bg-white/20 hover:border-white/30 w-full sm:w-auto"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link 
              href="#features" 
              className="px-8 py-4 font-medium text-neutral-300 hover:text-white transition-colors w-full sm:w-auto"
            >
              Explore Features
            </Link>
          </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="mt-20 max-w-6xl mx-auto px-6 relative">
          <div className="relative rounded-2xl md:rounded-[2rem] border border-white/10 bg-black/40 backdrop-blur-xl p-2 md:p-4 shadow-2xl overflow-hidden ring-1 ring-white/5">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            <Image 
              src="/school_erp_dashboard.png" 
              alt="Organization ERP Dashboard" 
              width={1920} 
              height={1080} 
              className="rounded-xl md:rounded-2xl w-full h-auto object-cover relative z-0"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-black/50 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Everything you need to run your organization</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Powerful tools designed specifically for modern educational institutions, all in one beautifully crafted interface.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Users className="w-6 h-6 text-blue-400" />}
              title="Student Management"
              description="Keep track of student profiles, attendance, grades, and disciplinary records in one centralized hub."
            />
            <FeatureCard 
              icon={<Calendar className="w-6 h-6 text-purple-400" />}
              title="Scheduling & Timetables"
              description="Intelligent scheduling tools to manage classes, exams, and extracurricular activities effortlessly."
            />
            <FeatureCard 
              icon={<LayoutDashboard className="w-6 h-6 text-pink-400" />}
              title="Real-time Analytics"
              description="Make data-driven decisions with comprehensive dashboards and reporting tools."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-green-400" />}
              title="Secure & Compliant"
              description="Enterprise-grade security ensuring all sensitive student and staff data remains protected."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-yellow-400" />}
              title="Automated Workflows"
              description="Save hours of administrative work by automating fee collection, report cards, and notifications."
            />
            <FeatureCard 
              icon={<BookOpen className="w-6 h-6 text-indigo-400" />}
              title="Learning Management"
              description="Integrated LMS for teachers to share resources, assign homework, and conduct online assessments."
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
            <p className="text-neutral-400">Everything you need to know about the product and onboarding.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/20 -z-10" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to transform your organization?</h2>
          <p className="text-xl text-neutral-400 mb-10">
            Join hundreds of forward-thinking institutions that use EduCore to deliver exceptional educational experiences.
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center justify-center px-8 py-4 font-medium text-black bg-white rounded-full hover:bg-neutral-200 transition-transform hover:scale-105"
          >
            Get Started Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">EduCore</span>
            </div>
            <p className="text-neutral-400 max-w-sm">
              The next-generation organization ERP system designed to streamline operations, boost engagement, and empower educational institutions.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-all">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-all">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Updates</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Partners</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Data Security</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} EduCore. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-neutral-500">
            <span>Designed for excellence in education.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

const faqs = [
  {
    question: "Is EduCore suitable for small schools?",
    answer: "Absolutely! EduCore is designed to be scalable. Whether you have 50 students or 5,000, our platform adapts to your specific needs without overwhelming you with unnecessary features."
  },
  {
    question: "How long does implementation take?",
    answer: "Most institutions are fully onboarded within 2-4 weeks. Our dedicated customer success team handles data migration and staff training to ensure a smooth transition."
  },
  {
    question: "Is parent data secure?",
    answer: "Security is our top priority. We use enterprise-grade encryption for all data at rest and in transit, and comply with FERPA, GDPR, and other major data protection regulations."
  },
  {
    question: "Can EduCore integrate with our existing tools?",
    answer: "Yes, we offer robust APIs and native integrations with popular tools like Google Workspace, Microsoft 365, and various accounting software."
  },
  {
    question: "Do you offer customer support?",
    answer: "We provide 24/7 technical support for administrators, along with comprehensive knowledge bases and video tutorials for all users."
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <span className="font-medium text-lg">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-neutral-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-neutral-400" />
        )}
      </button>
      <div 
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-neutral-400 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}
