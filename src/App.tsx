/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

// --- IMAGE URLS ---
const HERO_IMAGE = '/assets/aistudio/Gemini_Generated_Image_6bsusd6bsusd6bsu_d3a6caeb.png';
const SECTION2_IMAGE = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114219_414dfe80-f15c-4e25-bf52-b13721f4bd88.png&w=1280&q=85';
const SECTION3_IMG1 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115253_c19ab167-8dd5-48b4-967d-b9f0d9d6e8fb.png&w=1280&q=85';
const SECTION3_IMG2 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115237_fc519057-6e87-4abf-999a-9610b8b085b4.png&w=1280&q=85';
const SECTION3_BG = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114355_752ba9e6-0942-4abb-9047-5d9bb16632e9.png&w=1280&q=85';
const DR_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.15.41_AM_0f942a50.jpeg';

// --- CLINIC & WHATSAPP CONSTANTS ---
const CLINIC_ADDRESS = 'Shop No. 6, Crystal Colony, Soona Wala Agiary Ln, Mahim West, Mahim, Mumbai, Maharashtra 400016';
const CLINIC_HOURS = 'Mon–Sun, 9:00 AM – 10:00 PM';
const CLINIC_PHONE = '+91 70200 05675';
const WHATSAPP_NUMBER = '917020005675';

const getWhatsAppUrl = (message = 'Hello Dr. Allwani, I would like to inquire about dental treatment at your clinic.') => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const WhatsAppIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.82 14.16c-.24.67-1.39 1.29-1.92 1.37-.51.08-1.17.11-3.37-.8-2.68-1.11-4.4-3.85-4.54-4.03-.13-.18-1.08-1.44-1.08-2.74 0-1.3.68-1.94.92-2.2.24-.26.53-.33.71-.33.18 0 .36 0 .51.01.16.01.38-.06.59.45.22.53.75 1.83.82 1.97.07.14.12.31.02.5-.09.18-.14.3-.28.46-.14.16-.3.35-.43.47-.14.14-.29.3-.13.58.17.28.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.41.28.14.45.12.62-.07.17-.19.72-.84.92-1.13.19-.28.39-.24.66-.14.26.09 1.68.79 1.97.94.29.14.48.22.55.34.07.13.07.75-.17 1.42z" />
  </svg>
);

// --- DATA CONSTANTS ---
const featureBars = ['Advanced Dentistry', 'High Quality Equipment', 'Friendly Staff'];

const services = [
  { name: 'Root\nCanals', num: '01', active: true },
  { name: 'Dental\nCrowns', num: '02', active: false },
  { name: 'Teeth\nWhitening', num: '03', active: false },
  { name: 'Dental\nImplants', num: '04', active: false },
];

const testimonials = [
  {
    name: 'Tasmiya Mirza',
    procedure: 'General Consultation & Care',
    quote: 'I had a really good experience at Dr. Allwani’s clinic. The doctors were very professional, understanding, and took the time to listen to my concerns and explain everything clearly. I’m very happy with my experience and would definitely recommend the clinic to others.',
    rating: 5,
    location: 'Patient',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
  },
  {
    name: 'Avani Sanghavi',
    procedure: 'Smile Correction & Dental Work',
    quote: 'My search for best dentist ended here after getting the treatment by Dr. Vikas. Botched up work in my mouth was corrected by him with so much precision! Ethical practice he believes in. Not fleecing patients. Not much waiting for patients with planned appointments. I would highly recommend his name for any dental issues. Clinic is well maintained and due care taken for hygiene.',
    rating: 5,
    location: 'Patient',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80',
  },
  {
    name: 'Sanjay Bajaj',
    procedure: 'Root Canals & Caps',
    quote: 'Excellent experience! Dr. Vikas Allwani and his wife provided fantastic care for both me and my wife. From routine cleanings to complex work like root canals and caps, everything was handled with great precision and kindness. The clinic is professional and the results are perfect. Five stars!',
    rating: 5,
    location: 'Patient',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'Simran Jadhav',
    procedure: 'Painless Root Canal',
    quote: 'I walked in nervous with severe tooth pain, and Dr Vikas explained every step calmly before starting. The root canal was completely painless and the clinic is spotless. Easily the most reassuring dental visit I have had in Mumbai.',
    rating: 5,
    location: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  },
  {
    name: 'Prakash K.',
    procedure: 'Dental Implants',
    quote: 'Got two dental implants done by Dr Vikas Allwani. Everything from digital scans to final crown fitting was transparent, punctual, and hygienic. Knowing they are open even on Sundays made scheduling around work effortless.',
    rating: 5,
    location: 'Patient',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
  {
    name: 'Francis Fernandes',
    procedure: 'Root Canal & Caps',
    quote: 'I underwent root canal in dr allwanis dental clinic and also had to fix caps they took utmost care of everything and did everything very well. Special thanks to Dr. Priyanka Allwani and Dr Vikas Allwani who did everything with great care I highly recommend Dr. Allwanis clinic to whoever has dental issues.',
    rating: 5,
    location: 'Patient',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
];

const galleryItems = [
  {
    id: 1,
    title: 'Expert Dental Consultation Team',
    category: 'Clinic',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.13.29_AM_a2f045d4.jpeg',
    description: 'Our expert dental team collaborating on comprehensive patient treatment plans.',
  },
  {
    id: 2,
    title: 'Patient Care with Dr. Allwani',
    category: 'Veneers',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.12.11_AM_7f782b29.jpeg',
    description: 'Providing attentive, gentle care during restorative dental procedures.',
  },
  {
    id: 3,
    title: 'Active Patient Treatments',
    category: 'Implants',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.10.45_AM_cda27100.jpeg',
    description: 'Experienced dental surgeons performing precise restorative and surgical procedures.',
  },
  {
    id: 4,
    title: 'Comprehensive Dental Care',
    category: 'Crowns',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.10.09_AM_6cf6d586.jpeg',
    description: 'Ongoing treatments delivered with utmost safety protocols and expert precision.',
  },
  {
    id: 5,
    title: 'Modern Clinic Operatory Suite',
    category: 'Clinic',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.10.28_AM_924b1561.jpeg',
    description: 'Advanced operatory room outfitted with ergonomic dental chairs and digital diagnostics.',
  },
  {
    id: 6,
    title: 'Happy Young Patient Smile',
    category: 'Clinic',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.37_AM_c28b58d0.jpeg',
    description: 'Ensuring pediatric and family dental visits are comfortable and stress-free.',
  },
  {
    id: 7,
    title: 'Joyful Pediatric Dental Visit',
    category: 'Clinic',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.16_AM_52a528fb.jpeg',
    description: 'Creating positive dental experiences for young patients with a friendly team.',
  },
  {
    id: 8,
    title: 'Successful Dental Procedure & Patient Success',
    category: 'Implants',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.15.41_AM_788d103d.jpeg',
    description: 'Patient celebrating a successful dental treatment with Dr. Allwani and clinical staff.',
  },
];

// --- CUSTOM HOOKS & COMPONENTS ---

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function useImageWidth(bgImage: string, sectionHeight: number) {
  const [imageWidth, setImageWidth] = useState(1280);
  useEffect(() => {
    if (!sectionHeight) return;
    const img = new Image();
    img.src = bgImage;
    img.onload = () => {
      if (img.naturalHeight > 0) {
        const renderWidth = img.naturalWidth * (sectionHeight / img.naturalHeight);
        setImageWidth(renderWidth);
      }
    };
  }, [bgImage, sectionHeight]);
  return imageWidth;
}

function useMaskPositions(sectionRef: React.RefObject<HTMLElement | null>, cardCount: number) {
  const [positions, setPositions] = useState<{ x: number; y: number; sw: number; sh: number }[]>(
    Array(cardCount).fill({ x: 0, y: 0, sw: 1, sh: 1 })
  );
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const secEl = sectionRef.current;
    if (!secEl) return;

    const update = () => {
      const secRect = secEl.getBoundingClientRect();
      const sw = secRect.width;
      const sh = secRect.height;
      const newPos = cardRefs.current.map((cardEl) => {
        if (!cardEl) return { x: 0, y: 0, sw, sh };
        const cardRect = cardEl.getBoundingClientRect();
        return {
          x: cardRect.left - secRect.left,
          y: cardRect.top - secRect.top,
          sw,
          sh,
        };
      });
      setPositions(newPos);
    };

    update();
    const observer = new ResizeObserver(() => update());
    observer.observe(secEl);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [sectionRef, cardCount]);

  return { positions, cardRefs };
}

interface MaskedCardProps {
  bgImage: string;
  position: { x: number; y: number; sw: number; sh: number };
  imageWidth: number;
  focalX: number;
  className?: string;
  children?: React.ReactNode;
  cardRef?: (el: HTMLElement | null) => void;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const MaskedCard: React.FC<MaskedCardProps> = ({
  bgImage,
  position,
  imageWidth,
  focalX,
  className = '',
  children,
  cardRef,
  style = {},
  onClick,
}) => {
  const overflow = imageWidth > position.sw ? imageWidth - position.sw : 0;
  const focalOffset = overflow * focalX;
  const bgPosX = position.x + focalOffset;
  const bgPosY = position.y;

  return (
    <div
      ref={cardRef}
      className={className}
      onClick={onClick}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: `auto ${position.sh}px`,
        backgroundPosition: `-${bgPosX}px -${bgPosY}px`,
        backgroundRepeat: 'no-repeat',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

function useStaggeredReveal(count: number, threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const getAnimStyle = (index: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms`,
  });

  return { containerRef, getAnimStyle, visible };
}

// --- SPLASH SCREEN ---
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current <= 100) {
        setCount(current);
      }
      if (current === 100) {
        clearInterval(interval);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            onComplete();
          }, 700);
        }, 200);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-white flex items-end justify-start transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-7xl md:text-9xl font-bold tabular-nums p-6 md:p-10 leading-none text-black">
        {count}
      </div>
    </div>
  );
}

// --- BOOKING MODAL ---
function BookingModal({ isOpen, onClose, defaultService = '' }: { isOpen: boolean; onClose: () => void; defaultService?: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || 'Dental Veneers');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 md:p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-black font-bold hover:bg-neutral-200 transition-colors"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-black mb-2">Appointment Requested!</h3>
            <p className="text-neutral-600 text-sm mb-6">
              Thank you, {name}. We have received your booking request for {service} on {date || 'upcoming date'}. Our team will contact you shortly to confirm.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={getWhatsAppUrl(`Hello Dr. Allwani, I just requested an appointment for ${service} on ${date || 'upcoming date'} under name ${name}. Please confirm my slot.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] text-white rounded-full font-bold text-sm hover:bg-[#20ba59] transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Confirm Faster on WhatsApp
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full px-6 py-3 bg-neutral-100 text-neutral-800 rounded-full font-semibold hover:bg-neutral-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-black mb-1">Book Appointment</h3>
            <p className="text-neutral-500 text-xs mb-2">Schedule your visit with our expert dental team.</p>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Select Service</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-black bg-white"
              >
                <option value="Root Canals">Root Canals</option>
                <option value="Dental Veneers">Dental Veneers</option>
                <option value="Dental Crowns">Dental Crowns</option>
                <option value="Teeth Whitening">Teeth Whitening</option>
                <option value="Dental Implants">Dental Implants</option>
                <option value="General Consultation">General Consultation</option>
                <option value="Smile Makeover">Smile Makeover</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Preferred Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 bg-black text-white rounded-full font-semibold hover:bg-neutral-800 transition-colors"
            >
              Confirm Booking
            </button>
            <a
              href={getWhatsAppUrl(`Hello Dr. Allwani, I would like to book an appointment.\nName: ${name || 'Patient'}\nPhone: ${phone || 'Not provided'}\nService: ${service}\nPreferred Date: ${date || 'Flexible'}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20ba59] transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Book Directly on WhatsApp
            </a>
          </form>
        )}
      </div>
    </div>
  );
}

// --- GALLERY LIGHTBOX MODAL ---
function GalleryModal({ item, onClose }: { item: typeof galleryItems[0] | null; onClose: () => void }) {
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center font-bold hover:bg-black transition-colors"
        >
          ✕
        </button>
        <div className="h-72 md:h-96 w-full overflow-hidden bg-black">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 md:p-8">
          <span className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-1 block">{item.category}</span>
          <h3 className="text-2xl font-bold text-black mb-2">{item.title}</h3>
          <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

// --- DOCTOR MODAL ---
function DoctorModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 relative shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-neutral-100 text-black flex items-center justify-center font-bold hover:bg-neutral-200 transition-colors cursor-pointer"
        >
          ✕
        </button>
        <div className="w-full h-48 md:h-56 rounded-xl overflow-hidden mb-6 shadow-inner">
          <img src={HERO_IMAGE} alt="Dr. Vikas Allwani" className="w-full h-full object-cover object-center md:object-top" />
        </div>
        <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold block mb-1">Founder & Lead Specialist</span>
        <h3 className="text-2xl font-bold text-black mb-3">Dr. Vikas Allwani</h3>
        <p className="text-neutral-700 text-sm leading-relaxed mb-6">
          Dr. Vikas Allwani founded Allwani Dental to create a calm alternative to high-volume dental clinics. With over fourteen years of clinical specialization in prosthodontics, ceramic aesthetics, and guided implantology, every consultation begins by listening carefully to your comfort goals and long-term oral health.
        </p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-stone-50 p-3 rounded-xl border border-neutral-200">
            <h4 className="font-bold text-black text-xs mb-1">Experience</h4>
            <p className="text-xs text-neutral-600">14+ Years Clinical Practice</p>
          </div>
          <div className="bg-stone-50 p-3 rounded-xl border border-neutral-200">
            <h4 className="font-bold text-black text-xs mb-1">Specialization</h4>
            <p className="text-xs text-neutral-600">Prosthodontics & Implants</p>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <a
            href={getWhatsAppUrl('Hello Dr. Vikas Allwani, I would like to consult with you directly regarding my dental care.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20ba59] transition-colors cursor-pointer flex items-center justify-center gap-2 text-sm shadow-sm"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WhatsApp Dr. Allwani Directly
          </a>
          <button
            onClick={onClose}
            className="w-full py-3 bg-neutral-100 text-neutral-800 rounded-full font-semibold hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// --- FLOATING WHATSAPP WIDGET ---
function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const handleSend = (msgText: string) => {
    const textToSend = msgText || 'Hello Dr. Allwani, I would like to book a dental consultation.';
    window.open(getWhatsAppUrl(textToSend), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={HERO_IMAGE}
                  alt="Dr. Allwani"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Dr. Allwani’s Clinic</h4>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  Online &bull; Mon–Sun 9AM–10PM
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white text-lg font-bold p-1 cursor-pointer"
              aria-label="Close WhatsApp chat"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#ECE5DD] flex flex-col gap-2.5 max-h-72 overflow-y-auto">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-xs text-xs text-neutral-800 leading-relaxed max-w-[92%]">
              👋 Hello! Welcome to Dr. Allwani’s Dental Clinic &amp; Implant Centre, Mahim West, Mumbai.
              <br /><br />
              How can we assist your dental care today?
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-col gap-1.5 mt-1">
              <button
                onClick={() => handleSend('Hello Dr. Allwani, I would like to schedule an appointment.')}
                className="text-left text-xs font-semibold bg-white/95 hover:bg-white text-neutral-900 px-3 py-2 rounded-xl shadow-xs border border-emerald-600/30 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>📅 Book Appointment</span>
                <span className="text-emerald-700 text-xs">→</span>
              </button>
              <button
                onClick={() => handleSend('Hello Dr. Allwani, I would like to inquire about Root Canals and Dental Implants.')}
                className="text-left text-xs font-semibold bg-white/95 hover:bg-white text-neutral-900 px-3 py-2 rounded-xl shadow-xs border border-emerald-600/30 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>🦷 Root Canal &amp; Implant Inquiry</span>
                <span className="text-emerald-700 text-xs">→</span>
              </button>
              <button
                onClick={() => handleSend('URGENT: Hello Dr. Allwani, I am facing severe tooth pain and need emergency attention.')}
                className="text-left text-xs font-semibold bg-white/95 hover:bg-white text-red-700 px-3 py-2 rounded-xl shadow-xs border border-red-300 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>🚨 Emergency Dental Help</span>
                <span className="text-red-700 text-xs">→</span>
              </button>
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-2.5 bg-white border-t border-neutral-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSend(customMsg);
                }
              }}
              className="flex-1 text-xs px-3 py-2 rounded-xl border border-neutral-200 focus:outline-none focus:border-emerald-600"
            />
            <button
              onClick={() => handleSend(customMsg)}
              className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#20ba59] transition-colors shrink-0 shadow-sm cursor-pointer"
              aria-label="Send message"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-100 border-2 border-white"></span>
        </span>
        <WhatsAppIcon className="w-6 h-6 text-white" />
        <span className="font-bold text-xs tracking-wide hidden sm:inline-block">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
}

// --- NAVBAR ---
function Navbar({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    if (id === 'section-contacts') {
      onOpenBooking();
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-2 md:py-3 bg-white/80 backdrop-blur-md">
        {/* Logo */}
        <div
          className="flex flex-col cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-extrabold uppercase tracking-tight leading-none text-black">
              Allwani
            </span>
            <span className="text-base md:text-lg font-bold uppercase tracking-tight leading-none text-neutral-800 -mt-1">
              Dental
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {[
            { label: 'Home', id: 'section-home' },
            { label: 'Services', id: 'section-services' },
            { label: 'Gallery', id: 'section-gallery' },
            { label: 'Testimonials', id: 'section-testimonials' },
            { label: 'About', id: 'section-about' },
            { label: 'Location', id: 'section-location' },
            { label: 'Contacts', id: 'section-contacts' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-semibold text-neutral-800 hover:text-black transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <a
            href={getWhatsAppUrl('Hello Dr. Allwani, I would like to inquire about an appointment.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#25D366] text-white rounded-full text-xs font-bold hover:bg-[#20ba59] transition-all shadow-sm"
            title="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer ml-1"
          >
            Book Visit
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 flex items-center justify-center relative focus:outline-none"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={`absolute h-0.5 w-6 bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                menuOpen ? 'rotate-45 translate-y-2.5' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 bg-black rounded-full top-2 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 bg-black rounded-full top-4 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                menuOpen ? '-rotate-45 translate-y-[-2.5]' : 'translate-y-1'
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-500 md:hidden ${
          menuOpen ? 'opacity-150 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col justify-between p-8 pt-24 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-6">
            {[
              { label: 'Home', id: 'section-home' },
              { label: 'Services', id: 'section-services' },
              { label: 'Gallery', id: 'section-gallery' },
              { label: 'Testimonials', id: 'section-testimonials' },
              { label: 'About', id: 'section-about' },
              { label: 'Location', id: 'section-location' },
              { label: 'Contacts', id: 'section-contacts' },
            ].map((item, i) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-2xl font-bold text-black hover:text-neutral-500 transition-colors"
                style={{
                  transitionDelay: `${100 + i * 60}ms`,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-neutral-200">
            <a
              href={getWhatsAppUrl('Hello Dr. Allwani, I am contacting you for an emergency dental consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white rounded-full text-sm font-semibold hover:bg-[#20ba59] transition-colors mb-3 shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Chat on WhatsApp: +91 70200 05675
            </a>
            <span
              onClick={() => alert("Clinic Contact: +91 70200 05675. Open Mon–Sun 9:00 AM – 10:00 PM.")}
              className="block text-sm font-semibold text-black mb-4 cursor-pointer text-center"
            >
              Hotline: +91 70200 05675
            </span>
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full px-6 py-4 bg-black rounded-full text-white text-sm font-semibold hover:bg-neutral-800 transition-colors duration-200 cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// --- MAIN APP COMPONENT ---
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('Root Canals');
  const [activeService, setActiveService] = useState(0);
  const [doctorModalOpen, setDoctorModalOpen] = useState(false);

  // Testimonials carousel state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Gallery state
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<typeof galleryItems[0] | null>(null);
  const filteredGallery = activeCategory === 'All' ? galleryItems : galleryItems.filter(item => item.category === activeCategory);

  // Auto advance carousel every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Section 1 refs & hooks
  const section1Ref = useRef<HTMLElement | null>(null);
  const s1Reveal = useStaggeredReveal(4);
  const [s1Height, setS1Height] = useState(window.innerHeight);

  useEffect(() => {
    const updateH = () => {
      if (section1Ref.current) {
        setS1Height(section1Ref.current.clientHeight);
      }
    };
    updateH();
    window.addEventListener('resize', updateH);
    return () => window.removeEventListener('resize', updateH);
  }, []);

  const s1ImageWidth = useImageWidth(HERO_IMAGE, s1Height);
  const { positions: s1Positions, cardRefs: s1CardRefs } = useMaskPositions(section1Ref, 4);
  const isMobile = useIsMobile();

  // Section 2 refs & hooks
  const section2Ref = useRef<HTMLElement | null>(null);
  const s2Reveal = useStaggeredReveal(4);
  const [s2Height, setS2Height] = useState(window.innerHeight);

  useEffect(() => {
    const updateH = () => {
      if (section2Ref.current) {
        setS2Height(section2Ref.current.clientHeight);
      }
    };
    updateH();
    window.addEventListener('resize', updateH);
    return () => window.removeEventListener('resize', updateH);
  }, []);

  const s2ImageWidth = useImageWidth(SECTION2_IMAGE, s2Height);
  const { positions: s2Positions, cardRefs: s2CardRefs } = useMaskPositions(section2Ref, 4);

  // Section 3 & Testimonials & Gallery hooks
  const s3Reveal = useStaggeredReveal(4);
  const testReveal = useStaggeredReveal(2);
  const galleryReveal = useStaggeredReveal(2);

  return (
    <div className="bg-white">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} defaultService={bookingService} />
      <GalleryModal item={selectedGalleryItem} onClose={() => setSelectedGalleryItem(null)} />
      <DoctorModal isOpen={doctorModalOpen} onClose={() => setDoctorModalOpen(false)} />
      <FloatingWhatsApp />

      {/* SECTION 1 - HOME / HERO */}
      <section
        ref={(node) => {
          section1Ref.current = node;
          s1Reveal.containerRef.current = node;
        }}
        id="section-home"
        className={`${isMobile ? 'min-h-screen py-20 px-3 gap-3 h-auto overflow-y-auto' : 'h-screen overflow-hidden pt-24 px-5 pb-2 gap-2'} w-full flex flex-col bg-white`}
      >
        {isMobile ? (
          /* MOBILE HERO LAYOUT */
          <>
            <div className="w-full rounded-2xl overflow-hidden relative shadow-md bg-stone-100 min-h-[460px] flex flex-col justify-between">
              <img
                src={HERO_IMAGE}
                alt="Dr. Allwani"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
              <div className="relative z-10 p-5 text-white text-xs font-semibold leading-relaxed max-w-[280px]">
                We wish to provide professional dental services that match the current technologies
              </div>
              <div className="relative z-10 p-5 flex items-end justify-between gap-2">
                <div>
                  <span className="block text-white/90 text-xs font-semibold mb-1">
                    Trusted Dentist in Mahim West, Mumbai
                  </span>
                  <h1 className="text-white text-4xl sm:text-5xl font-bold tracking-tight leading-none">
                    Dental Care
                  </h1>
                </div>
                <button
                  onClick={() => {
                    setBookingService('General Consultation');
                    setBookingOpen(true);
                  }}
                  className="bg-white text-black px-4 py-2.5 rounded-full font-bold text-xs shadow-lg hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer"
                >
                  Free Consultation
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full mt-1">
              {featureBars.map((bar) => (
                <div
                  key={bar}
                  className="w-full h-14 bg-stone-50 border border-neutral-200 rounded-xl flex items-center justify-center text-black text-base font-bold shadow-sm"
                >
                  {bar}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* DESKTOP HERO LAYOUT (UNCHANGED) */
          <>
            {/* 3 Feature Bars */}
            {featureBars.map((bar, i) => (
              <div key={bar} style={s1Reveal.getAnimStyle(i)}>
                <MaskedCard
                  bgImage={HERO_IMAGE}
                  position={s1Positions[i]}
                  imageWidth={s1ImageWidth}
                  focalX={1.05}
                  cardRef={(el) => (s1CardRefs.current[i] = el)}
                  className="w-full h-20 shrink-0 rounded-2xl overflow-hidden relative shadow-sm"
                >
                  <div className="absolute inset-0 bg-white/15 backdrop-blur-[2px]" />
                  <span className="flex items-center justify-center h-full text-black text-3xl font-bold text-center relative z-10">
                    {bar}
                  </span>
                </MaskedCard>
              </div>
            ))}

            {/* Main Hero Card */}
            <div style={s1Reveal.getAnimStyle(3)} className="w-full flex-1 min-h-0 flex flex-col">
              <MaskedCard
                bgImage={HERO_IMAGE}
                position={s1Positions[3]}
                imageWidth={s1ImageWidth}
                focalX={1.05}
                cardRef={(el) => (s1CardRefs.current[3] = el)}
                className="w-full flex-1 min-h-0 rounded-2xl overflow-hidden relative flex flex-col justify-between shadow-sm"
              >
                <div className="absolute top-7 left-7 text-black text-sm font-semibold leading-5 max-w-[300px] z-10">
                  We wish to provide professional dental services<br />that match the current technologies
                </div>
                <div className="absolute bottom-8 left-4 z-10">
                  <span className="block text-black text-sm font-semibold mb-2">
                    Trusted Dentist in Mahim West, Mumbai
                  </span>
                  <h1 className="text-black text-[clamp(3rem,11vw,11rem)] font-bold leading-[0.79] tracking-tight">
                    Dental<br />Care
                  </h1>
                </div>
                <div
                  onClick={() => {
                    setBookingService('General Consultation');
                    setBookingOpen(true);
                  }}
                  className="absolute bottom-10 right-8 bg-white/90 backdrop-blur-md px-5 py-3 rounded-full text-black font-bold text-sm z-10 cursor-pointer hover:scale-105 transition-transform shadow-md"
                >
                  Free Consultation
                </div>
              </MaskedCard>
            </div>
          </>
        )}
      </section>

      {/* SECTION 2 - SERVICES / SMILE GALLERY */}
      <section
        ref={(node) => {
          section2Ref.current = node;
          s2Reveal.containerRef.current = node;
        }}
        id="section-services"
        className="min-h-screen md:h-screen w-full overflow-hidden flex flex-col pt-1.5 md:pt-2 px-3 md:px-5 pb-1.5 md:pb-2 gap-1.5 md:gap-2"
      >
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 grid-rows-[auto_auto_auto_auto] md:grid-rows-[1fr_1fr_0.8fr] gap-1.5 md:gap-2">
          {/* Card 0 - Top Left ("Smile Gallery") */}
          <div style={s2Reveal.getAnimStyle(0)}>
            <MaskedCard
              bgImage={SECTION2_IMAGE}
              position={s2Positions[0]}
              imageWidth={s2ImageWidth}
              focalX={isMobile ? 0.65 : 0.8}
              cardRef={(el) => (s2CardRefs.current[0] = el)}
              className="rounded-xl md:rounded-2xl overflow-hidden relative min-h-[160px] md:min-h-0 h-full w-full shadow-sm"
            >
              <h2 className="absolute top-4 left-5 md:top-6 md:left-7 text-white md:text-black text-2xl md:text-3xl font-bold z-10">
                Smile Gallery
              </h2>
              <p className="absolute bottom-4 left-5 md:bottom-6 md:left-7 text-white md:text-black text-xs md:text-sm font-semibold z-10">
                Our cosmetic dental work
              </p>
            </MaskedCard>
          </div>

          {/* Card 1 - Top Right */}
          <div style={s2Reveal.getAnimStyle(1)} className="md:row-span-2 h-full">
            <MaskedCard
              bgImage={SECTION2_IMAGE}
              position={s2Positions[1]}
              imageWidth={s2ImageWidth}
              focalX={isMobile ? 0.65 : 0.8}
              cardRef={(el) => (s2CardRefs.current[1] = el)}
              className="rounded-xl md:rounded-2xl overflow-hidden relative min-h-[200px] md:min-h-0 h-full w-full shadow-sm"
            >
              <div className="absolute inset-0 bg-black/20 md:bg-transparent" />
              <p className="absolute bottom-16 left-5 md:bottom-20 md:left-7 text-white text-xs md:text-sm font-semibold leading-4 md:leading-5 z-10">
                If you want a gorgeous smile,<br />call us to ask about a smile makeover.
              </p>
              <button
                onClick={() => {
                  setBookingService('Smile Makeover');
                  setBookingOpen(true);
                }}
                className="absolute bottom-4 right-4 md:bottom-6 md:right-6 px-5 py-3 md:px-8 md:py-5 bg-white rounded-full text-black text-base md:text-xl font-bold z-10 hover:scale-105 transition-transform shadow-lg cursor-pointer"
              >
                Call Us
              </button>
            </MaskedCard>
          </div>

          {/* Card 2 - Bottom Left ("Smile makeover") */}
          <div style={s2Reveal.getAnimStyle(2)}>
            <MaskedCard
              bgImage={SECTION2_IMAGE}
              position={s2Positions[2]}
              imageWidth={s2ImageWidth}
              focalX={isMobile ? 0.65 : 0.8}
              cardRef={(el) => (s2CardRefs.current[2] = el)}
              className="rounded-xl md:rounded-2xl overflow-hidden relative min-h-[160px] md:min-h-0 h-full w-full shadow-sm"
            >
              <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
              <h3 className="absolute top-4 left-5 md:top-6 md:left-7 text-white md:text-black text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.9] z-10">
                Smile<br />makeover
              </h3>
            </MaskedCard>
          </div>

          {/* Card 3 - Bottom Full Width (Services) */}
          <div style={s2Reveal.getAnimStyle(3)} className="col-span-1 md:col-span-2">
            <MaskedCard
              bgImage={SECTION2_IMAGE}
              position={s2Positions[3]}
              imageWidth={s2ImageWidth}
              focalX={isMobile ? 0.65 : 0.8}
              cardRef={(el) => (s2CardRefs.current[3] = el)}
              className="rounded-xl md:rounded-2xl overflow-hidden relative min-h-[250px] md:min-h-0 h-full w-full shadow-sm"
            >
              <div className="absolute inset-0 z-10 flex flex-wrap md:flex-nowrap gap-1.5 md:gap-2 p-2 md:p-3 items-stretch overflow-y-auto md:overflow-hidden">
                {services.map((svc, idx) => (
                  <div
                    key={svc.name}
                    onClick={() => {
                      setActiveService(idx);
                      setBookingService(svc.name.replace('\n', ' '));
                    }}
                    className={`flex-1 min-w-[calc(50%-4px)] md:min-w-0 rounded-xl md:rounded-2xl p-3 md:p-5 flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                      activeService === idx
                        ? 'bg-white/95 backdrop-blur-md shadow-xl scale-[1.02]'
                        : 'bg-white/25 backdrop-blur-xl hover:bg-white/40'
                    }`}
                  >
                    <h4
                      className={`text-lg md:text-2xl lg:text-3xl font-bold leading-[1.05] whitespace-pre-line ${
                        activeService === idx ? 'text-black' : 'text-white'
                      }`}
                    >
                      {svc.name}
                    </h4>
                    {svc.num && (
                      <span
                        className={`self-end w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full border flex items-center justify-center text-xs md:text-sm font-semibold shrink-0 mt-2 ${
                          activeService === idx ? 'border-black text-black' : 'border-white text-white'
                        }`}
                      >
                        {svc.num}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </MaskedCard>
          </div>
        </div>
      </section>

      {/* SECTION - GALLERY PAGE */}
      <section
        ref={galleryReveal.containerRef as React.RefObject<HTMLElement>}
        id="section-gallery"
        className="min-h-screen md:h-screen w-full overflow-hidden flex flex-col pt-1.5 md:pt-2 px-3 md:px-5 pb-1.5 md:pb-2 gap-1.5 md:gap-2"
      >
        <div className="flex-1 min-h-0 bg-stone-50 rounded-xl md:rounded-2xl p-5 md:p-10 flex flex-col shadow-sm overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight">Clinical Gallery</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto pb-4">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedGalleryItem(item)}
                style={galleryReveal.getAnimStyle(index % 3)}
                className="group relative rounded-xl overflow-hidden bg-white shadow-md cursor-pointer aspect-[4/3] flex flex-col justify-end"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="relative z-10 p-5 flex flex-col justify-end">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-300 mb-1">{item.category}</span>
                  <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION - TESTIMONIALS */}
      <section
        ref={testReveal.containerRef as React.RefObject<HTMLElement>}
        id="section-testimonials"
        className="min-h-screen md:h-screen w-full overflow-hidden flex flex-col pt-1.5 md:pt-2 px-3 md:px-5 pb-1.5 md:pb-2 gap-1.5 md:gap-2"
      >
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-3 gap-1.5 md:gap-2">
          {/* Header Card (Left on desktop) */}
          <div
            style={testReveal.getAnimStyle(0)}
            className="rounded-xl md:rounded-2xl bg-stone-950 text-white p-6 md:p-10 flex flex-col justify-between md:col-span-1 shadow-sm min-h-[220px] md:min-h-0"
          >
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold block mb-2">Success Stories</span>
              <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
                Patient<br />Reviews
              </h2>
            </div>
            <p className="text-sm text-neutral-300 mt-4">
              Read authentic experiences from patients who entrusted us with their smiles and dental health.
            </p>
          </div>

          {/* Carousel Card (Right 2 cols on desktop) */}
          <div
            style={testReveal.getAnimStyle(1)}
            className="rounded-xl md:rounded-2xl bg-stone-50 p-6 md:p-12 flex flex-col justify-between md:col-span-2 shadow-sm min-h-[320px] md:min-h-0 relative overflow-hidden"
          >
            {/* Background decorative quote watermark */}
            <div className="absolute right-6 top-4 text-9xl font-serif text-neutral-200 select-none pointer-events-none leading-none">
              “
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-4 md:mb-6">
                  {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                    <span key={i} className="text-amber-500 text-lg md:text-xl">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl md:text-3xl font-medium text-black leading-snug mb-6 md:mb-8 min-h-[110px]">
                  &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-neutral-200">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover shadow-md"
                  />
                  <div>
                    <h3 className="text-base md:text-xl font-bold text-black">{testimonials[currentTestimonial].name}</h3>
                    <p className="text-xs md:text-sm font-semibold text-neutral-600">
                      {testimonials[currentTestimonial].procedure} &bull; <span className="text-neutral-500">{testimonials[currentTestimonial].location}</span>
                    </p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                    aria-label="Next testimonial"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 md:hidden">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentTestimonial === i ? 'bg-black w-6' : 'bg-neutral-300'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* SECTION 3 - ABOUT & IMPLANT DENTISTRY */}
      <section
        ref={s3Reveal.containerRef as React.RefObject<HTMLElement>}
        id="section-about"
        className="min-h-screen md:h-screen w-full overflow-hidden flex flex-col pt-1.5 md:pt-2 px-3 md:px-5 pb-1.5 md:pb-2 gap-1.5 md:gap-2"
      >
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-1.5 md:gap-2">
          {/* Left Column */}
          <div className="flex flex-col gap-1.5 md:gap-2 flex-1 min-h-0">
            {/* 1. Heading Card */}
            <div
              style={s3Reveal.getAnimStyle(0)}
              className="rounded-xl md:rounded-2xl bg-stone-50 p-5 md:p-6 flex flex-col justify-between flex-[1.2] min-h-[220px] md:min-h-0 shadow-sm"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block mb-1">About Our Founder</span>
                <h2 className="text-xl md:text-2xl font-bold text-black mb-1.5">
                  Dr. Vikas Allwani
                </h2>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed line-clamp-3">
                  Dr. Vikas Allwani founded Allwani Dental to create a calm alternative to high-volume dental clinics. With over fourteen years of clinical specialization in prosthodontics, ceramic aesthetics, and guided implantology, every consultation begins by listening carefully to your comfort goals and long-term oral health.
                </p>
              </div>
              <button
                onClick={() => setDoctorModalOpen(true)}
                className="mt-2 px-5 py-2.5 bg-black text-white rounded-full font-bold text-xs hover:bg-neutral-800 transition-colors w-max cursor-pointer shadow-sm"
              >
                See Doctor Information
              </button>
            </div>

            {/* 2. Two Image Cards Side by Side */}
            <div
              style={s3Reveal.getAnimStyle(1)}
              className="flex gap-1.5 md:gap-2 flex-1 min-h-[140px] md:min-h-0"
            >
              <div className="flex-1 rounded-xl md:rounded-2xl overflow-hidden shadow-sm">
                <img
                  src={SECTION3_IMG1}
                  alt="Dental implant procedure"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 rounded-xl md:rounded-2xl overflow-hidden shadow-sm">
                <img
                  src={SECTION3_IMG2}
                  alt="Dental restoration"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* 3. Consultation Card */}
            <div
              style={s3Reveal.getAnimStyle(2)}
              id="section-contacts"
              className="rounded-xl md:rounded-2xl bg-zinc-200 p-5 md:p-7 flex items-end justify-between flex-[0.8] min-h-[160px] md:min-h-0 shadow-sm"
            >
              <div>
                <p className="text-xs md:text-sm font-semibold text-neutral-700 mb-2 md:mb-3">Contacts & Consultation</p>
                <h3 className="text-xl md:text-3xl font-bold text-black leading-6 md:leading-8">
                  Dental<br />Restoration<br />Services
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={getWhatsAppUrl('Hello Dr. Allwani, I would like to consult about dental restoration services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 md:px-6 md:py-4 bg-[#25D366] text-white rounded-full text-sm font-bold hover:bg-[#20ba59] transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => {
                    setBookingService('Dental Restoration');
                    setBookingOpen(true);
                  }}
                  className="px-5 py-3 md:px-6 md:py-4 bg-white rounded-full text-black text-sm md:text-base font-bold hover:scale-105 transition-transform shadow-md cursor-pointer"
                >
                  Book Online
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Single Tall Image Card */}
          <div
            style={s3Reveal.getAnimStyle(3)}
            className="rounded-xl md:rounded-2xl overflow-hidden relative min-h-[350px] md:min-h-0 h-full shadow-sm"
          >
            <img src={HERO_IMAGE} alt="Dr. Allwani" className="w-full h-full object-cover object-center md:object-top" />
            <div className="absolute bottom-3 left-3 right-3 md:bottom-5 md:left-5 md:right-5 flex gap-1.5 md:gap-2">
              {/* Overlay Card 1 (white) */}
              <div
                onClick={() => {
                  setBookingService('Dental Implants');
                  setBookingOpen(true);
                }}
                className="flex-1 bg-white rounded-xl md:rounded-2xl p-3 md:p-5 flex flex-col justify-between h-36 md:h-52 cursor-pointer hover:bg-neutral-50 transition-colors shadow-lg"
              >
                <h4 className="text-base md:text-2xl font-bold text-black leading-5 md:leading-7">
                  The Process<br />of Installing<br />Implants
                </h4>
                <div className="self-end w-9 h-9 md:w-12 md:h-12 rounded-full border border-black flex items-center justify-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="rotate-[-45deg]"
                  >
                    <path
                      d="M1 7h12m0 0L8 2m5 5L8 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Overlay Card 2 (glass) */}
              <div
                onClick={() => {
                  setBookingService('Dental Care & Maintenance');
                  setBookingOpen(true);
                }}
                className="flex-1 bg-white/20 backdrop-blur-xl rounded-xl md:rounded-2xl p-3 md:p-5 flex flex-col justify-between h-36 md:h-52 cursor-pointer hover:bg-white/30 transition-colors shadow-lg border border-white/20"
              >
                <h4 className="text-base md:text-2xl font-bold text-white leading-5 md:leading-7">
                  Caring<br />for Dental<br />Implants
                </h4>
                <div className="self-end w-9 h-9 md:w-12 md:h-12 rounded-full border border-white flex items-center justify-center text-white">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="rotate-[-45deg]"
                  >
                    <path
                      d="M1 7h12m0 0L8 2m5 5L8 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION - LOCATION & GOOGLE MAPS */}
      <section
        id="section-location"
        className="min-h-screen md:h-screen w-full overflow-hidden flex flex-col pt-1.5 md:pt-2 px-3 md:px-5 pb-1.5 md:pb-2 gap-1.5 md:gap-2"
      >
        <div className="flex-1 min-h-0 bg-stone-50 rounded-xl md:rounded-2xl p-6 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-sm overflow-y-auto">
          <div className="flex-1 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold block mb-2">Visit Our Clinic</span>
            <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight mb-4">Find Us on Google Maps</h2>
            <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-6">
              Our state-of-the-art dental facility is easily accessible with convenient parking and modern treatment suites. Visit us for your next dental checkup or consultation.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-neutral-800 font-semibold mb-6">
              <p className="flex items-start gap-2">
                <span className="font-bold shrink-0">&bull; Address:</span>
                <span>{CLINIC_ADDRESS}</span>
              </p>
              <p>&bull; Hours: {CLINIC_HOURS}</p>
              <p className="flex items-center gap-2">
                &bull; Phone / WhatsApp:{' '}
                <a
                  href={getWhatsAppUrl('Hello Dr. Allwani, I am reaching out from your clinic website.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline inline-flex items-center gap-1 font-bold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  {CLINIC_PHONE}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://maps.app.goo.gl/aroq4yqCAaQDcR3i6"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-black text-white rounded-full font-bold text-sm hover:bg-neutral-800 transition-colors text-center shadow-md cursor-pointer"
              >
                Open in Google Maps App
              </a>
              <a
                href={getWhatsAppUrl('Hello Dr. Allwani, I need directions to your Mahim West clinic.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-[#25D366] text-white rounded-full font-bold text-sm hover:bg-[#20ba59] transition-colors text-center shadow-md cursor-pointer flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Directions
              </a>
            </div>
          </div>

          <div className="w-full md:w-1/2 h-80 md:h-full rounded-xl md:rounded-2xl overflow-hidden shadow-md relative">
            <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
              <Map
                defaultCenter={{ lat: 19.0403907, lng: 72.8432799 }}
                defaultZoom={16}
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
              >
                <AdvancedMarker position={{ lat: 19.0403907, lng: 72.8432799 }} title="Dr. Allwani’s Dental Clinic & Implant Centre" />
              </Map>
            </APIProvider>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-white px-6 md:px-12 pt-16 pb-12 rounded-t-3xl md:rounded-t-[2.5rem] mt-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold uppercase tracking-tight leading-none text-white">
                Allwani
              </span>
              <span className="text-xl md:text-2xl font-extrabold uppercase tracking-tight leading-none text-neutral-300 -mt-1">
                Dental
              </span>
            </div>
            <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
              Providing professional dental services and advanced healthcare matching the highest modern technologies.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {CLINIC_ADDRESS}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-400">
              <li><a href="#section-home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#section-services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#section-gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#section-testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#section-about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#section-location" className="hover:text-white transition-colors">Location</a></li>
              <li><button onClick={() => setBookingOpen(true)} className="hover:text-white transition-colors text-left cursor-pointer">Contacts & Booking</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4">Working Hours</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-400">
              <li>{CLINIC_HOURS}</li>
              <li className="mt-2 text-white font-semibold">
                Phone / WhatsApp:{' '}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 underline inline-flex items-center gap-1"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  {CLINIC_PHONE}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4">Book Visit</h4>
            <p className="text-xs md:text-sm text-neutral-400 mb-4">
              Ready for your smile makeover? Schedule your consultation today or chat with us directly on WhatsApp.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => setBookingOpen(true)}
                className="px-6 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-neutral-200 transition-colors w-full cursor-pointer text-center"
              >
                Book Appointment
              </button>
              <a
                href={getWhatsAppUrl('Hello Dr. Allwani, I would like to book a visit.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white rounded-full font-bold text-sm hover:bg-[#20ba59] transition-colors w-full cursor-pointer flex items-center justify-center gap-2 text-center shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Allwani Dental Care. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
