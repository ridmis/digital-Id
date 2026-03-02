'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import Image from 'next/image';

// --- Components ---

const MaterialIcon = ({ name, className = "", size = 24 }: { name: string; className?: string; size?: number }) => (
  <span className={`material-symbols-outlined ${className}`} style={{ fontSize: size }}>
    {name}
  </span>
);

const SectionHeader = ({ label, title, subtitle, dark = false }: { label: string; title: string; subtitle?: string; dark?: boolean }) => (
  <div className="text-center mb-16 reveal">
    <p className={`text-[12px] font-semibold tracking-[0.15em] uppercase mb-3 ${dark ? 'text-teal' : 'text-teal'}`}>
      {label}
    </p>
    <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${dark ? 'text-white' : 'text-dark-grey'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg max-w-[520px] mx-auto ${dark ? 'text-white/60' : 'text-mid-grey'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * value);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, value]);

  return <div ref={ref}>{count}{suffix}</div>;
};

// --- Main Page ---

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for Reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Technology', href: '#technology' },
    { name: 'About', href: '#about' },
  ];

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white border-b border-light-grey shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MaterialIcon name="fingerprint" className="text-teal" size={28} />
            <span className={`font-heading font-bold text-xl ${isScrolled ? 'text-navy' : 'text-white'}`}>SL Digital ID</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollTo(e, link.href)}
                className={`font-heading text-sm font-medium transition-colors ${isScrolled ? 'text-navy hover:text-teal' : 'text-white/80 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#get-access" 
              onClick={(e) => scrollTo(e, '#get-access')}
              className="bg-navy text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-navy-dark transition-all"
            >
              Get Access
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <MaterialIcon name={mobileMenuOpen ? "close" : "menu"} className={isScrolled ? 'text-navy' : 'text-white'} />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white border-b border-light-grey shadow-xl p-6 flex flex-col gap-4 md:hidden"
            >
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-navy font-heading font-semibold text-lg"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#get-access" 
                onClick={(e) => scrollTo(e, '#get-access')}
                className="bg-navy text-white px-6 py-3 rounded-md text-center font-bold"
              >
                Get Access
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen bg-navy flex items-center py-24 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-20"></div>
          
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1.5fr_1fr] gap-12 items-center relative z-10">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-5 h-[2px] bg-teal"></div>
                <span className="font-heading text-[13px] tracking-[0.12em] text-white/60 uppercase">BICT Honours Research · Group 28 · 2025</span>
              </div>
              <h1 className="text-4xl lg:text-6xl mb-4 leading-[1.15]">
                Blockchain Based Unified Digital Identity System
              </h1>
              <p className="font-heading font-light text-xl md:text-2xl text-white/75 mb-6">
                With Biometric Security
              </p>
              <p className="text-white/65 max-w-[480px] leading-relaxed mb-10">
                A decentralized digital identity framework that replaces Sri Lanka&apos;s fragmented ID systems with a single, tamper-proof identity - verified by your own biometric and secured by blockchain.
              </p>
              
              <div className="flex flex-wrap gap-6 mb-12">
                <button className="flex items-center gap-2 bg-teal text-white px-7 py-3.5 rounded-lg font-heading font-semibold hover:bg-[#0F766E] transition-all">
                  <MaterialIcon name="explore" size={20} />
                  Explore the System
                </button>
                <button className="flex items-center gap-2 border-1.5 border-white text-white px-7 py-3.5 rounded-lg font-heading font-semibold hover:bg-white/10 transition-all">
                  <MaterialIcon name="description" size={20} />
                  Read Research Paper
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { icon: 'layers', text: '4 Blockchain Orgs' },
                  { icon: 'fingerprint', text: 'FIDO2 Biometric' },
                  { icon: 'wifi_off', text: 'Offline Capable' },
                ].map((chip, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/8 border border-white/15 px-3.5 py-1.5 rounded-full text-[13px] text-white/80 font-heading">
                    <MaterialIcon name={chip.icon} size={18} />
                    {chip.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden md:block reveal" style={{ transitionDelay: '200ms' }}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/12 shadow-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&q=80" 
                  alt="Digital identity verification system"
                  fill
                  className="object-cover"
                  priority
                  referrerPolicy="no-referrer"
                />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-[60%] bg-teal"></div>
              </div>

              {/* Badges */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-xl flex items-center gap-3">
                <MaterialIcon name="verified" className="text-teal" size={32} />
                <div>
                  <p className="font-heading font-bold text-sm text-navy">Blockchain Secured</p>
                  <p className="text-[12px] text-mid-grey">Tamper-Proof Records</p>
                </div>
              </div>
              <div className="absolute -bottom-12 -right-6 bg-white p-4 rounded-lg shadow-xl flex items-center gap-3">
                <MaterialIcon name="offline_bolt" className="text-teal" size={32} />
                <div>
                  <p className="font-heading font-bold text-sm text-navy">Offline Verified</p>
                  <p className="text-[12px] text-mid-grey">No Internet Needed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })}>
            <MaterialIcon name="keyboard_arrow_down" className="text-white" size={32} />
          </div>
        </section>

        {/* Problem Banner */}
        <section id="problem" className="bg-white border-y border-light-grey py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {[
                { icon: 'perm_identity', title: 'Fragmented Identity', sub: 'Citizens carry 5+ separate ID cards' },
                { icon: 'security', title: 'Centralized Vulnerabilities', sub: 'Single points of failure in current systems' },
                { icon: 'manage_accounts', title: 'No Citizen Control', sub: 'Citizens cannot control who sees their data' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left relative">
                  <MaterialIcon name={item.icon} className="text-gold" size={36} />
                  <div>
                    <h3 className="text-[15px] font-bold text-navy uppercase tracking-tight">{item.title}</h3>
                    <p className="text-[13px] text-mid-grey">{item.sub}</p>
                  </div>
                  {i < 2 && <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-light-grey"></div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-off-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              label="PROCESS"
              title="How the System Works"
              subtitle="From registration to verification - a simple, secure, three-party process"
            />

            <div className="relative mt-20">
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-0 left-0 w-full h-[2px] border-t-2 border-dashed border-teal/30 z-0"></div>
              
              <div className="grid lg:grid-cols-5 gap-8 relative z-10">
                {[
                  { icon: 'how_to_reg', title: 'Citizen Enrollment', desc: 'A citizen registers through the web or mobile app. Personal details are submitted and a government admin reviews and approves.' },
                  { icon: 'fingerprint', title: 'Biometric Registration', desc: 'After approval, the citizen registers their device biometric - fingerprint or face - using FIDO2. No raw biometric leaves the device.' },
                  { icon: 'manage_accounts', title: 'Identity on Blockchain', desc: 'A unique DID is created. A biometric hash and encrypted template are stored on Hyperledger Fabric - immutable forever.' },
                  { icon: 'approval', title: 'Citizen Grants Consent', desc: 'Organizations request access. The citizen reviews and accepts or declines. Field-level control lets them choose exactly what to share.' },
                  { icon: 'verified_user', title: 'Verification & Access', desc: 'Organizations retrieve only consented fields. Offline verification works using a signed QR token. Every access is logged on blockchain.' },
                ].map((step, i) => (
                  <div key={i} className="bg-white border border-light-grey rounded-xl p-8 pt-12 text-center relative reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-teal text-white rounded-full flex items-center justify-center font-heading font-bold text-xl shadow-lg">
                      {i + 1}
                    </div>
                    <MaterialIcon name={step.icon} className="text-navy mb-4" size={40} />
                    <h3 className="text-lg font-bold text-navy mb-3">{step.title}</h3>
                    <p className="text-sm text-mid-grey leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 flex items-center justify-center gap-2 text-sm italic text-mid-grey">
              <MaterialIcon name="lock" className="text-teal" size={18} />
              Every step is cryptographically secured. No central authority controls your identity.
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="bg-navy py-24 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              label="WHY THIS SYSTEM"
              title="Built for Trust, Privacy, and Real Life"
              subtitle="Designed around Sri Lanka&apos;s real identity challenges - with features that make it practical for everyday citizens and institutions"
              dark
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {[
                { icon: 'no_sim', title: 'No Physical Card Required', desc: 'Your identity exists digitally on the blockchain. No ID card to lose, forget, or have stolen. Verify who you are with only your biometric.' },
                { icon: 'tune', title: 'You Control Your Data', desc: "Accept or decline every organization's access request. Choose exactly which fields they can see. Revoke access at any time - instantly recorded on-chain." },
                { icon: 'wifi_off', title: 'Works Without Internet', desc: 'Generate a signed offline token and verify your identity anywhere - no signal, no WiFi, no problem. Syncs automatically when connectivity returns.' },
                { icon: 'hub', title: 'One Identity, All Services', desc: 'Government, healthcare, banking, education - one unified digital ID works across every sector. No more re-registering the same information repeatedly.' },
                { icon: 'enhanced_encryption', title: 'Blockchain Immutability', desc: 'Every identity record, consent decision, and access event is written permanently to Hyperledger Fabric. It cannot be altered or manipulated.' },
                { icon: 'policy', title: 'Two-Tier Privacy Protection', desc: 'System admins set a ceiling on what each organization can ever request. Citizens then control their personal consent within that ceiling.' },
              ].map((benefit, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 hover:border-teal/50 hover:-translate-y-1 transition-all duration-300 reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <MaterialIcon name={benefit.icon} className="text-teal mb-6" size={48} />
                  <h3 className="text-xl font-bold mb-3 text-white">{benefit.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="bg-off-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              label="TECH STACK"
              title="Built on Proven Technologies"
              subtitle="Industry-standard, open-source components chosen for security, scalability, and real-world deployment readiness"
            />

            <div className="grid lg:grid-cols-2 gap-16 items-start mt-16">
              {/* Architecture Diagram */}
              <div className="reveal">
                <div className="space-y-6">
                  {/* Layer 1 */}
                  <div className="flex flex-col items-center">
                    <div className="w-full grid grid-cols-3 gap-4">
                      {['Web App', 'Mobile App', 'Desktop App'].map(t => (
                        <div key={t} className="bg-white border border-teal p-4 rounded-lg text-center text-sm font-bold text-navy shadow-sm">{t}</div>
                      ))}
                    </div>
                    <div className="h-8 w-[2px] bg-teal relative">
                      <div className="absolute -bottom-1 -left-[4px] border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent border-t-teal"></div>
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-teal whitespace-nowrap">FIDO2 / JWT</span>
                    </div>
                  </div>

                  {/* Layer 2 */}
                  <div className="flex flex-col items-center">
                    <div className="w-full bg-teal-light border border-teal p-5 rounded-lg text-center shadow-sm">
                      <p className="font-bold text-navy">API Gateway + Microservices</p>
                      <p className="text-[11px] text-teal font-semibold">Node.js · Python Flask · .NET Core</p>
                    </div>
                    <div className="h-8 w-[2px] bg-teal relative">
                      <div className="absolute -bottom-1 -left-[4px] border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent border-t-teal"></div>
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-teal whitespace-nowrap">Fabric SDK</span>
                    </div>
                  </div>

                  {/* Layer 3 */}
                  <div className="flex flex-col items-center">
                    <div className="w-full bg-navy border border-navy p-6 rounded-lg text-center shadow-lg">
                      <p className="font-bold text-white text-lg">Hyperledger Fabric 2.5</p>
                      <p className="text-[11px] text-white/60 font-medium">4 Chaincode Contracts · 4 Peer Organizations</p>
                    </div>
                    <div className="h-8 w-[2px] bg-teal relative">
                      <div className="absolute -bottom-1 -left-[4px] border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent border-t-teal"></div>
                    </div>
                  </div>

                  {/* Layer 4 */}
                  <div className="w-full grid grid-cols-3 gap-4">
                    {['MS SQL', 'MongoDB', 'IPFS'].map(t => (
                      <div key={t} className="bg-white border border-light-grey p-4 rounded-lg text-center text-sm font-bold text-mid-grey shadow-sm">{t}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tech Grid */}
              <div className="grid grid-cols-2 gap-4 reveal" style={{ transitionDelay: '200ms' }}>
                {[
                  { icon: 'link', name: 'Hyperledger Fabric', role: 'Blockchain Platform' },
                  { icon: 'fingerprint', name: 'FIDO2 / WebAuthn', role: 'Biometric Auth' },
                  { icon: 'code', name: 'React.js', role: 'Web Frontend' },
                  { icon: 'phone_android', name: 'Flutter', role: 'Mobile App' },
                  { icon: 'desktop_windows', name: 'C# .NET WPF', role: 'Desktop App' },
                  { icon: 'storage', name: 'MS SQL + MongoDB', role: 'Database Layer' },
                  { icon: 'folder_open', name: 'IPFS', role: 'Distributed Storage' },
                  { icon: 'qr_code_2', name: 'ECDSA-P256 + QR', role: 'Offline Tokens' },
                ].map((tech, i) => (
                  <div key={i} className="bg-white border border-light-grey rounded-lg p-5 flex items-center gap-4 shadow-sm hover:border-teal transition-colors">
                    <MaterialIcon name={tech.icon} className="text-navy" size={28} />
                    <div>
                      <p className="font-heading font-bold text-sm text-navy leading-tight">{tech.name}</p>
                      <p className="text-[12px] text-mid-grey">{tech.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
            <div className="reveal">
              <p className="text-teal font-heading font-semibold text-[12px] tracking-widest uppercase mb-4">ABOUT THE RESEARCH</p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-grey mb-8">Solving a Real National Problem</h2>
              
              <div className="space-y-6 text-mid-grey leading-relaxed">
                <p>
                  Sri Lanka&apos;s citizens currently manage multiple disconnected identification systems - a National Identity Card for general purposes, a separate health ID, a bank KYC process, university cards, and more. Each institution independently collects and stores the same personal data, creating redundancy, inconsistency, and significant security risk.
                </p>
                <p>
                  This research proposes a blockchain-based unified digital identity framework that issues every citizen a single, cryptographically secured digital identity - stored permanently on a Hyperledger Fabric blockchain and verified through device-native FIDO2 biometric authentication without any specialized hardware.
                </p>
                <p>
                  Two novel contributions set this research apart: a smart contract consent registry that enforces field-level data sharing at the blockchain layer, and a signed offline verification token that enables identity checks with zero internet connectivity - both first-of-kind in the context of Sri Lanka&apos;s national identity infrastructure.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-10">
                <div className="bg-gold-light border-l-4 border-gold p-5 rounded-r-lg">
                  <div className="flex items-center gap-2 text-gold mb-2">
                    <MaterialIcon name="star" size={20} />
                    <span className="font-heading font-bold text-sm">Novelty 1 - SO4</span>
                  </div>
                  <p className="text-[13px] text-[#92400E] font-medium leading-snug">
                    Smart Contract Consent Registry - field-level permissions enforced at blockchain layer
                  </p>
                </div>
                <div className="bg-gold-light border-l-4 border-gold p-5 rounded-r-lg">
                  <div className="flex items-center gap-2 text-gold mb-2">
                    <MaterialIcon name="offline_bolt" size={20} />
                    <span className="font-heading font-bold text-sm">Novelty 2 - SO5</span>
                  </div>
                  <p className="text-[13px] text-[#92400E] font-medium leading-snug">
                    Offline Proof Token - ECDSA-signed QR for zero-internet identity verification
                  </p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-light-grey">
              </div>
            </div>

            <div className="relative reveal" style={{ transitionDelay: '200ms' }}>
              <div className="relative w-[85%] aspect-square rounded-xl overflow-hidden border border-light-grey shadow-lg">
                <Image 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80" 
                  alt="Biometric fingerprint authentication"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-12 -right-4 w-[60%] aspect-square rounded-xl overflow-hidden border-4 border-white shadow-2xl z-10">
                <Image 
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80" 
                  alt="Blockchain distributed ledger technology"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Research Team */}
        <section className="bg-off-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              label="THE TEAM"
              title="Research Group 28"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {[
                { name: 'Rathnayaka R.M.S.', id: 'ICT/21/908', spec: 'Software Technology' },
                { name: 'Sathsarani T.R.', id: 'ICT/21/917', spec: 'Software Technology' },
                { name: 'Sandamini K.K.I.', id: 'ICT/21/913', spec: 'Multimedia Technology' },
              ].map((member, i) => (
                <div key={i} className="bg-white border border-light-grey rounded-xl p-10 text-center reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="w-20 h-20 bg-teal-light rounded-full flex items-center justify-center mx-auto mb-6">
                    <MaterialIcon name="person" className="text-teal" size={40} />
                  </div>
                  <h3 className="text-lg font-bold text-dark-grey mb-1">{member.name}</h3>
                  <p className="text-sm text-mid-grey mb-4">{member.id}</p>
                  <span className="inline-block bg-teal-light text-teal text-[12px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
                    {member.spec}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center reveal" style={{ transitionDelay: '400ms' }}>
              <div className="bg-navy text-white rounded-xl p-8 flex flex-col items-center text-center max-w-[400px] w-full shadow-xl">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6">
                  <MaterialIcon name="school" className="text-navy" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-1">Mrs. Sankani Heenkenda</h3>
                <p className="text-white/70 font-medium mb-1">Main Supervisor</p>
                <p className="text-white/50 text-sm">Faculty of Technology, USJ</p>
              </div>
            </div>
          </div>
        </section>

        {/* Get Access Section */}
        <section id="get-access" className="bg-navy py-24 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              label="ACCESS THE SYSTEM"
              title="Start Using the System"
              subtitle="Three ways to access - choose the platform that works best for your role"
              dark
            />

            <div className="grid lg:grid-cols-3 gap-8 mt-16">
              {/* Web App */}
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl reveal">
                <div className="h-1.5 bg-teal w-full"></div>
                <div className="p-10">
                  <MaterialIcon name="language" className="text-teal mb-6" size={56} />
                  <h3 className="text-2xl font-bold text-navy mb-2">Web Application</h3>
                  <p className="text-sm text-mid-grey mb-8">For Citizens, Organizations & Administrators</p>
                  
                  <ul className="space-y-4 mb-10">
                    {[
                      'Full citizen dashboard and consent management',
                      'Organization verification and data access',
                      'System administrator controls',
                    ].map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3 text-[13px] text-mid-grey">
                        <MaterialIcon name="check_circle" className="text-teal shrink-0" size={18} />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-teal text-white py-4 rounded-lg font-heading font-bold flex items-center justify-center gap-2 hover:bg-[#0F766E] transition-all">
                    <MaterialIcon name="open_in_new" size={20} />
                    Open Web App
                  </button>
                </div>
              </div>

              {/* Android App */}
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl reveal" style={{ transitionDelay: '100ms' }}>
                <div className="h-1.5 bg-gold w-full"></div>
                <div className="p-10">
                  <MaterialIcon name="phone_android" className="text-gold mb-6" size={56} />
                  <h3 className="text-2xl font-bold text-navy mb-2">Android App</h3>
                  <p className="text-sm text-mid-grey mb-8">For Citizens on Mobile</p>
                  
                  <ul className="space-y-4 mb-10">
                    {[
                      'Biometric login with device fingerprint',
                      'Accept or decline organization requests',
                      'Generate offline verification QR token',
                    ].map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3 text-[13px] text-mid-grey">
                        <MaterialIcon name="check_circle" className="text-teal shrink-0" size={18} />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-gold text-white py-4 rounded-lg font-heading font-bold flex items-center justify-center gap-2 hover:bg-[#B45309] transition-all">
                    <MaterialIcon name="download" size={20} />
                    Download APK
                  </button>
                </div>
              </div>

              {/* Desktop App */}
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl reveal" style={{ transitionDelay: '200ms' }}>
                <div className="h-1.5 bg-dark-grey w-full"></div>
                <div className="p-10">
                  <MaterialIcon name="desktop_windows" className="text-navy mb-6" size={56} />
                  <h3 className="text-2xl font-bold text-navy mb-2">Desktop Application</h3>
                  <p className="text-sm text-mid-grey mb-8">For Administrators & Government Kiosks</p>
                  
                  <ul className="space-y-4 mb-10">
                    {[
                      'Windows Hello biometric login',
                      'Enrollment approval and identity management',
                      'Offline QR token scanner for kiosk use',
                    ].map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3 text-[13px] text-mid-grey">
                        <MaterialIcon name="check_circle" className="text-teal shrink-0" size={18} />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-navy text-white py-4 rounded-lg font-heading font-bold flex items-center justify-center gap-2 hover:bg-navy-dark transition-all">
                    <MaterialIcon name="download" size={20} />
                    Download for Windows
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-16 flex items-center justify-center gap-3 text-[13px] text-white/50 italic">
              <MaterialIcon name="info" size={18} />
              This system is currently a research prototype. Access links will be activated upon completion of the academic evaluation period.
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy-dark text-white/50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <MaterialIcon name="fingerprint" className="text-teal" size={32} />
                <span className="font-heading font-bold text-xl text-white">SL Digital ID</span>
              </div>
              <p className="text-[13px] leading-relaxed mb-4 max-w-[240px]">
                Blockchain Based Unified Digital Identity System with Biometric Security - A BICT Honours Research
              </p>
              <p className="text-[13px] font-semibold text-white/40">University of Sri Jayewardenepura</p>
            </div>

            <div className="hidden md:block">
              <h4 className="text-[14px] font-semibold text-white/50 uppercase tracking-widest mb-6">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {navLinks.map(link => (
                  <a key={link.name} href={link.href} onClick={(e) => scrollTo(e, link.href)} className="text-[14px] hover:text-white transition-colors">{link.name}</a>
                ))}
                <a href="#get-access" onClick={(e) => scrollTo(e, '#get-access')} className="text-[14px] hover:text-white transition-colors">Get Access</a>
              </div>
            </div>

            <div>
              <h4 className="text-[14px] font-semibold text-white/50 uppercase tracking-widest mb-6">Research Info</h4>
              <div className="space-y-2 text-[13px]">
                <p><span className="text-white/30">Group:</span> G28</p>
                <p><span className="text-white/30">Year:</span> 2025</p>
                <p><span className="text-white/30">Degree:</span> BICT Honours</p>
                <p><span className="text-white/30">Department:</span> ICT, Faculty of Technology</p>
                <p><span className="text-white/30">Supervisor:</span> Mrs. Sankani Heenkenda</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-[12px] text-white/35">
            <p>© 2025 Group G28 · University of Sri Jayewardenepura. Research Prototype.</p>
            <p>Built with Hyperledger Fabric · FIDO2 · React · Flutter</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
