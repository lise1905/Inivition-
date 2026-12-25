export const MAX_PHOTO_LENGTH = 120_000;
const SAFE_PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

/** Guests' photos are only ever shown from this exact format, never from an outside address. */
export const isSafePhoto = (photo: unknown): photo is string =>
  typeof photo === 'string' && photo.length <= MAX_PHOTO_LENGTH && SAFE_PHOTO.test(photo);

/** Shrinks a photo on the guest's own device until it is small enough to store with the wish. */
export async function shrinkPhoto(file: File) {
  if (!file.type.startsWith('image/') || file.size > 25 * 1024 * 1024) throw new Error('Unsupported photo');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    for (const edge of [800, 640, 480, 360, 240]) {
      const scale = Math.min(1, edge / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.fillStyle = '#FAF6F0';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const jpeg = canvas.toDataURL('image/jpeg', 0.77);
      if (jpeg.length <= MAX_PHOTO_LENGTH) return jpeg;
    }
    throw new Error('Photo stays too large');
  } finally {
    URL.revokeObjectURL(url);
  }
}
