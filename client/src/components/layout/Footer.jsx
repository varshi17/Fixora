import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  MapPin,
  ChevronDown,
  ArrowUpRight,
  Heart,
  Github,
  Twitter,
  Linkedin,
  PhoneCall,
  Mail,
  Clock,
  HelpCircle,
  FileText,
  Shield,
  Eye,
  MessageSquare,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import toast from 'react-hot-toast';

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  // Mobile Accordion state: default Quick Links open on mobile, others collapsed
  const [openSections, setOpenSections] = useState({
    quickLinks: true,
    services: false,
    support: false,
  });

  // Modal dialog state for Support links
  const [activeModal, setActiveModal] = useState(null);

  // Form states for Contact & Feedback modals
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({ type: 'Feature Request', rating: 5, comments: '' });
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Smooth scroll handler for anchor links on home page or cross-page
  const handleScrollToAnchor = (anchorId) => {
    if (location.pathname !== '/') {
      navigate(`/#${anchorId}`);
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      toast.error('Please complete all required fields.');
      return;
    }
    setContactSubmitting(true);
    setTimeout(() => {
      setContactSubmitting(false);
      toast.success('Your message has been sent to the Fixora Municipal Directorate.');
      setContactForm({ name: '', email: '', message: '' });
      setActiveModal(null);
    }, 600);
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackForm.comments.trim()) {
      toast.error('Please share your thoughts or observations.');
      return;
    }
    setFeedbackSubmitting(true);
    setTimeout(() => {
      setFeedbackSubmitting(false);
      toast.success('Thank you for helping improve civic services across India!');
      setFeedbackForm({ type: 'Feature Request', rating: 5, comments: '' });
      setActiveModal(null);
    }, 600);
  };

  return (
    <>
      <footer className="w-full bg-[#FFFFFF] dark:bg-[#111827] text-[#475569] dark:text-[#CBD5E1] border-t border-[#E2E8F0] dark:border-[#334155] transition-colors duration-200">
        {/* Main Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

            {/* ═══════════════════════════════════════════════════════
                COLUMN 1 — FIXORA BRAND
                ═══════════════════════════════════════════════════════ */}
            <div className="space-y-4 md:space-y-5">
              {/* Brand Logo & Name */}
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#4F46E5] flex items-center justify-center text-white shadow-md shadow-primary-500/15 group-hover:scale-105 transition-transform duration-200">
                  <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-none">
                    FIXORA
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mt-1">
                    Civic Service Network
                  </span>
                </div>
              </Link>

              {/* Exact Brand Tagline */}
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed max-w-sm">
                Building transparent, connected and accountable communities through digital civic services.
              </p>

              {/* Location & Jurisdiction Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <MapPin className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>Grama Panchayat & Municipal Network</span>
              </div>

              {/* Configured Social Media Links with Accessible Labels */}
              <div className="pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                  Connect With Us
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="FIXORA on GitHub"
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-950/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="FIXORA on Twitter"
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-950/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="FIXORA on LinkedIn"
                    className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-950/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════
                COLUMN 2 — QUICK LINKS
                ═══════════════════════════════════════════════════════ */}
            <div className="border-t border-[#E2E8F0] dark:border-[#334155] md:border-t-0 pt-4 md:pt-0">
              {/* Heading / Mobile Accordion Button */}
              <button
                type="button"
                onClick={() => toggleSection('quickLinks')}
                aria-expanded={openSections.quickLinks}
                aria-controls="footer-quick-links"
                className="w-full flex items-center justify-between text-left md:cursor-default py-2 md:py-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              >
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                  Quick Links
                </h4>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 md:hidden transition-transform duration-200 ${
                    openSections.quickLinks ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Links List */}
              <ul
                id="footer-quick-links"
                className={`space-y-2.5 pt-3 md:pt-4 transition-all duration-200 ${
                  openSections.quickLinks ? 'block' : 'hidden md:block'
                }`}
              >
                <li>
                  <Link
                    to="/"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Home</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleScrollToAnchor('about')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>About FIXORA</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleScrollToAnchor('about')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>How It Works</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <Link
                    to="/report"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Report an Issue</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/citizen/reports"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Track Complaints</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/public/transparency"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Public Dashboard</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* ═══════════════════════════════════════════════════════
                COLUMN 3 — SERVICES
                ═══════════════════════════════════════════════════════ */}
            <div className="border-t border-[#E2E8F0] dark:border-[#334155] md:border-t-0 pt-4 md:pt-0">
              {/* Heading / Mobile Accordion Button */}
              <button
                type="button"
                onClick={() => toggleSection('services')}
                aria-expanded={openSections.services}
                aria-controls="footer-services"
                className="w-full flex items-center justify-between text-left md:cursor-default py-2 md:py-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              >
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                  Services
                </h4>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 md:hidden transition-transform duration-200 ${
                    openSections.services ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Links List */}
              <ul
                id="footer-services"
                className={`space-y-2.5 pt-3 md:pt-4 transition-all duration-200 ${
                  openSections.services ? 'block' : 'hidden md:block'
                }`}
              >
                <li>
                  <Link
                    to="/citizen/dashboard"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Citizen Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/local/dashboard"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Panchayat Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/citizen/reports"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Issue Tracking</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/local/projects"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Development Projects</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/local/announcements"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 min-h-[36px] sm:min-h-0"
                  >
                    <span>Public Announcements</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('faq')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Help and Support</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
              </ul>
            </div>

            {/* ═══════════════════════════════════════════════════════
                COLUMN 4 — SUPPORT
                ═══════════════════════════════════════════════════════ */}
            <div className="border-t border-[#E2E8F0] dark:border-[#334155] md:border-t-0 pt-4 md:pt-0">
              {/* Heading / Mobile Accordion Button */}
              <button
                type="button"
                onClick={() => toggleSection('support')}
                aria-expanded={openSections.support}
                aria-controls="footer-support"
                className="w-full flex items-center justify-between text-left md:cursor-default py-2 md:py-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              >
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                  Support
                </h4>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 md:hidden transition-transform duration-200 ${
                    openSections.support ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Links List */}
              <ul
                id="footer-support"
                className={`space-y-2.5 pt-3 md:pt-4 transition-all duration-200 ${
                  openSections.support ? 'block' : 'hidden md:block'
                }`}
              >
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('contact')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('faq')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Frequently Asked Questions</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('privacy')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Privacy Policy</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('terms')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Terms and Conditions</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('accessibility')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Accessibility</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('feedback')}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded py-1 text-left min-h-[36px] sm:min-h-0"
                  >
                    <span>Feedback</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150" />
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            FOOTER BOTTOM SECTION
            ═══════════════════════════════════════════════════════ */}
        <div className="border-t border-[#E2E8F0] dark:border-[#334155] bg-slate-50/50 dark:bg-[#080D1A]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#64748B] dark:text-[#94A3B8]">

            {/* Copyright & Rights Notice */}
            <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start text-center md:text-left">
              <span>Copyright © {currentYear} FIXORA.</span>
              <span className="hidden sm:inline">•</span>
              <span>All rights reserved.</span>
            </div>

            {/* Legal Quick Links */}
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
              >
                Terms of Service
              </button>
            </div>

            {/* Purpose message */}
            <div className="flex items-center gap-1.5 justify-center md:justify-end text-center md:text-right font-medium">
              <span>Made for better communities</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" />
            </div>

          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════
          INTERACTIVE SUPPORT MODALS
          ═══════════════════════════════════════════════════════ */}

      {/* 1. Contact Us Modal */}
      <Modal
        isOpen={activeModal === 'contact'}
        onClose={() => setActiveModal(null)}
        title="Contact FIXORA Directorate"
      >
        <div className="space-y-5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
          <p className="leading-relaxed">
            Need assistance or have an urgent civic inquiry? Connect with the central civic coordination desk.
          </p>

          {/* Helpline Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
              <div className="flex items-center gap-2 text-[#0F172A] dark:text-[#F8FAFC] font-bold">
                <PhoneCall className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>Unified Municipal Helpline</span>
              </div>
              <p className="font-mono text-base font-black text-primary-600 dark:text-primary-400">1800-1800-456</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Toll-free • Mon–Sat 9AM–6PM</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
              <div className="flex items-center gap-2 text-[#0F172A] dark:text-[#F8FAFC] font-bold">
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Civic Support Desk</span>
              </div>
              <p className="font-mono text-xs font-black text-emerald-600 dark:text-emerald-400">support@fixora.gov.in</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Response within 24–48 hours</p>
            </div>
          </div>

          {/* Quick Message Form */}
          <form onSubmit={handleContactSubmit} className="space-y-3 pt-2 border-t border-[#E2E8F0] dark:border-[#334155]">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Send an Official Inquiry</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Your Name</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-[#0F172A] dark:text-[#F8FAFC] focus:ring-1 focus:ring-primary-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-[#0F172A] dark:text-[#F8FAFC] focus:ring-1 focus:ring-primary-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase">Message / Inquiry</label>
              <textarea
                rows={3}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Describe your question, jurisdictional inquiry, or support request..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-[#0F172A] dark:text-[#F8FAFC] focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setActiveModal(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" icon={Send} loading={contactSubmitting}>
                Submit Inquiry
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* 2. Frequently Asked Questions Modal */}
      <Modal
        isOpen={activeModal === 'faq'}
        onClose={() => setActiveModal(null)}
        title="Frequently Asked Questions (FAQ)"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] max-h-[65vh] overflow-y-auto pr-1">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              1. How does FIXORA verify reported civic problems?
            </h5>
            <p className="leading-relaxed">
              When a citizen submits a photo, FIXORA validates EXIF GPS coordinates, timestamp tamper-proofing, and automated computer vision analysis. Machine learning algorithms assess hazard severity, detect duplicate submissions within 25 meters, and assign SLA priority tiers.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              2. Can I track my complaint's progress in real time?
            </h5>
            <p className="leading-relaxed">
              Yes. Every complaint generates an official tracking ID (e.g., #FIX-2026-1082). You can monitor crew dispatch, field technician assignment, and view before/after resolution proof photos directly on your Citizen Dashboard.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              3. Is my identity kept confidential when reporting issues?
            </h5>
            <p className="leading-relaxed">
              Yes. Fixora employs ward-level privacy masking. While municipal authorities receive the exact geotag of the hazard to dispatch repair crews, personal contact details are never made publicly visible on open transparency maps.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              4. What does the citizen confirmation ("Me Too") upvote do?
            </h5>
            <p className="leading-relaxed">
              When neighbours confirm an active hazard, Fixora's consensus engine escalates the ticket priority automatically, helping municipal officials identify critical cluster hotspots for emergency attention.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              5. Can I use FIXORA when offline or in low-connectivity areas?
            </h5>
            <p className="leading-relaxed">
              Yes. Fixora is built with Progressive Web App (PWA) offline capabilities. Photos and report drafts are safely stored in your browser's local cache and automatically synchronized as soon as network connection is restored.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              6. What happens if a ticket is marked resolved but the work is incomplete?
            </h5>
            <p className="leading-relaxed">
              Fixora requires citizen satisfaction verification. If the municipal repair does not meet standards, reporting citizens can tap "Reopen Ticket" with updated photo evidence to trigger supervisor inspection.
            </p>
          </div>
        </div>
      </Modal>

      {/* 3. Privacy Policy Modal */}
      <Modal
        isOpen={activeModal === 'privacy'}
        onClose={() => setActiveModal(null)}
        title="Privacy Policy"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] max-h-[65vh] overflow-y-auto pr-1">
          <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 text-primary-900 dark:text-primary-200 text-xs">
            <strong>Commitment to Privacy:</strong> FIXORA complies with Digital Personal Data Protection (DPDP) principles and civic accountability governance standards.
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">1. Information We Collect</h5>
            <p className="leading-relaxed">
              We collect user-provided details including name, mobile number, email, and preferred ward for authentication and ticket notifications. When submitting civic complaints, photo attachments and device geotags (latitude/longitude) are collected solely to route work orders to the appropriate Panchayat or municipal department.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">2. How We Use Information</h5>
            <p className="leading-relaxed">
              Collected information is strictly utilized to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Validate, classify, and dispatch civic repair tickets to local ward engineers.</li>
              <li>Notify citizens regarding ticket status progressions and resolution proof.</li>
              <li>Generate anonymous, aggregated civic statistics for municipal transparency dashboards.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">3. Data Sharing & Third Parties</h5>
            <p className="leading-relaxed">
              We do NOT sell, rent, or commercialize citizen data. Information is shared only with verified municipal departments, Grama Panchayats, and designated field technicians for the explicit purpose of civic grievance redressal.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">4. Data Retention & Security</h5>
            <p className="leading-relaxed">
              All communications are transmitted over encrypted TLS channels. Users have the right to request access to their submitted reports and request account profile updates via the profile preferences page.
            </p>
          </div>
        </div>
      </Modal>

      {/* 4. Terms and Conditions Modal */}
      <Modal
        isOpen={activeModal === 'terms'}
        onClose={() => setActiveModal(null)}
        title="Terms and Conditions"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] max-h-[65vh] overflow-y-auto pr-1">
          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">1. Acceptance of Terms</h5>
            <p className="leading-relaxed">
              By accessing and using the FIXORA Civic Issue Reporting & Grama Panchayat Management Platform, citizens, officials, and administrators agree to abide by these operational Terms and Conditions.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">2. Authentic Civic Reporting Obligation</h5>
            <p className="leading-relaxed">
              Citizens agree to submit truthful, genuine photo evidence of actual civic hazards within their localities. Submitting deliberately fraudulent reports, offensive media, spam, or abusive communications is strictly prohibited and subject to account suspension.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">3. Role-Based Platform Access</h5>
            <p className="leading-relaxed">
              Users must access Fixora through their designated authenticated roles (Citizen, Grama Panchayat Official, or Super Admin). Attempting unauthorized privilege escalation or accessing administrative command portals without authorization is prohibited.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">4. Municipal SLA Delivery</h5>
            <p className="leading-relaxed">
              Turnaround times (such as &lt;24h resolution targets) represent municipal service benchmark goals under Citizen Charters. Actual field resolution may vary based on weather conditions, seasonal emergencies, and infrastructure capital requirements.
            </p>
          </div>
        </div>
      </Modal>

      {/* 5. Accessibility Statement Modal */}
      <Modal
        isOpen={activeModal === 'accessibility'}
        onClose={() => setActiveModal(null)}
        title="Accessibility Statement"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
          <p className="leading-relaxed">
            FIXORA is dedicated to ensuring digital civic services are accessible to all citizens, including individuals with visual, auditory, cognitive, or motor impairments.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                <Eye className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>High Contrast Themes</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                WCAG 2.1 AA compliant color contrasts across both Light and Dark modes.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Screen Reader Support</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Semantic HTML elements with descriptive ARIA attributes and focus rings.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs space-y-1">
            <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC] block">Accessibility Feedback</span>
            <p className="text-slate-500 dark:text-slate-400">
              Encountering barriers while navigating Fixora? Please let our accessibility officer know at{' '}
              <span className="font-mono font-bold text-primary-600 dark:text-primary-400">accessibility@fixora.gov.in</span>.
            </p>
          </div>
        </div>
      </Modal>

      {/* 6. Feedback Modal */}
      <Modal
        isOpen={activeModal === 'feedback'}
        onClose={() => setActiveModal(null)}
        title="Platform Feedback & Suggestions"
      >
        <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
          <p className="leading-relaxed">
            Your feedback directly guides Fixora's roadmap, improving responsiveness for citizens and village administration.
          </p>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Feedback Category</label>
            <select
              value={feedbackForm.type}
              onChange={(e) => setFeedbackForm({ ...feedbackForm, type: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-[#0F172A] dark:text-[#F8FAFC] font-semibold focus:ring-1 focus:ring-primary-500 focus:outline-none"
            >
              <option value="Feature Request">Feature Request</option>
              <option value="Civic Issue Reporting Flow">Civic Issue Reporting Flow</option>
              <option value="Mobile UI/UX Experience">Mobile UI/UX Experience</option>
              <option value="Panchayat & Ward Tools">Panchayat & Ward Tools</option>
              <option value="Accessibility Observation">Accessibility Observation</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Your Observations / Recommendations</label>
            <textarea
              rows={4}
              required
              value={feedbackForm.comments}
              onChange={(e) => setFeedbackForm({ ...feedbackForm, comments: e.target.value })}
              placeholder="Tell us what worked smoothly or what could make Fixora even more effective for your neighbourhood..."
              className="w-full px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-[#0F172A] dark:text-[#F8FAFC] focus:ring-1 focus:ring-primary-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#334155]">
            <Button type="button" variant="ghost" size="sm" onClick={() => setActiveModal(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" icon={Send} loading={feedbackSubmitting}>
              Submit Feedback
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
