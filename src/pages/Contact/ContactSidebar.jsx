import clockIcon from '@/assets/icons/contact-clock.svg';
import mailIcon from '@/assets/icons/contact-mail.svg';
import phoneIcon from '@/assets/icons/contact-phone.svg';
import pinIcon from '@/assets/icons/contact-pin.svg';
import whatsappIcon from '@/assets/icons/contact-whatsapp.svg';
import downloadIcon from '@/assets/icons/download-16.svg';
import { company, downloads } from '@/data/company';
import usePlaceholderAction from '@/hooks/usePlaceholderAction';
import styles from './ContactSidebar.module.css';

const details = [
  { icon: pinIcon, label: 'Address', value: company.address },
  { icon: phoneIcon, label: 'Phone', value: company.phone, href: company.phoneHref },
  { icon: mailIcon, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: whatsappIcon, label: 'WhatsApp', value: company.whatsapp, href: company.whatsappHref },
  { icon: clockIcon, label: 'Response', value: 'Within 24 hours' },
];

const files = [downloads.companyProfile, downloads.productCatalogue, downloads.certificationPack];

export default function ContactSidebar() {
  const openItem = usePlaceholderAction();

  return (
    <aside className={styles.sidebar}>
      <section className={styles.details}>
        <h2>Contact Details</h2>
        <ul>
          {details.map((item) => (
            <li key={item.label}>
              <img src={item.icon} alt="" />
              <div>
                <p className={styles.label}>{item.label}</p>
                {item.href ? (
                  <a className={styles.value} href={item.href}>
                    {item.value}
                  </a>
                ) : (
                  <p className={styles.value}>{item.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.downloads}>
        <h2>Download</h2>
        <ul>
          {files.map((file) => (
            <li key={file.label}>
              <button type="button" onClick={() => openItem(file)}>
                <img src={downloadIcon} alt="" />
                {file.label} ({file.format})
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
