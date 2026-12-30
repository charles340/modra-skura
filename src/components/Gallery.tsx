'use client';

import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import type { PhotoId } from '@/config/photos';
import type { Dictionary } from '@/content';
import { Photo } from './Photo';

type Props = {
  photos: { id: PhotoId; alt: string }[];
  labels: Dictionary['gallery'];
};

export function Gallery({ photos, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Index of the photo in the dialog
  const [shown, setShown] = useState(0);
  const current = photos[shown];

  function open(index: number) {
    setShown(index);
    dialog.current?.showModal();
  }

  function step(by: number) {
    setShown((index) => (index + by + photos.length) % photos.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  }

  // A click on the dark area around the photo lands on the dialog itself
  function onClick(event: MouseEvent) {
    if (event.target === dialog.current) dialog.current.close();
  }

  return (
    <>
      <ul className="gallery" data-count={photos.length}>
        {photos.map((photo, index) => (
          <li key={photo.id}>
            <button type="button" onClick={() => open(index)}>
              <Photo
                id={photo.id}
                alt={photo.alt}
                sizes={index === 0 ? '(min-width: 48rem) 66vw, 100vw' : '(min-width: 48rem) 33vw, 50vw'}
                priority={index === 0}
              />
              <span className="sr-only">{labels.enlarge}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Esc closes a dialog opened with showModal, and focus returns to the photo */}
      <dialog ref={dialog} className="lightbox on-paint" onKeyDown={onKeyDown} onClick={onClick}>
        {current && (
          <div>
            <Photo id={current.id} alt={current.alt} sizes="100vw" />
            <p>
              <button type="button" onClick={() => step(-1)} aria-label={labels.previous}>
                <Arrow direction="left" />
              </button>
              <span aria-hidden="true">
                {shown + 1} / {photos.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label={labels.next}>
                <Arrow direction="right" />
              </button>
              <button type="button" onClick={() => dialog.current?.close()}>
                {labels.close}
              </button>
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M14 4l-7 7 7 7' : 'M8 4l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
