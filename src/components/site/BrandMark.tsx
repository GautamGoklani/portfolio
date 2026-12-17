import Image from 'next/image';
import styles from './BrandMark.module.css';

export default function BrandMark({ size = 36 }: { size?: number }) {
  return <Image src="/favicon.svg" alt="" width={size} height={size} className={styles.mark} />;
}
