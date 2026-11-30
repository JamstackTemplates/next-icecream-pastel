import { creamery, formatAddress, formatHours } from '../content/creamery';
import { mapDirectionsUrl, mapSearchUrl } from '../lib/maps';
import { GoogleMap } from './google-map';
import { TimeZoneNote } from './time-zone-note';

export function VisitingDetails() {
  const { address, directions, hours, notice } = creamery;
  if (!address && hours.length === 0) return null;

  const displayAddress = address && formatAddress(address);
  const mapAddress = address && `${displayAddress}, ${address.country}`;

  return (
    <section id="find-us" aria-labelledby="find-us-heading" className="wrap scroll-mt-24 py-10">
      <div className={`grid gap-8 rounded-(--radius-frame) border border-rule bg-surface p-6 sm:p-8 ${address ? 'lg:grid-cols-[1fr_1.15fr] lg:items-start' : ''}`}>
        <div className="space-y-5">
          <div>
            {address && <p className="eyebrow">Find us</p>}
            <h2 id="find-us-heading" className="mt-2 text-3xl text-ink">
              {address ? 'Visit the counter' : 'Opening hours'}
            </h2>
            {address && (
              <>
                <p className="mt-2 font-semibold text-ink">{displayAddress}</p>
                {address.note && <p className="mt-1 text-sm text-muted">{address.note}</p>}
              </>
            )}
          </div>

          {mapAddress && (
            <div className="flex flex-wrap gap-3">
              <a className="button" href={mapDirectionsUrl(mapAddress)} rel="noopener noreferrer" target="_blank">
                Get directions
              </a>
              <a className="button-ghost" href={mapSearchUrl(mapAddress)} rel="noopener noreferrer" target="_blank">
                Open in Google Maps
              </a>
            </div>
          )}

          {address && directions.length > 0 && (
            <ul className="space-y-1.5 text-sm text-muted">
              {directions.map(line => <li key={line}>{line}</li>)}
            </ul>
          )}

          {hours.length > 0 && (
            <div className={address ? 'border-t border-rule pt-4' : undefined}>
              {address && <h3 className="text-lg text-ink">Opening hours</h3>}
              <dl className="mt-2 max-w-xs space-y-1 text-sm tabular-nums">
                {hours.map(entry => (
                  <div key={entry.day} className="flex justify-between gap-4">
                    <dt className="font-medium text-ink">{entry.day}</dt>
                    <dd className="text-muted">{formatHours(entry)}</dd>
                  </div>
                ))}
              </dl>
              <TimeZoneNote />
              {notice && <p className="mt-2 text-sm font-medium text-accent-ink">{notice}</p>}
            </div>
          )}
        </div>

        {mapAddress && <GoogleMap address={mapAddress} />}
      </div>
    </section>
  );
}
