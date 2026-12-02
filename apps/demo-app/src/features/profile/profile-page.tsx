import avatarUrl from '../../assets/avatar.svg';
import bannerUrl from '../../assets/banner.svg';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { BIO_PARAGRAPHS } from './bio.ts';
import styles from './profile-page.module.css';

export function ProfilePage() {
  usePageTitle('Profile');
  return (
    <div className="page">
      <header className={styles['header']}>
        <img
          src={avatarUrl}
          width={96}
          height={96}
          alt="Avatar of Sam Rivera"
          className={styles['avatar']}
        />
        <div>
          <h1>Sam Rivera</h1>
          <p>Customer since 2021</p>
        </div>
      </header>

      <section aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        {BIO_PARAGRAPHS.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>

      <section aria-labelledby="gallery-title">
        <h2 id="gallery-title">From the road</h2>
        {/* Far below the fold on purpose: a lazy image only loads after a scroll. Size is reserved. */}
        <img
          src={bannerUrl}
          width={960}
          height={320}
          loading="lazy"
          alt="A warm orange sunset over rolling hills"
          className={styles['banner']}
        />
      </section>
    </div>
  );
}
