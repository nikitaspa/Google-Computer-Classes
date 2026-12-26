import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle, ArrowUpRight, Check, Star } from 'lucide-react';
import { CourseGrid, Visit, Invite, Guides } from '@/components/catalogue';
import { APP } from '@/constants/app';
import { courses } from '@/lib/catalog';
export default function Home() {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: APP.name,
    telephone: APP.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kandhway Complex, beside Gyan Sankalp Library, near Pani Tank Road',
      addressLocality: 'Jhumri Telaiya',
      addressRegion: 'Jharkhand',
      postalCode: '825409',
      addressCountry: 'IN',
    },
    sameAs: [APP.profile, APP.instagram],
    hasMap: APP.maps,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
      />
      <section className="mast">
        <div className="wrap launch">
          <div className="lead">
            <a className="location" href={APP.directions}>
              <MapPin size={15} />
              Jhumri Telaiya, Jharkhand
            </a>
            <h1>
              Learn computer
              <br />
              skills <em>by doing.</em>
            </h1>
            <p>
              From your first spreadsheet to a full-stack app, explore {courses.length} computer and IT
              courses at Google Computer Classes.
            </p>
            <div className="actions">
              <Link className="btn" href="/courses">
                Explore courses <ArrowRight />
              </Link>
              <a className="btn outline" href={APP.whatsapp}>
                <MessageCircle />
                WhatsApp
              </a>
            </div>
            <a className="review" href={APP.profile} title={'Google Maps rating on ' + APP.ratingDate}>
              <Star size={18} color="#eb9900" fill="#ffbd26" />
              <strong>{APP.rating} / 5</strong> on Google Maps <ArrowUpRight size={15} />
            </a>
          </div>
          <Image
            src="/computer-skills.png"
            alt=""
            width={1402}
            height={1122}
            priority
            sizes="(max-width:740px) 90vw, (max-width:1280px) 48vw, 600px"
            className="machine"
          />
        </div>
      </section>
      <section className="wrap block collection">
        <div className="heading">
          <div>
            <div className="kicker">Course catalogue</div>
            <h2>Find your course</h2>
          </div>
          <Link className="link" href="/courses">
            All {courses.length} courses <ArrowRight />
          </Link>
        </div>
        <CourseGrid limit={4} />
      </section>
      <section className="wrap highlight">
        <div>
          <div className="kicker">Course spotlight</div>
          <h2>Full Stack Java Development</h2>
          <p>
            Learn how a React interface connects to a Java backend. Build REST APIs with Spring Boot and
            work with data in MySQL.
          </p>
          <Link className="btn small" href="/courses/full-stack-java">
            Explore Java <ArrowRight />
          </Link>
        </div>
        <div className="topics">
          {[
            'Core and advanced Java',
            'Spring Boot and Hibernate',
            'React, HTML, CSS and JavaScript',
            'Git, Maven and JUnit',
            'Live projects and interview preparation',
          ].map((t) => (
            <div key={t}>
              <Check size={17} />
              {t}
            </div>
          ))}
        </div>
      </section>
      <section className="wrap block">
        <div className="heading">
          <h2>Learn at your own pace</h2>
          <Link href="/blog" className="link">
            All guides <ArrowRight />
          </Link>
        </div>
        <Guides />
      </section>
      <section className="soft">
        <div className="wrap block">
          <Visit />
        </div>
      </section>
      <section className="wrap block faq">
        <h2>Before you enrol</h2>
        <details>
          <summary>Which course should I start with?</summary>
          <p>
            Choose{' '}
            <Link className="inline" href="/courses/computer-fundamentals">
              Basic Computer Course
            </Link>{' '}
            to practise typing, files and email. For office work, look at MS Office or Advanced Excel.
            For programming, compare the Java, Python, PHP and Node.js courses.
          </p>
        </details>
        <details>
          <summary>How do I find the fees, duration and next batch?</summary>
          <p>
            Pick your course on the{' '}
            <Link className="inline" href="/admissions">
              enquiry form
            </Link>
            . Send your questions on WhatsApp or call{' '}
            <a href={APP.call} className="inline">
              {APP.phone}
            </a>{' '}
            for current details.
          </p>
        </details>
        <details>
          <summary>Where are classes held?</summary>
          <p>
            {APP.address}.{' '}
            <a className="inline" href={APP.directions}>
              Get directions
            </a>
          </p>
        </details>
      </section>
      <Invite />
    </>
  );
}
