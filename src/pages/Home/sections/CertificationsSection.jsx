import { useState } from 'react';
import { Link } from 'react-router-dom';

import arrowGold from '@/assets/icons/arrow-right-gold-16.svg';
import certificateGold from '@/assets/icons/certificate-gold.svg';
import certificateMuted from '@/assets/icons/certificate-muted.svg';
import checkCircle from '@/assets/icons/check-circle-gold.svg';
import globeIcon from '@/assets/icons/trust-globe.svg';
import shieldIcon from '@/assets/icons/trust-shield.svg';
import { StatusBadge } from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { certificationGroups } from '@/data/certifications';
import styles from './CertificationsSection.module.css';

export default function CertificationsSection() {
  const [activeId, setActiveId] = useState(certificationGroups[0].id);
  const active = certificationGroups.find((group) => group.id === activeId);

  return (
    <Section tone="navy" className={styles.grid}>
      <div className={styles.intro}>
        <SectionHeading
          align="left"
          tone="light"
          className={styles.heading}
          eyebrow="Compliance & Quality"
          title={
            <>
              13 Active <br />
              Certifications
            </>
          }
          lead="Every shipment is backed by internationally recognised registrations, food safety standards and third-party verifications."
        />

        <div className={styles.groups}>
          {certificationGroups.map((group) => {
            const isActive = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                className={`${styles.group} ${isActive ? styles.active : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveId(group.id)}
              >
                <span className={styles.groupIcon}>
                  <img src={isActive ? certificateGold : certificateMuted} alt="" />
                </span>
                <span className={styles.groupText}>
                  <span className={styles.groupLabel}>{group.label}</span>
                  <span className={styles.groupCount}>{group.items.length} certifications</span>
                </span>
                {isActive && <img src={arrowGold} alt="" />}
              </button>
            );
          })}
        </div>

        <ul className={styles.notes}>
          <li>
            <img src={shieldIcon} alt="" />
            Zero shipment rejections
          </li>
          <li>
            <img src={globeIcon} alt="" />
            Accepted in 40+ countries
          </li>
        </ul>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.panelTitle}>{active.label}</h3>
        <ol className={styles.list} key={active.id} aria-live="polite">
          {active.items.map((item, index) => (
            <li key={item.name} className={styles.item}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <div className={styles.itemText}>
                <p className={styles.itemName}>{item.name}</p>
                <p className={styles.itemIssuer}>{item.issuer}</p>
              </div>
              <StatusBadge tone="greenDark">Active</StatusBadge>
            </li>
          ))}
        </ol>
        <Link to="/contact" className={styles.pack}>
          <img src={checkCircle} alt="" />
          <span>Full certification pack available on request</span>
          <img src={arrowGold} alt="" />
        </Link>
      </div>
    </Section>
  );
}
