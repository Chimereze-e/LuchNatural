import { business } from '../../config/business';

export default function EmailLink() {
  return <a href={`mailto:${business.email}`}>{business.email}</a>;
}
