import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Navigation } from 'lucide-react';

export function LocationSection() {
  const [copied, setCopied] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const addressText =
    'Iconic Fitness World, Bagnan Amta Road, Udang, Howrah, West Bengal 711401';

  const mapsLink = 'https://maps.app.goo.gl/bMpFz4b9TfyvcTjH8';

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappUrl =
    'https://wa.me/919845012345?text=Hi%20Iconic%20Fitness%20World%2C%20I%20would%20like%20to%20know%20more%20about%20joining%20a%20trial%20batch.';

  return (
    <section id="location" className="border-b border-white/10 bg-[#0E0E12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Visit The Floor</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Location & Hours
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Located right on Bagnan Amta Road in Udang, Howrah with dedicated parking for two-wheelers and cars.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Map Placeholder */}
          <div className="relative min-h-[340px] overflow-hidden border border-white/10 bg-[#09090B] lg:col-span-7">
            <svg
              viewBox="0 0 800 500"
              aria-label="Map placeholder showing Iconic Fitness World at Bagnan Amta Road, Udang, Howrah"
              className={`h-full w-full transition-transform duration-300 ${
                zoomed ? 'scale-110' : 'scale-100'
              }`}
            >
              {/* Dark architectural street grid */}
              <rect width="800" height="500" fill="#0B0B0E" />
              <g stroke="#1C1C22" strokeWidth="1.5">
                <line x1="0" y1="90" x2="800" y2="90" />
                <line x1="0" y1="185" x2="800" y2="185" />
                <line x1="0" y1="280" x2="800" y2="280" />
                <line x1="0" y1="390" x2="800" y2="390" />
                <line x1="120" y1="0" x2="120" y2="500" />
                <line x1="260" y1="0" x2="260" y2="500" />
                <line x1="400" y1="0" x2="400" y2="500" />
                <line x1="560" y1="0" x2="560" y2="500" />
                <line x1="690" y1="0" x2="690" y2="500" />
              </g>

              {/* Major arterial roads */}
              <path d="M 400 0 L 400 500" stroke="#27272F" strokeWidth="14" />
              <path d="M 0 280 L 800 280" stroke="#27272F" strokeWidth="10" />
              <path d="M 120 0 L 690 500" stroke="#18181E" strokeWidth="6" />

              {/* District blocks */}
              <rect x="285" y="110" width="90" height="55" fill="#141419" stroke="#22222A" />
              <rect x="425" y="198" width="115" height="65" fill="#1A1114" stroke="#EF233C" strokeOpacity="0.45" />
              <rect x="145" y="305" width="95" height="65" fill="#141419" stroke="#22222A" />

              {/* Road labels */}
              <text
                x="415"
                y="70"
                fill="#71717A"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1"
              >
                BAGNAN – AMTA RD
              </text>
              <text
                x="565"
                y="268"
                fill="#71717A"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1"
              >
                UDANG CROSSING
              </text>

              {/* Landmark marker */}
              <circle cx="192" cy="280" r="6" fill="#3F3F46" stroke="#FAFAFA" strokeWidth="1.5" />
              <text
                x="148"
                y="262"
                fill="#A1A1AA"
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
              >
                Udang Bus Stop
              </text>

              {/* Gym Pin */}
              <circle cx="482" cy="230" r="28" fill="#EF233C" fillOpacity="0.18" />
              <circle cx="482" cy="230" r="10" fill="#EF233C" stroke="#FAFAFA" strokeWidth="2.5" />
              <rect x="502" y="212" width="184" height="36" fill="#121216" stroke="#EF233C" />
              <text
                x="514"
                y="235"
                fill="#FAFAFA"
                fontSize="13"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
              >
                ICONIC FITNESS WORLD
              </text>
            </svg>

            {/* Map Corner Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 border border-white/15 bg-[#121216]/95 px-4 py-3">
              <span className="font-mono text-xs text-zinc-300 tabular-nums">
                22.5344° N, 87.9932° E · Udang, Howrah
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-[#EF233C] whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#EF233C]" />
                  <span>Open in Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-[#EF233C] whitespace-nowrap cursor-pointer"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#EF233C]" />
                  <span>{zoomed ? 'Reset View' : 'Zoom Pin'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Info Column */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#121216] p-7 sm:p-9 lg:col-span-5">
            <div className="space-y-7">
              <div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#EF233C] shrink-0" />
                  <span>Gym Address</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Bagnan Amta Road, Udang,
                  <br />
                  Howrah, West Bengal 711401
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[#EF233C] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EF233C] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Google Maps Directions</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <Clock className="h-4 w-4 text-[#EF233C] shrink-0" />
                  <span>Opening Hours</span>
                </div>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-zinc-400">Monday – Saturday</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      05:00 AM – 10:00 PM
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-zinc-400">Sunday (Open Gym)</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      06:00 AM – 02:00 PM
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#EF233C] px-6 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF334B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="mt-3 text-center font-mono text-xs text-zinc-400 tabular-nums">
                Bagnan Amta Rd · Udang, Howrah 711401
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
