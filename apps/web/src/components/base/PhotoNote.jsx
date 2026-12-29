import { business } from '../../config/business';

export default function PhotoNote() {
  if (!business.photosAreIllustrative) return null;
  return (
    <p className="photo-note">
      Product photos are computer-generated illustrations and may not match the actual items.
    </p>
  );
}
