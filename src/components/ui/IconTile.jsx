import styles from './IconTile.module.css';

/** Rounded square that holds a 28px icon. */
export default function IconTile({ icon, size = 56 }) {
  return (
    <span className={styles.tile} style={{ width: size, height: size }}>
      <img src={icon} alt="" />
    </span>
  );
}
