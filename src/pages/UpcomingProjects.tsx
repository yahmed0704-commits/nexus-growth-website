import { useState } from 'react';
import { Link } from 'react-router-dom';
import PhotoGallery from '../components/PhotoGallery';

const BASE = import.meta.env.BASE_URL;

const upcoming = [
  {
    name: '393 Conklin Ave',
    location: 'Binghamton, NY 13903',
    type: 'Fix & Flip',
    status: 'Under Contract',
    est: '2026',
    desc: '3 bed · 1.5 bath · 2,020 sq ft single-family home currently under contract. Planned full renovation including kitchen, bathrooms, flooring, and exterior updates.',
    photos: [
      `${BASE}conklin-exterior-1.jpg`,
      `${BASE}conklin-exterior-2.webp`,
      `${BASE}conklin-exterior-side.jpg`,
      `${BASE}conklin-aerial.jpg`,
      `${BASE}conklin-garage.jpg`,
      `${BASE}conklin-living.jpg`,
      `${BASE}conklin-dining.jpg`,
      `${BASE}conklin-kitchen.jpg`,
      `${BASE}conklin-utility.jpg`,
      `${BASE}conklin-aerial-wide.jpg`,
    ],
  },
];

export default function UpcomingProjects() {
  const [gallery, setGallery] = useState<{ photos: string[]; title: string; subtitle: string } | null>(null);

  return (
    <div>
      {gallery && (
        <PhotoGallery
          photos={gallery.photos}
          title={gallery.title}
          subtitle={gallery.subtitle}
          onClose={() => setGallery(null)}
        />
      )}

      <section className="page-hero">
        <div className="container-site text-center">
          <div className="section-label">COMING SOON</div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">Upcoming Projects</h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            We are actively acquiring and evaluating new properties across New York. Check back soon for updates on our next projects.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20" style={{ background: '#080f18' }}>
        <div className="container-site">
          {/* Under Contract featured acquisition */}
          <div className="max-w-3xl mx-auto mb-14 md:mb-20">
            <div className="section-label mb-2">UNDER CONTRACT</div>
            <h2 className="section-title mb-6 md:mb-8">Next Acquisition</h2>

            <div className="grid grid-cols-1 gap-5">
              {upcoming.map(({ name, location, type, status, est, desc, photos }) => (
                <div
                  key={name}
                  className="rounded-2xl overflow-hidden transition-all grid grid-cols-1 md:grid-cols-2"
                  style={{ background: 'rgba(27,43,75,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <div
                    className="h-56 md:h-auto min-h-[220px] relative group overflow-hidden cursor-pointer"
                    style={{ background: 'rgba(201,145,42,0.07)' }}
                    onClick={() => setGallery({ photos, title: name, subtitle: location })}
                  >
                    <img
                      src={photos[0]}
                      alt={name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(0,0,0,0.45)' }}
                    >
                      <span className="text-white font-semibold text-sm px-4 py-2 rounded-full" style={{ background: 'rgba(201,145,42,0.9)' }}>
                        View {photos.length} Photos
                      </span>
                    </div>
                    <div
                      className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: '#C9912A', color: '#080f18', boxShadow: '0 2px 8px rgba(0,0,0,0.35)' }}
                    >
                      {status}
                    </div>
                    <div
                      className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(8,15,24,0.8)', color: 'rgba(255,255,255,0.8)' }}
                    >
                      {est}
                    </div>
                  </div>

                  <div className="p-5 md:p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg md:text-xl text-white mb-1">{name}</h3>
                      <div className="text-xs mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>📍 {location}</div>
                      <div className="text-xs font-semibold mb-4" style={{ color: '#C9912A' }}>{type}</div>
                      <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.6)' }}>{desc}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <button
                        onClick={() => setGallery({ photos, title: name, subtitle: location })}
                        className="flex-1 text-center text-sm font-semibold py-2.5 px-4 rounded-lg transition-all cursor-pointer"
                        style={{ background: 'rgba(201,145,42,0.15)', color: '#C9912A', border: '1px solid rgba(201,145,42,0.3)', minHeight: 44 }}
                      >
                        View Photos ({photos.length})
                      </button>
                      <Link
                        to="/investor"
                        className="btn-gold flex-1 justify-center text-sm"
                        style={{ minHeight: 44 }}
                      >
                        Inquire About Deal
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline overview — matches nexusgrowthinc.com */}
          <div className="max-w-2xl mx-auto text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
              style={{ background: 'rgba(201,145,42,0.08)', border: '1px solid rgba(201,145,42,0.2)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#C9912A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
              </svg>
            </div>
            <h2 className="text-white text-2xl md:text-3xl font-black mb-4">New Acquisitions in the Pipeline</h2>
            <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Our team is continuously sourcing and evaluating distressed single-family and multi-family properties across the New York metro area.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Full project details — including addresses, renovation plans, and timelines — will be posted here as deals are confirmed. Investor partners receive early access to new opportunities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 text-left">
              {[
                { icon: '📍', title: 'Market Focus', detail: 'New York metro area — with deep local expertise in Binghamton, Johnson City, and surrounding communities.' },
                { icon: '🎯', title: 'Target Properties', detail: 'Distressed single-family and multi-family properties with strong value-add potential.' },
                { icon: '⚡', title: 'Execution Speed', detail: 'Fast acquisition to renovation cycles — typically 3–6 months from closing to listing.' },
              ].map(({ icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-xl p-4"
                  style={{ background: 'rgba(27,43,75,0.3)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="font-semibold text-sm mb-1.5" style={{ color: '#C9912A' }}>{title}</div>
                  <div className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{detail}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/investor" className="btn-gold w-full sm:w-auto justify-center">Get Early Deal Access</Link>
              <Link to="/projects" className="btn-outline w-full sm:w-auto justify-center">View Current Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16" style={{ background: '#1B2B4B', borderTop: '1px solid rgba(201,145,42,0.1)' }}>
        <div className="container-site max-w-xl mx-auto text-center">
          <h3 className="text-white text-xl md:text-2xl font-black mb-3">Join Our Investor Network</h3>
          <p className="mb-6 text-sm md:text-base" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Investor partners receive first-look opportunities on upcoming acquisitions before they go to the wider market.
          </p>
          <Link to="/contact" className="btn-gold w-full sm:w-auto justify-center">Contact Our Team</Link>
        </div>
      </section>
    </div>
  );
}
