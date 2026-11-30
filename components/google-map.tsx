import { creamery } from '../content/creamery';
import { mapEmbedUrl } from '../lib/maps';

/**
 * Keyless Google Maps embed for the shop's address. Lazy-loaded so pages only contact Google
 * when scrolled into view. Dark mode applies --map-filter (app/tailwind.input.css).
 */
export function GoogleMap({ address }: { address: string }) {
  return (
    <div className="map">
      <iframe
        src={mapEmbedUrl(address)}
        title={`Map showing ${creamery.name} at ${address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
