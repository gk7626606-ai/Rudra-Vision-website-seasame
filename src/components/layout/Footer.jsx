import { Link } from 'react-router-dom';

import downloadIcon from '@/assets/icons/download-13.svg';
import mailIcon from '@/assets/icons/footer-mail.svg';
import phoneIcon from '@/assets/icons/footer-phone.svg';
import pinIcon from '@/assets/icons/footer-pin.svg';
import whatsappIcon from '@/assets/icons/footer-whatsapp.svg';
import { company, downloads, legalLinks, socials } from '@/data/company';
import { footerProducts, quickLinks } from '@/data/navigation';
import usePlaceholderAction from '@/hooks/usePlaceholderAction';
import styles from './Footer.module.css';
import Logo from './Logo';
import NewsletterForm from './NewsletterForm';

const contacts = [
  { icon: pinIcon, text: company.address },
  { icon: phoneIcon, text: company.phone, href: company.phoneHref },
  { icon: mailIcon, text: company.email, href: `mailto:${company.email}` },
  { icon: whatsappIcon, text: `WhatsApp: ${company.whatsapp}`, href: company.whatsappHref },
];

function LinkColumn({ title, links }) {
  return (
    <div className={styles.column}>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className={styles.link}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const openItem = usePlaceholderAction();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div className={styles.brand}>
              <Logo tone="light" />
              <p className={styles.about}>
                India&apos;s trusted exporter of premium agricultural commodities. Delivering
                quality, integrity and reliability to global buyers since our founding.
              </p>
              <ul className={styles.socials}>
                {socials.map((social) => (
                  <li key={social.label}>
                    <button
                      type="button"
                      className={styles.social}
                      aria-label={social.label}
                      onClick={() => openItem({ ...social, label: `Our ${social.label} page` })}
                    >
                      <img src={social.icon} alt="" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <LinkColumn title="Quick Links" links={quickLinks} />
            <LinkColumn title="Products" links={footerProducts} />

            <div className={styles.column}>
              <h2 className={styles.title}>Downloads</h2>
              <ul className={styles.list}>
                {Object.values(downloads).map((file) => (
                  <li key={file.label}>
                    <button type="button" className={styles.link} onClick={() => openItem(file)}>
                      <img src={downloadIcon} alt="" />
                      {file.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.column} ${styles.contact}`}>
              <h2 className={styles.title}>Contact</h2>
              <ul className={styles.contacts}>
                {contacts.map(({ icon, text, href }) => (
                  <li key={text}>
                    <img src={icon} alt="" />
                    {href ? (
                      <a className={styles.link} href={href}>
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </li>
                ))}
              </ul>
              <NewsletterForm />
            </div>
          </div>

          <div className={styles.bottom}>
            <p>© 2025 Rudra Vision Export. All rights reserved.</p>
            <ul className={styles.legal}>
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <button type="button" onClick={() => openItem({ ...item, label: `Our ${item.label}` })}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
