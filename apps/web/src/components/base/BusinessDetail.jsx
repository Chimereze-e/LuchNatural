import { business } from '../../config/business';

// Shows a value from config/business.js, or a "to be added" note if it is still empty.
export default function BusinessDetail({ field, label }) {
  return business[field] || <em>{label} to be added</em>;
}
