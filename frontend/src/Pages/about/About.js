import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GenBackground from '../../Layout/GenBackground';
import Footer from '../../Layout/Footer';
import FoxDog from '../../images/FoxDog.png';
import Libby from '../../images/Libby.png';
import Marin from '../../images/Marin.png';
import Brad from '../../images/Brad.png';
import Brock from '../../images/Brock.png';
import LibbyLetter from '../../docs/Libby-Sparks-LOR.pdf';
import MarinLetter from '../../docs/Marin-Berg-LOR.pdf';
import BradLetter from '../../docs/Brad-Sparks-LOR.pdf';

const TESTIMONIALS = [
  {
    name: 'Libby Sparks',
    role: 'COO',
    company: 'Pomarium',
    image: Libby,
    quote: 'Jordan is an incredibly talented developer with a passion for problem-solving and learning. I am confident he will be an asset to any organization he joins, and I have no doubt he’ll continue to grow into a strong technical leader.',
    letter: LibbyLetter,
  },
  {
    name: 'Marin Berg',
    role: 'CTO',
    company: 'Pomarium',
    image: Marin,
    quote: 'One of his biggest contributions was single-handedly integrating our platform with Stripe. From researching and evaluating our options to fully implementing the solution he took complete ownership of the project. He stepped up and made my job as the product manager on the project so much easier. On top of that, he always went out of his way to document our processes, making onboarding and team collaboration much smoother for developers that were hired after him.',
    letter: MarinLetter,
  },
  {
    name: 'Brad Sparks',
    role: 'CEO',
    company: 'Pomarium',
    image: Brad,
    quote: 'Jordan took ownership of his role. We were a small team and to be successful, everyone had to go above and beyond their baseline minimum. Jordan did that consistently. He was dependable for the tasks he was expected to complete, but he also tackled items beyond his scope. He was curious to learn, hungry to contribute, and bought fully into the vision and mission of the company.',
    letter: BradLetter,
  },
  {
    name: 'Brock Sheldon',
    role: 'Mortgage Broker',
    company: 'The Mortgage Bureau',
    image: Brock,
    quote: "I do mortgages and don’t know much about websites, so when our initial website designer overcharged us upfront and $315/mo after that to host, my partner and I accepted without many questions. Then I spoke with Jordan. Next thing we know, a plan is in motion to save us money while also having more ownership over our online output. He collaborated with us to build our perfect website - and now we pay a mere $10/mo to host. Jordan shows integrity in an industry in which I imagine it is easy to take advantage of folks who don’t know how much these services should cost. I’d never work with anyone else again.",
    letter: null,
  },
];

function LetterModal({ testimonial, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fd-lor-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Letter of reference from ${testimonial.name}`}
    >
      <div className="fd-lor-modal" onClick={(e) => e.stopPropagation()}>
        <div className="fd-lor-modal__header">
          <span className="fd-lor-modal__title">
            Letter of Reference — {testimonial.name}
          </span>
          <div className="fd-lor-modal__actions">
            <a
              className="fd-lor-modal__open"
              href={testimonial.letter}
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab
            </a>
            <button
              className="fd-lor-modal__close"
              onClick={onClose}
              aria-label="Close"
            >
              &times;
            </button>
          </div>
        </div>
        <iframe
          className="fd-lor-modal__frame"
          src={testimonial.letter}
          title={`Letter of reference from ${testimonial.name}`}
        />
      </div>
    </div>
  );
}

function TestimonialCard({ testimonial, onOpenLetter }) {
  return (
    <div className="fd-testimonial-card">
      <div className="fd-testimonial-card__header">
        <img
          className="fd-testimonial-card__avatar"
          src={testimonial.image}
          alt={testimonial.name}
        />
        <div>
          <div className="fd-testimonial-card__name">{testimonial.name}</div>
          <div className="fd-testimonial-card__role">
            {testimonial.role} · {testimonial.company}
          </div>
        </div>
      </div>
      <p className="fd-testimonial-card__quote">“{testimonial.quote}”</p>
      {testimonial.letter && (
        <button
          className="fd-lor-badge"
          onClick={() => onOpenLetter(testimonial)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          Letter of reference
        </button>
      )}
    </div>
  );
}

function About() {
  const [openLetter, setOpenLetter] = useState(null);

  return (
    <>
      <GenBackground backgroundImage={FoxDog} compact>
        <h1 className="fd-hero__title fd-hero__title--page">About Jordan</h1>
      </GenBackground>

      <div className="fd-content">

        <section className="fd-section">
          <h2 className="fd-section__heading">Education</h2>
          <p className="fd-section__lead">
            Jordan earned a B.S. in Psychobiology from UCLA, then graduated summa cum laude
            from the University of Colorado School of Dental Medicine, followed by a General
            Practice Residency. After recognizing his true strengths and passions, he pivoted
            to software development — completing coursework through Udemy and{' '}
            <a className="fd-link" href="https://www.thinkful.com" target="_blank" rel="noreferrer">Thinkful</a>,
            a Forbes-recognized coding bootcamp.
          </p>
        </section>

        <section className="fd-section">
          <h2 className="fd-section__heading">Testimonials</h2>
          <div className="fd-testimonial-grid">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard
                key={t.name}
                testimonial={t}
                onOpenLetter={setOpenLetter}
              />
            ))}
          </div>
        </section>

        <section className="fd-section">
          <h2 className="fd-section__heading">Connect</h2>
          <div className="fd-social-grid">
            <a
              className="fd-social-card fd-social-card--github"
              href="https://github.com/jduffey1990"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                className="fd-social-card__icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="28"
                height="28"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <div className="fd-social-card__body">
                <span className="fd-social-card__label">GitHub</span>
                <span className="fd-social-card__handle">@jduffey1990</span>
              </div>
              <svg
                className="fd-social-card__arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              className="fd-social-card fd-social-card--linkedin"
              href="https://www.linkedin.com/in/jordan-duffey/"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                className="fd-social-card__icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="28"
                height="28"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <div className="fd-social-card__body">
                <span className="fd-social-card__label">LinkedIn</span>
                <span className="fd-social-card__handle">/in/jordan-duffey</span>
              </div>
              <svg
                className="fd-social-card__arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </section>

        <section className="fd-section fd-section--cta">
          <p className="fd-section__lead">
            Interested in working together?{' '}
            <Link to="/contact" className="fd-link">Get in touch</Link>.
          </p>
        </section>

      </div>

      {openLetter && (
        <LetterModal testimonial={openLetter} onClose={() => setOpenLetter(null)} />
      )}

      <Footer />
    </>
  );
}

export default About;
