'use client';

import { useState } from 'react';
import { site } from '@/config/site';
import type { Dictionary } from '@/content';

const { lat, lon, zoom } = site.map;

// The embedded map wants a box of coordinates, not a centre and a zoom level
const halfWidth = 360 / 2 ** zoom;
const halfHeight = halfWidth * 0.45;
const box = [lon - halfWidth, lat - halfHeight, lon + halfWidth, lat + halfHeight].map((n) => n.toFixed(5)).join(',');

const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat},${lon}`;
const pageUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`;

const frame = 'min-h-80 w-full rounded md:aspect-[16/9]';

// Nothing is requested from OpenStreetMap until the visitor presses the button.
export function MapEmbed({ labels }: { labels: Dictionary['location']['map'] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open ? (
        <iframe
          src={embedUrl}
          title={labels.frameTitle}
          referrerPolicy="no-referrer"
          className={`${frame} border border-line`}
          // Keeps keyboard users where they were once the button is gone
          ref={(element) => element?.focus()}
        />
      ) : (
        <div className={`${frame} slats flex items-center justify-center p-4`}>
          <div className="max-w-sm rounded bg-paper p-5">
            <p className="text-[0.95rem]">{labels.note}</p>
            <button type="button" className="button mt-4" onClick={() => setOpen(true)}>
              {labels.show}
            </button>
          </div>
        </div>
      )}
      <a href={pageUrl} className="text-link mt-1 text-[0.95rem]" rel="noreferrer">
        {labels.external}
      </a>
    </>
  );
}
