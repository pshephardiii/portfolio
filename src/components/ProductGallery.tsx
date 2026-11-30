import { useId, useState } from 'react';
import type { ProductScreenshot } from '../content/logiclab';

export function ProductGallery({
  screenshots,
}: {
  screenshots: readonly ProductScreenshot[];
}) {
  const [selectedId, setSelectedId] = useState(screenshots[0]?.id);
  const descriptionId = useId();
  const selected =
    screenshots.find((image) => image.id === selectedId) ?? screenshots[0];

  if (!selected) return null;

  return (
    <div className="product-gallery">
      <div className="gallery-toolbar">
        <div
          className="gallery-selector"
          role="group"
          aria-label="Product screenshots"
        >
          {screenshots.map((image) => (
            <button
              key={image.id}
              type="button"
              aria-pressed={selected.id === image.id}
              aria-controls={descriptionId}
              onClick={() => setSelectedId(image.id)}
            >
              {image.label}
            </button>
          ))}
        </div>
        <span className="gallery-origin">From the local practice build</span>
      </div>
      <figure>
        <div className="gallery-image-stage">
          <img
            src={selected.src}
            alt={selected.alt}
            width={selected.width}
            height={selected.height}
            decoding="async"
          />
        </div>
        <figcaption id={descriptionId} className="gallery-caption">
          <div aria-live="polite" aria-atomic="true">
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
          </div>
          <a
            className="text-link"
            href={selected.src}
            target="_blank"
            rel="noopener noreferrer"
          >
            View full size<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
