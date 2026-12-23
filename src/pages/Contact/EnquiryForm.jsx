import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import Button from '@/components/ui/Button';
import { company } from '@/data/company';
import { products } from '@/data/products';
import { submitEnquiry } from '@/services/enquiry';
import styles from './EnquiryForm.module.css';

const FIELDS = [
  { name: 'name', label: 'Full Name', placeholder: 'Your full name', required: true, autoComplete: 'name' },
  { name: 'company', label: 'Company Name', placeholder: 'Your company', required: true, autoComplete: 'organization' },
  { name: 'email', label: 'Email Address', placeholder: 'email@company.com', required: true, type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone / WhatsApp', placeholder: '+1 234 567 890', type: 'tel', autoComplete: 'tel' },
  { name: 'country', label: 'Country', placeholder: 'Destination country', required: true, autoComplete: 'country-name' },
  { name: 'volume', label: 'Required Volume', placeholder: 'e.g. 5 MT per month' },
];
const PRODUCT = { name: 'product', label: 'Product Required', required: true };
const NOTES = {
  name: 'requirements',
  label: 'Additional Requirements',
  placeholder: 'Specifications, certifications required, packaging preferences...',
};
const ALL_FIELDS = [...FIELDS, PRODUCT, NOTES];

const MESSAGES = {
  sent: 'Thank you. Your enquiry has been sent and our export team will be in touch.',
  draft: `Your enquiry is ready in your email app. Press send there to deliver it. If nothing opened, write to ${company.email}.`,
  error: `Your enquiry could not be sent. Please try again, or write to ${company.email}.`,
};

function validate(values) {
  const errors = {};
  ALL_FIELDS.forEach(({ name, label, required }) => {
    if (required && !values[name].trim()) errors[name] = `${label} is required.`;
  });
  if (!errors.email && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  return errors;
}

function Field({ field, error, wide, children }) {
  return (
    <div className={`${styles.field} ${wide ? styles.wide : ''}`}>
      <label htmlFor={field.name}>
        {field.label}
        {field.required && ' *'}
      </label>
      {children}
      {error && (
        <p id={`${field.name}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm() {
  // "Request Quote" and "Enquire" links pass the product or country in the URL.
  const [params] = useSearchParams();
  const [values, setValues] = useState(() => ({
    ...Object.fromEntries(ALL_FIELDS.map((field) => [field.name, ''])),
    country: params.get('country') ?? '',
    product: products.find((item) => item.id === params.get('product'))?.name ?? '',
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = ALL_FIELDS.find((field) => found[field.name]);
    if (firstInvalid) {
      setStatus('idle');
      event.currentTarget.elements[firstInvalid.name].focus();
      return;
    }

    setStatus('sending');
    try {
      setStatus(
        await submitEnquiry(
          ALL_FIELDS.map(({ name, label }) => ({ name, label, value: values[name].trim() })),
        ),
      );
    } catch {
      setStatus('error');
    }
  };

  const controlProps = (field) => ({
    id: field.name,
    name: field.name,
    value: values[field.name],
    onChange: handleChange,
    required: field.required,
    'aria-invalid': errors[field.name] ? true : undefined,
    'aria-describedby': errors[field.name] ? `${field.name}-error` : undefined,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Export quote enquiry">
      <div className={styles.fields}>
        {FIELDS.map((field) => (
          <Field key={field.name} field={field} error={errors[field.name]}>
            <input
              {...controlProps(field)}
              type={field.type ?? 'text'}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
            />
          </Field>
        ))}

        <Field field={PRODUCT} error={errors.product} wide>
          <select {...controlProps(PRODUCT)}>
            <option value="" />
            {products.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
                {!item.available && ' (coming soon)'}
              </option>
            ))}
          </select>
        </Field>

        <Field field={NOTES} wide>
          <textarea {...controlProps(NOTES)} placeholder={NOTES.placeholder} />
        </Field>
      </div>

      <Button type="submit" className={styles.submit} disabled={status === 'sending'} arrow>
        {status === 'sending' ? 'Sending…' : 'Submit Enquiry'}
      </Button>

      <p className={styles.status} role="status">
        {MESSAGES[status]}
      </p>
    </form>
  );
}
