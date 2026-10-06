import { useEffect, useState } from 'react';
import PhotoGallery from '../components/PhotoGallery';
import { Link } from 'react-router-dom';

const units = [
  {
    address: '10 Stone St',
    city: 'Binghamton, NY',
    status: 'Vacant',
    statusColor: 'bg-gold/20 text-gold',
    rent: '$1,000 per bedroom',
    beds: '',
    baths: '',
    type: 'Student Housing',
    available: 'Available Now',
    description: 'Great location for students! Newly renovated housing in a convenient Binghamton location. A clean, updated home with easy access to campus and nearby amenities.',
    features: [
      'Directly across from Binghamton General Hospital',
      'About a 10-minute walk to the university campus',
      'Newly renovated',
      'Huge storage space',
    ],
    cta: true,
    photos: [2, 4, 5, 3, 1, 6, 7, 8, 9, 10, 11, 12, 13].map(
      (number) => `${import.meta.env.BASE_URL}stone-st-${number}.jpeg`,
    ),
  },
  {
    photos: [] as string[],
    address: '156 Willow Dr.',
    city: 'Montclair, NJ',
    status: 'Active',
    statusColor: 'bg-green-500/20 text-green-400',
    rent: '$2,650 / mo',
    beds: '3',
    baths: '1.5',
    type: 'Single Family',
    available: 'Currently Leased',
    features: ['In-unit laundry', 'Private parking', 'Updated kitchen', 'Backyard'],
  },
  {
    photos: [] as string[],
    address: '310 Riverside Ct., Unit 1',
    city: 'Bloomfield, NJ',
    status: 'Ending Soon',
    statusColor: 'bg-yellow-500/20 text-yellow-400',
    rent: '$1,850 / mo',
    beds: '2',
    baths: '1',
    type: 'Multi-Family Unit',
    available: 'Available Soon',
    features: ['On-site parking', 'Updated bathroom', 'Natural light', 'Quiet neighborhood'],
  },
];

export default function Rentals() {
  const [gallery, setGallery] = useState<{ photos: string[]; title: string; subtitle: string } | null>(null);
  useEffect(() => {
    if (window.location.hash === '#10-stone-st') {
      const frame = requestAnimationFrame(() => document.getElementById('10-stone-st')?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, []);
  return (
    <div>
      {gallery && <PhotoGallery photos={gallery.photos} title={gallery.title} subtitle={gallery.subtitle} onClose={() => setGallery(null)} />}
      <section className="page-hero">
        <div className="container-site text-center">
          <div className="section-label">FIND YOUR HOME</div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Available Rentals</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Quality rental properties managed directly by Nexus Growth Inc. — no middlemen, just great homes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-navy-dark">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {units.map(({ address, city, status, statusColor, rent, beds, baths, type, available, features, photos, description }) => (
              <div key={address} id={address === '10 Stone St' ? '10-stone-st' : undefined} className="rounded-2xl border border-white/10 hover:border-gold/30 transition-all overflow-hidden" style={{ background: 'rgba(27,43,75,0.3)', scrollMarginTop: 100 }}>
                {/* Photo placeholder */}
                <div className="h-48 flex items-center justify-center relative" style={{ background: 'rgba(201,145,42,0.07)' }}>
                  {photos.length > 0 ? (
                    <button className="w-full h-full" aria-label={`View photos of ${address}`} onClick={() => setGallery({ photos, title: address, subtitle: city })}>
                      <img src={photos[0]} alt={address} className="w-full h-full object-cover" />
                    </button>
                  ) : <span className="text-6xl">🏡</span>}
                  <div className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor}`}>{status}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold mb-1">{address}</h3>
                  <div className="text-white/50 text-xs mb-3">📍 {city}</div>
                  <div className="text-gold font-black text-xl mb-1">{rent}</div>
                  <div className="text-white/30 text-xs mb-4">{available}</div>

                  {description && <p className="text-white/60 text-sm leading-relaxed mb-4">{description}</p>}
                  <div className="flex gap-4 text-xs text-white/60 mb-4">
                    {beds && <span>🛏 {beds} bed</span>}
                    {baths && <span>🚿 {baths} bath</span>}
                    <span>🏠 {type}</span>
                  </div>

                  <ul className="space-y-1 mb-5">
                    {features.map((f) => (
                      <li key={f} className="text-xs text-white/40 flex items-center gap-2">
                        <span className="text-gold">✓</span> {f}
                      </li>
                    ))}
                  </ul>

                  {photos.length > 0 && (
                    <button onClick={() => setGallery({ photos, title: address, subtitle: city })} className="block w-full text-center text-gold text-sm font-semibold py-2.5 rounded-lg bg-gold/20 mb-2">View Photos ({photos.length})</button>
                  )}
                  {address === '10 Stone St' ? (
                    <div className="flex flex-col gap-2">
                      <a href="mailto:admins@nexusgrowthinc.com?subject=10%20Stone%20St%20Rental%20Inquiry" className="btn-gold justify-center text-center text-sm">Message / Schedule a Showing</a>
                      <a href="tel:+12126580007" className="text-gold text-sm text-center py-2">Call (212) 658-0007</a>
                    </div>
                  ) : (
                  <Link
                    to="/contact"
                    className={`block text-center text-sm font-semibold py-2.5 rounded-lg transition-all ${
                      status === 'Vacant' || status === 'Ending Soon'
                        ? 'bg-gold text-navy-dark hover:bg-gold-light'
                        : 'bg-white/5 text-white/40 border border-white/10 cursor-default'
                    }`}
                  >
                    {status === 'Active' ? 'Currently Occupied' : 'Inquire About This Unit'}
                  </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Tenant info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-dark">
              <h3 className="text-white font-bold mb-4">Why Rent With NGI?</h3>
              <ul className="space-y-3">
                {[
                  'Professionally managed properties',
                  'Responsive maintenance team',
                  'Fair and transparent lease terms',
                  'Direct communication — no third-party management',
                  'Well-maintained, quality homes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/60">
                    <span className="text-gold flex-shrink-0">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-dark">
              <h3 className="text-white font-bold mb-4">Application Process</h3>
              {['Inquire via contact form or phone', 'Schedule a viewing', 'Submit rental application', 'Background & credit check', 'Lease signing & move-in'].map((step, i) => (
                <div key={step} className="flex items-start gap-3 mb-3 last:mb-0">
                  <div className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</div>
                  <span className="text-sm text-white/60">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-navy-light text-center">
        <div className="container-site max-w-xl mx-auto">
          <h2 className="text-white text-3xl font-black mb-4">Interested in a Unit?</h2>
          <p className="text-white/50 mb-8">Reach out and we'll get back to you within 24 hours.</p>
          <Link to="/contact" className="btn-gold">Contact Us About Rentals</Link>
        </div>
      </section>
    </div>
  );
}
