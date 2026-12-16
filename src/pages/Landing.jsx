import { useState } from 'react';
import { Link } from 'react-router-dom';
import Countdown from '../components/Countdown.jsx';
import { useTranslation } from '../hooks/useTranslation.jsx';
import { useSubmissionsOpen } from '../lib/useSubmissionsOpen.js';
import OrganicCta from '../components/OrganicCta.jsx';
import { JURY_CONTENT } from './juryData.js';

// ── Состав жюри. Фото — постоянный ассет; тексты берутся из juryData (по языку),
//    чтобы объёмный профиль не раздувал i18n. ──
const JURY_PHOTOS = ['/jury/kosobuko.jpg', '/jury/radaev.jpg', '/jury/ge.jpg'];

export default function Landing() {
  const { t, lang } = useTranslation();
  const submOpen = useSubmissionsOpen(); // undefined = loading, then true/false
  const juryContent = JURY_CONTENT[lang] || JURY_CONTENT.ru;


  return (
    <main>
      {/* HERO - type carries the screen, everything else is a footnote to it */}
      <section className="ed-hero" id="opencall">
        {/* Colour and grain are the hero's, so the page below stays white */}
        <div className="wash" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <div className="grain" aria-hidden="true" />

        {/* The name is the way back to the top of the site. */}
        <h1 className="ed-title">
          {/* Already on "/", so the router would do nothing - scroll explicitly. */}
          <a
            href="/"
            aria-label="Eurasia Art Platform"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <span>Eurasia Art</span>
            <span>Platform</span>
          </a>
        </h1>

        <div className="ed-hero__foot">
          {submOpen === undefined ? (
            <div className="hero-loading" aria-hidden="true" />
          ) : submOpen ? (
            <Link to="/apply" className="ed-cta">{t('nav.apply')}</Link>
          ) : (
            <>
              <p className="ed-micro">{t('opencall.closedTitle')}</p>
              <p className="ed-micro ed-micro--faint">{t('opencall.closedNote')}</p>
            </>
          )}
        </div>
      </section>

      {/* MANIFEST */}
      <section className="block manifest">
        <div className="container">
          {/* While the call is open the clock stands beside the statement.
              Closed, there is no clock, and the statement alone in the left
              half left the right half empty: it becomes a spread instead, the
              heading in its own column and the text running beside it. */}
          <div className={`manifest-lede${submOpen === false ? ' manifest-lede--spread' : ''}`}>
          <div className="manifest-text">
            <div className="manifest-head">
              <span className="eyebrow">{t('manifest.eyebrow')}</span>
              <h2>
                {t('manifest.titlePart1')}
                <em>{t('manifest.titleEm')}</em>
              </h2>
            </div>
            <div className="manifest-body">
              <p>
                {t('manifest.p1Start')}<em>{t('manifest.p1Em')}</em>{t('manifest.p1Rest')}
              </p>
              <p>{t('manifest.p2')}</p>
              <p>{t('manifest.p3')}</p>
              <p>{t('manifest.p4')}</p>
              <p>{t('manifest.p5')}</p>
            </div>
          </div>

            {/* The clock sits beside the statement, where the run of words used
                to be: four figures on rules with their units beneath. It counts
                down to the submission deadline, so it only belongs here while the
                open call is actually accepting applications - once closed, the
                deadline is moot and the hero already carries the closed notice. */}
            {submOpen === true ? (
              <div className="manifest-clock">
                <span className="manifest-clock__label">{t('opencall.deadlineLabel')}</span>
                <Countdown />
              </div>
            ) : null}
          </div>

        </div>
      </section>

      {/* TEAM / JURY */}
      <section className="block" id="team">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t('team.eyebrow')}</span>
            <h2>
              {t('team.titlePart1')}
              <em>{t('team.titleEm')}</em>
            </h2>
            <p className="section-intro">{t('team.intro')}</p>
          </div>

          <div className="jury-grid jury-grid--feature">
            {juryContent.members.map((meta, i) => (
              <JuryMember
                key={meta.name}
                id={`jury-detail-${i}`}
                photo={JURY_PHOTOS[i]}
                name={meta.name}
                meta={meta}
                readMore={juryContent.readMore}
                collapse={juryContent.collapse}
              />
            ))}
          </div>
        </div>
      </section>

      {/* INDEX - the reference's stacked list of oversized titles */}
      {/* CONTACT */}
      <ContactBlock />
    </main>
  );
}

// ── One juror: photo + short bio always visible, full profile revealed on click ──
function JuryMember({ id, photo, name, meta, readMore, collapse }) {
  const [open, setOpen] = useState(false);
  const bioFull = Array.isArray(meta.bioFull) ? meta.bioFull : [];
  const facts = Array.isArray(meta.facts) ? meta.facts : [];
  const sections = Array.isArray(meta.sections) ? meta.sections : [];
  const collections = meta.collections && Array.isArray(meta.collections.items) ? meta.collections : null;
  const hasDetail = bioFull.length || facts.length || sections.length || collections;

  return (
    <div className="jury-member">
      <div className="jury-photo">
        <img src={photo} alt={name} loading="lazy" />
      </div>
      <div className="jury-body">
        <div className="role">{meta.role}</div>
        <h4>{name}</h4>
        {meta.years ? <div className="jury-years">{meta.years}</div> : null}
        <p className="bio">{meta.bio}</p>

        {hasDetail ? (
          <>
            <button
              type="button"
              className="jury-toggle"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="arw" aria-hidden="true">›</span>
              {open ? collapse : readMore}
            </button>

            {open ? (
              <div className="jury-detail" id={id}>
                {bioFull.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}

                {facts.length ? (
                  <div className="jury-facts">
                    {facts.map((f, k) => (
                      <div className="jf" key={k}>
                        <div className="jf-label">{f.label}</div>
                        <div className="jf-val">
                          {f.value}
                          {f.note ? <span>{f.note}</span> : null}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {sections.map((sec, si) => (
                  <div className="jury-selected" key={si}>
                    {sec.heading ? <div className="js-head">{sec.heading}</div> : null}
                    <ul>
                      {(sec.items || []).map((s, k) => (
                        <li key={k}>
                          <span className="yr">{s.year}</span>
                          <span className="ev">
                            {s.title}
                            {s.note ? <span>{s.note}</span> : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {collections ? (
                  <div className="jury-collections">
                    {collections.label ? <div className="js-head">{collections.label}</div> : null}
                    <ul>
                      {collections.items.map((c, k) => (
                        <li key={k}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}

// ── Contact form with state + validation + simulated submit ──
function ContactBlock() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error' | 'unavailable'
  const [errors, setErrors] = useState({});
  // Errors are withheld until a field has been left or the form submitted -
  // showing "required" under everything untouched reads as an accusation.
  const [touched, setTouched] = useState({});

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: null }));
  };

  const validate = (f = form) => {
    const next = {};
    if (!f.name.trim()) next.name = t('apply.required');
    if (!f.email.trim()) next.email = t('apply.required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) next.email = t('apply.invalidEmail');
    if (!f.message.trim()) next.message = t('apply.required');
    return next;
  };

  const blur = (k) => {
    setTouched((s0) => ({ ...s0, [k]: true }));
    const found = validate();
    setErrors((e) => ({ ...e, [k]: found[k] || null }));
  };

  const shown = (k) => (touched[k] || status === 'validation' ? errors[k] : null);

  // Everything they typed, ready to send by hand if the relay is down.
  const mailtoHref = `mailto:info@eurasiaartplatform.com?subject=${encodeURIComponent(form.subject || 'EAP')}`
    + `&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}${form.email ? ` <${form.email}>` : ''}`)}`;

  const submit = async (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setTouched({ name: true, email: true, message: true });
      setStatus('validation');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        // Never report a delivery we cannot back up.
        const data = await res.json().catch(() => ({}));
        setStatus(data.code === 'no_transport' ? 'unavailable' : 'error');
        return;
      }
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTouched({});
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const field = (key, { type = 'text', ph, multiline = false } = {}) => {
    const err = shown(key);
    const id = `contact-${key}`;
    const required = key !== 'subject';
    const props = {
      id,
      value: form[key],
      placeholder: ph,
      onChange: (e) => update(key, e.target.value),
      onBlur: () => blur(key),
      'aria-invalid': err ? 'true' : undefined,
      'aria-describedby': err ? `${id}-err` : undefined,
      className: err ? 'error' : '',
    };
    return (
      <div className={`cx-field${multiline ? ' cx-field--wide' : ''}`}>
        <label htmlFor={id}>
          {t(`contact.${key}`)} {required && <span className="req">*</span>}
        </label>
        {multiline ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
        {err && <span className="cx-error" id={`${id}-err`}>{err}</span>}
      </div>
    );
  };

  return (
    <section className="cx" id="contact">
      <div className="cx__inner">
        <div className="cx__left">
          <h2 className="cx__title">{t('contact.lead')}</h2>

          <form className="cx__form" onSubmit={submit} noValidate>
            <div className="cx__row">
              {field('name', { ph: t('contact.namePh') })}
              {field('email', { type: 'email', ph: t('contact.emailPh') })}
            </div>
            {field('subject', { ph: t('contact.subjectPh') })}
            {field('message', { ph: t('contact.messagePh'), multiline: true })}

            <OrganicCta type="submit" disabled={status === 'sending'} className="cx__send">
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </OrganicCta>

            {status === 'success' && <p className="cx__note">{t('contact.successMsg')}</p>}
            {(status === 'error' || status === 'unavailable') && (
              <p className="cx__note cx__note--bad">
                {t('contact.errorMsg')}{' '}
                {/* The relay can fail for reasons the sender cannot do anything
                    about. Telling them to write to us by hand throws away what
                    they already typed; this carries it into their mail client
                    instead, subject and body intact. */}
                <a className="cx__mailto" href={mailtoHref}>{t('contact.errorMailto')}</a>
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
