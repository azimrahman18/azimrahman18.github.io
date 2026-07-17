import { site } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import styles from './Contact.module.css';

function whatsappHref() {
  const text = encodeURIComponent(site.whatsappMessage || '');
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

export function ContactPage() {
  const ref = useReveal();

  return (
    <div ref={ref}>
      <header className="page-hero">
        <p className="section-label reveal left">Contact</p>
        <h1 className="page-hero-title reveal up">
          Let’s make
          <br />
          something cinematic
        </h1>
        <p className="page-hero-desc reveal up delay-1">
          A story, a world, a product — tell me about it. Usually reply within 24 hours.
        </p>
      </header>

      <section className={`section ${styles.wrap}`}>
        <div className={styles.grid}>
          <div className={`reveal up ${styles.copy}`}>
            <p className="section-label">Get in touch</p>
            <h2 className="section-title">
              Ready when
              <br />
              <span className="dim">you are.</span>
            </h2>
            <p className={styles.lead}>
              Whether you need Unreal environments, photoreal visualization, 360° panoramas,
              or concept direction — drop a message on WhatsApp and we can talk through scope,
              timeline and next steps.
            </p>
            <p className={styles.note}>
              Prefer email? Reach me at{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <a
              className={`btn-primary ${styles.whatsapp}`}
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>

          <aside className={`reveal right delay-2 ${styles.info}`}>
            <div className={styles.infoCard}>
              <p className="section-label">Email</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className={styles.infoCard}>
              <p className="section-label">Location</p>
              <p>{site.location}</p>
            </div>
            <div className={styles.infoCard}>
              <p className="section-label">Availability</p>
              <p>{site.availability}</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
