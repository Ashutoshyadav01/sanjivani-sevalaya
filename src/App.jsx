import { useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  Activity, Baby, Bone, CalendarDays, CheckCircle2, ChevronRight, HeartPulse,
  Menu, Phone, ShieldCheck, Stethoscope, Syringe, Waves, MapPin,
  Clock, Accessibility, X, ArrowRight, Sparkles, Users, IndianRupee,
  Mail, Globe, Camera, MessageCircle, ScanLine,
} from 'lucide-react'
import { hospitalConfig } from './config/hospitalConfig'
import { departments } from './data/hospitalData'
import doctorImage from './assets/doctor-1.jpeg'
import informationVideo from './assets/information video.mp4'
import hospitalVideo from './assets/hospital video.mp4'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import DepartmentsPage from './pages/DepartmentsPage'
import ServicesPage from './pages/ServicesPage'
import FacilitiesPage from './pages/FacilitiesPage'
import ContactPage from './pages/ContactPage'

const iconMap = { Stethoscope, HeartPulse, Baby, Syringe, Bone }

const navItems = [
  ['Home', '/'], ['About Us', '/about-us'], ['Departments', '/departments'],
  ['Services', '/services'], ['Facilities', '/facilities'], ['Contact', '/contact'],
]

function Logo({ light = false }) {
  return (
    <Link className="brand" to="/" aria-label="Sanjivani Sewalaya home">
      <span className="brand-mark"><HeartPulse size={23} /></span>
      <span className={light ? 'brand-text brand-text-light' : 'brand-text'}>
        <strong>Sanjivani Sewalaya</strong>
        <small>Nursing & Maternity Home</small>
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container nav">
        <Logo />
        <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="icon-call" href={hospitalConfig.phoneLink} aria-label="Call hospital"><Phone size={19} /></a>
          <Link className="btn btn-primary nav-book" to="/contact"><CalendarDays size={17} /> Book Appointment</Link>
          <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={center ? 'section-heading section-heading-center' : 'section-heading'}>
      {eyebrow && <span className={light ? 'eyebrow eyebrow-light' : 'eyebrow'}>{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function Hero() {
  const slides = [
    {
      title: <>Compassionate Healthcare for <em>You and Your Family</em></>,
      text: 'Quality medical, surgical and maternity care for families in Jhusi, Prayagraj. We are committed to providing accessible and compassionate healthcare.',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=85',
      alt: 'Doctor consulting with a patient',
    },
    {
      title: <>Supporting <em>Women and Mothers</em> with Compassion</>,
      text: 'Personalised support for pregnancy-related care, maternity services and gynaecological consultations.',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1200&q=85',
      alt: 'Mother and newborn in maternity care',
    },
    {
      title: <>Trusted Medical Care <em>Close to Home</em></>,
      text: 'General medical, surgical and orthopaedic consultations for patients and families in Jhusi and Prayagraj.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85',
      alt: 'Medical professional providing patient care',
    },
  ]
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused, slides.length])

  const previousSlide = () => setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  const nextSlide = () => setActiveSlide((current) => (current + 1) % slides.length)
  const slide = slides[activeSlide]

  return (
    <main>
      <section
        className="hero-section home-carousel"
        id="home"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
        }}
        aria-roledescription="carousel"
        aria-label="Hospital care highlights"
      >
        <img key={slide.image} className="home-carousel-image" src={slide.image} alt="" />
        <div className="container home-carousel-content">
          <div className="hero-copy" key={`copy-${activeSlide}`} aria-live="polite">
            <span className="hero-tag"><span /> Caring for Families in Jhusi</span>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/contact">Book an Appointment <ArrowRight size={18} /></Link>
              <a className="btn btn-outline" href={hospitalConfig.phoneLink}><Phone size={18} /> Call Hospital</a>
            </div>
          </div>
        </div>
        <div className="carousel-dots" aria-label="Choose a slide">
          {slides.map((item, index) => (
            <button
              key={item.alt}
              type="button"
              className={index === activeSlide ? 'carousel-dot active' : 'carousel-dot'}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show slide ${index + 1}: ${item.alt}`}
              aria-current={index === activeSlide ? 'true' : undefined}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-media">
          <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=85" alt="Bright and welcoming hospital environment" />
          <div className="about-accent"><ShieldCheck size={30} /><span>Trusted care<br />for every family</span></div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="About the Hospital" title="Welcome to Sanjivani Sewalaya Nursing & Maternity Home" />
          <p className="lead">Sanjivani Sewalaya Nursing and Maternity Home is a healthcare facility located in Jhusi, Prayagraj, offering general medical, surgical, maternity and women’s healthcare services.</p>
          <p>Our focus is on accessible, compassionate and affordable healthcare for local families.</p>
          <div className="about-features">
            <div><span><Users size={22} /></span><div><strong>Patient-Focused Care</strong><small>Care designed around individual needs</small></div></div>
            <div><span><HeartPulse size={22} /></span><div><strong>Medical & Maternity Services</strong><small>Support across key healthcare needs</small></div></div>
            <div><span><MapPin size={22} /></span><div><strong>Accessible Healthcare</strong><small>Conveniently located in Jhusi</small></div></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function QuickActions() {
  const actions = [
    {
      icon: CalendarDays,
      title: 'Book Appointment',
      text: 'Check availability',
      link: '/contact',
      external: false,
    },
    {
      icon: Stethoscope,
      title: 'Find a Doctor',
      text: 'Dr Arvind Srivastava',
      link: '#doctor',
      anchor: true,
    },
    {
      icon: Phone,
      title: 'Call the Hospital',
      text: hospitalConfig.phoneDisplay,
      link: hospitalConfig.phoneLink,
      external: true,
    },
  ]

  return (
    <section className="quick-actions" aria-label="Quick hospital actions">
      <div className="container quick-actions-grid">
        {actions.map(({ icon: Icon, title, text, link, external, anchor }) => (
          external ? (
            <a className="quick-action-card" href={link} key={title}>
              <span className="quick-action-icon"><Icon size={22} /></span>
              <div><strong>{title}</strong><small>{text}</small></div>
              <ChevronRight size={18} />
            </a>
          ) : anchor ? (
            <a className="quick-action-card" href={link} key={title}>
              <span className="quick-action-icon"><Icon size={22} /></span>
              <div><strong>{title}</strong><small>{text}</small></div>
              <ChevronRight size={18} />
            </a>
          ) : (
            <Link className="quick-action-card" to={link} key={title}>
              <span className="quick-action-icon"><Icon size={22} /></span>
              <div><strong>{title}</strong><small>{text}</small></div>
              <ChevronRight size={18} />
            </Link>
          )
        ))}
      </div>
    </section>
  )
}

export function DoctorProfile() {
  return (
    <section className="doctor-section" id="doctor">
      <div className="container doctor-grid">
        <div className="doctor-media">
          <img src={doctorImage} alt="Dr Arvind kumar Srivastava, MBBS, MD" />
        </div>
        <div className="doctor-copy">
          <span className="eyebrow">Meet Your Doctor</span>
          <h2>Dr Arvind kumar Srivastava</h2>
          <p className="doctor-credentials">MBBS, MD <span /> Surgeon</p>
          <p>Dr Arvind kumar Srivastava provides focused medical and surgical care with a compassionate, patient-first approach for individuals and families in Jhusi and Prayagraj.</p>
          <div className="doctor-details">
            <div><Stethoscope size={22} /><span><strong>Medical & Surgical Care</strong><small>Consultation and clinical support</small></span></div>
            <div><HeartPulse size={22} /><span><strong>Patient-Focused Approach</strong><small>Personalised and respectful care</small></span></div>
          </div>
          <Link className="btn btn-primary" to="/contact">Consult Dr Arvind kumar Srivastava <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  )
}

export function HospitalVideos() {
  return (
    <section className="videos-section" id="hospital-videos">
      <div className="container">
        <SectionHeading
          eyebrow="Watch & Learn"
          title="Information and Hospital Videos"
          text="Watch information about Sanjivani Sewalaya and take a closer look at our hospital."
          center
        />
        <div className="video-grid">
          <article className="video-card">
            <video controls preload="metadata">
              <source src={informationVideo} type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <div>
              <span className="eyebrow">Hospital Information</span>
              <h3>Information Video</h3>
              <p>Learn more about our healthcare services and approach to patient care.</p>
            </div>
          </article>
          <article className="video-card">
            <video controls preload="metadata">
              <source src={hospitalVideo} type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <div>
              <span className="eyebrow">Inside the Hospital</span>
              <h3>Hospital Video</h3>
              <p>Explore Sanjivani Sewalaya Nursing & Maternity Home.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function PatientNotice() {
  return (
    <section className="patient-notice" aria-label="Important patient information">
      <div className="container patient-notice-inner">
        <span className="patient-notice-icon"><HeartPulse size={22} /></span>
        <p><strong>Need help?</strong> For appointments or urgent enquiries, please call or WhatsApp the hospital directly.</p>
        <a href={hospitalConfig.phoneLink}><Phone size={17} /> Call Now</a>
      </div>
    </section>
  )
}

export function FAQ() {
  const faqs = [
    ['How can I book an appointment?', 'Call or WhatsApp Sanjivani Sewalaya using the appointment form or the fixed contact buttons. The hospital team can confirm availability and timing.'],
    ['Do I need to confirm my appointment before visiting?', 'Yes. Appointment availability and doctor timing should be confirmed directly with the hospital before travel.'],
    ['What services are available?', 'The hospital provides general medical, surgical and maternity-related care. Available procedures and diagnostic services should be confirmed with the hospital.'],
    ['Is Ayushman Bharat accepted?', 'The hospital is reported to be empanelled under Ayushman Bharat PM-JAY. Patients should confirm current eligibility, covered treatments and card requirements before treatment.'],
    ['Where is the hospital located?', 'Sanjivani Sewalaya is located in Jhusi, Prayagraj. Use the Directions link or call the hospital for location guidance.'],
  ]

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Answers Before Your Visit"
          text="Please confirm appointment timing and service availability directly with the hospital."
        />
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronRight size={18} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PatientFeedback() {
  const reviews = [
    {
      name: 'Ashutosh Kumar',
      time: 'Google Review',
      text: 'The doctor is calm, experienced and approachable. I met him during my treatment and found him to be one of the best doctors in Prayagraj.',
    },
    {
      name: 'Avaneesh Shukla',
      time: 'Google Review',
      text: 'A good hospital with useful facilities and a supportive, polite staff that communicates well and provides attentive service to patients.',
    },
  ]

  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        <div className="reviews-heading">
          <div>
            <span className="eyebrow">Google Reviews</span>
            <h2>What Patients Say</h2>
            <p>Reviews are shown exactly as shared on Google.</p>
          </div>
          <a
            className="btn btn-primary"
            href={hospitalConfig.googleListingUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> View & Add a Google Review
          </a>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={`${review.name}-${review.time}`}>
              <div className="review-stars" aria-label="5 star review">★★★★★</div>
              <blockquote>“{review.text}”</blockquote>
              <div className="review-author">
                <span>{review.name.charAt(0)}</span>
                <div><strong>{review.name}</strong><small>{review.time}</small></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Departments() {
  return (
    <section className="section section-tint" id="departments">
      <div className="container">
        <SectionHeading eyebrow="Our Specialties" title="Medical Departments" text="Comprehensive care and professional support for your healthcare needs." center />
        <div className="department-grid">
          {departments.map((dept) => {
            const Icon = iconMap[dept.icon]
            return (
              <article className="department-card" key={dept.name}>
                <div className="department-icon"><Icon size={30} /></div>
                <h3>{dept.name}</h3>
                <p>{dept.description}</p>
                <Link to="/contact">Learn More <ChevronRight size={16} /></Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const services = [
    { icon: ScanLine, title: 'Laparoscopic Surgery', text: 'Specialised surgical procedures with focused clinical care.', type: 'Hospital service' },
    { icon: Sparkles, title: 'Laser Surgery', text: 'Laser-assisted surgical procedures as available at the hospital.', type: 'Hospital service' },
    { icon: Waves, title: 'Ultrasound Services', text: 'Diagnostic imaging for clinical evaluation and maternity care.', type: 'Hospital service' },
    { icon: Stethoscope, title: 'Pathology Testing', text: 'Testing arranged through diagnostic partners when required.', type: 'External diagnostic partner' },
    { icon: ScanLine, title: 'X-Ray Services', text: 'X-ray diagnostics arranged through external diagnostic partners.', type: 'External diagnostic partner' },
  ]
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading eyebrow="Procedures & Diagnostics" title="Specialised Procedures & Diagnostics" text="Explore available hospital procedures and diagnostic support. Diagnostic availability may vary and external partner arrangements are clearly identified." center />
        <div className="services-grid">
          {services.map(({ icon: Icon, title, text, type }) => (
            <article className="service-card" key={title}>
              <span className="service-icon"><Icon size={25} /></span>
              <div><h3>{title}</h3><p>{text}</p><span className={type.startsWith('External') ? 'service-type partner' : 'service-type'}>{type}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Maternity() {
  return (
    <section className="maternity-section" id="maternity">
      <div className="container maternity-grid">
        <div className="maternity-copy">
          <span className="eyebrow eyebrow-light">Maternity & Women’s Care</span>
          <h2>Supporting Mothers Through Every Stage of Motherhood</h2>
          <p>Women’s health and maternity care are important parts of our healthcare services. We aim to support women and families with compassionate maternity-related and gynaecological care.</p>
          <ul>
            <li><CheckCircle2 size={18} /> Pregnancy-related care</li>
            <li><CheckCircle2 size={18} /> Maternity services</li>
            <li><CheckCircle2 size={18} /> Women’s health consultation</li>
            <li><CheckCircle2 size={18} /> Gynaecological care</li>
          </ul>
          <Link className="btn btn-white" to="/contact">Contact Us for Maternity Care <ArrowRight size={18} /></Link>
        </div>
        <div className="maternity-media">
          <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1000&q=85" alt="Mother and newborn receiving compassionate maternity care" />
        </div>
      </div>
    </section>
  )
}

export function Ayushman() {
  return (
    <section className="ayushman-section">
      <div className="container ayushman-card">
        <div className="ayushman-mark"><ShieldCheck size={38} /></div>
        <div>
          <span className="eyebrow">Ayushman Bharat PM-JAY</span>
          <h2>Healthcare Support Through Ayushman Bharat</h2>
          <p>The hospital is reported to be listed as empanelled under the Ayushman Bharat PM-JAY scheme. Patients should contact the hospital to confirm current empanelment, covered treatments, eligibility and card-related requirements before visiting.</p>
        </div>
        <Link className="btn btn-primary" to="/contact">Enquire About Ayushman Bharat <ArrowRight size={17} /></Link>
      </div>
    </section>
  )
}

export function WhyChooseUs() {
  const features = [
    [HeartPulse, 'Patient-Centred Care', 'Individual attention and respectful clinical support.'],
    [IndianRupee, 'Affordable Healthcare', 'A focus on accessible healthcare for local families.'],
    [Stethoscope, 'Multiple Medical Specialties', 'Medical, surgical and maternity support under one service.'],
    [Users, 'Compassionate Support', 'A caring and welcoming approach for patients and families.'],
    [MapPin, 'Convenient in Jhusi', 'Accessible location for families in Jhusi and Prayagraj.'],
  ]
  return (
    <section className="section section-tint">
      <div className="container">
        <SectionHeading eyebrow="Why Choose Us" title="Care Built Around Your Needs" center />
        <div className="why-grid">
          {features.map(([Icon, title, text]) => (
            <article key={title}><span><Icon size={24} /></span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Facilities() {
  const facilities = [
    ['Hospital Environment', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85'],
    ['Patient Care Areas', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85'],
    ['Medical Consultation', 'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=900&q=85'],
  ]
  return (
    <section className="section" id="facilities">
      <div className="container">
        <SectionHeading eyebrow="Hospital Facilities" title="A Comfortable and Caring Environment" text="A welcoming setting for consultation, patient care and maternity support." center />
        <div className="facility-grid">
          {facilities.map(([title, image]) => (
            <article key={title}><img src={image} alt={`${title} placeholder`} /><div><h3>{title}</h3><span>View facility <ChevronRight size={15} /></span></div></article>
          ))}
        </div>
        <div className="facility-tags">
          <span><Accessibility size={18} /> Wheelchair access may be available</span>
          <span><Baby size={18} /> Maternity care areas</span>
          <span><MapPin size={18} /> Parking availability to confirm</span>
        </div>
      </div>
    </section>
  )
}

export function AppointmentForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [status, setStatus] = useState('')

  const onSubmit = (data) => {
    const message = [
      'Hello Sanjivani Sewalaya,',
      `I would like to make an appointment enquiry.`,
      `Name: ${data.name}`,
      `Mobile: ${data.mobile}`,
      `Department: ${data.department}`,
      `Preferred date: ${data.date}`,
      data.message ? `Message: ${data.message}` : '',
    ].filter(Boolean).join('\n')
    window.open(`${hospitalConfig.whatsappLink}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setStatus('Your enquiry is ready in WhatsApp. Please send it to complete the enquiry.')
    reset()
  }

  return (
    <section className="appointment-section" id="appointment">
      <div className="container appointment-grid">
        <div className="appointment-copy">
          <span className="eyebrow eyebrow-light">Request an Appointment</span>
          <h2>Take the Next Step Towards Better Health</h2>
          <p>Share your details and continue the enquiry through WhatsApp. Please do not include sensitive medical information in this form.</p>
          <div className="appointment-contact">
            <a href={hospitalConfig.phoneLink}><span><Phone size={21} /></span><div><small>Call us</small><strong>{hospitalConfig.phoneDisplay}</strong></div></a>
            <a href={hospitalConfig.whatsappLink} target="_blank" rel="noreferrer"><span><MessageCircle size={21} /></span><div><small>WhatsApp</small><strong>{hospitalConfig.whatsappDisplay}</strong></div></a>
          </div>
        </div>
        <form className="appointment-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h3>Send Appointment Enquiry</h3>
          <div className="form-grid">
            <label>Patient Name
              <input {...register('name', { required: 'Please enter the patient name', minLength: { value: 2, message: 'Enter at least 2 characters' } })} placeholder="Enter full name" />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </label>
            <label>Mobile Number
              <input {...register('mobile', { required: 'Please enter a mobile number', pattern: { value: /^[0-9+\-\s]{10,15}$/, message: 'Enter a valid mobile number' } })} placeholder="Enter mobile number" inputMode="tel" />
              {errors.mobile && <span className="field-error">{errors.mobile.message}</span>}
            </label>
            <label>Department
              <select {...register('department', { required: 'Please select a department' })} defaultValue="">
                <option value="" disabled>Select department</option>
                {departments.map((dept) => <option key={dept.name}>{dept.name}</option>)}
                <option>Ayushman Bharat Enquiry</option>
              </select>
              {errors.department && <span className="field-error">{errors.department.message}</span>}
            </label>
            <label>Preferred Date
              <input type="date" {...register('date', { required: 'Please select a preferred date' })} min={new Date().toISOString().split('T')[0]} />
              {errors.date && <span className="field-error">{errors.date.message}</span>}
            </label>
            <label className="full-field">Message
              <textarea {...register('message')} placeholder="Briefly describe how we can help" rows="3" />
            </label>
          </div>
          <button className="btn btn-primary form-submit" type="submit">Send Appointment Enquiry <ArrowRight size={18} /></button>
          {status && <p className="form-status" role="status"><CheckCircle2 size={18} /> {status}</p>}
        </form>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Contact Us" title="We Are Here to Help" center />
        <div className="contact-grid">
          <div className="contact-card">
            <span className="contact-icon"><Phone size={22} /></span>
            <div><small>Phone</small><strong>{hospitalConfig.phoneDisplay}</strong><p>Call the hospital for enquiries</p></div>
          </div>
          <div className="contact-card">
            <span className="contact-icon"><MessageCircle size={22} /></span>
            <div><small>WhatsApp</small><strong>{hospitalConfig.whatsappDisplay}</strong><p>Send a WhatsApp enquiry</p></div>
          </div>
          <div className="contact-card">
            <span className="contact-icon"><Clock size={22} /></span>
            <div><small>Opening Hours</small><strong>{hospitalConfig.openingHours}</strong><p>Please confirm before visiting</p></div>
          </div>
        </div>
        <div className="map-card">
          <div className="map-placeholder">
            <MapPin size={38} />
            <h3>Jhusi, Prayagraj</h3>
            <p>{hospitalConfig.addressDisplay}</p>
            <a className="btn btn-primary" href={hospitalConfig.directionsUrl} target="_blank" rel="noreferrer">Get Directions <ArrowRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PrivacyPolicy() {
  return (
    <section className="section legal-section">
      <div className="container legal-content">
        <span className="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p><strong>Last updated:</strong> December 2026</p>
        <h2>Information collected</h2>
        <p>When you use the appointment enquiry form, the information you enter is formatted for WhatsApp and is not submitted to or stored by this website.</p>
        <h2>Information you provide</h2>
        <p>Only provide information necessary for an enquiry. Please avoid sensitive medical information in form messages.</p>
        <h2>Third-party services</h2>
        <p>WhatsApp and Google Maps open through external services that have their own privacy policies.</p>
        <h2>Contact</h2>
        <p>For privacy enquiries, contact Sanjivani Sewalaya at <a href={hospitalConfig.phoneLink}>{hospitalConfig.phoneDisplay}</a>.</p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo light />
          <p>Accessible, compassionate and patient-focused general medical, surgical, maternity and women’s healthcare in Jhusi, Prayagraj.</p>
          <div className="social-links">
            <a href={hospitalConfig.social.facebook} aria-label="Facebook"><Globe size={18} /></a>
            <a href={hospitalConfig.social.instagram} aria-label="Instagram"><Camera size={18} /></a>
          </div>
        </div>
        <div><h3>Quick Links</h3>{navItems.slice(0, 6).map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</div>
        <div><h3>Departments</h3>{departments.slice(0, 5).map((dept) => <Link key={dept.name} to="/departments">{dept.name}</Link>)}</div>
        <div><h3>Contact</h3><p><MapPin size={15} /> Jhusi, Prayagraj, Uttar Pradesh</p><p><Phone size={15} /> {hospitalConfig.phoneDisplay}</p><p><Mail size={15} /> Email pending verification</p></div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Sanjivani Sewalaya Nursing & Maternity Home. All rights reserved.</p>
        <Link to="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const titles = {
      '/': 'Sanjivani Sewalaya Nursing & Maternity Home | Hospital in Jhusi',
      '/about-us': 'About Us | Sanjivani Sewalaya Nursing & Maternity Home',
      '/departments': 'Medical Departments | Sanjivani Sewalaya',
      '/services': 'Services & Diagnostics | Sanjivani Sewalaya',
      '/facilities': 'Hospital Facilities | Sanjivani Sewalaya',
      '/contact': 'Contact & Appointments | Sanjivani Sewalaya',
      '/privacy-policy': 'Privacy Policy | Sanjivani Sewalaya',
    }
    document.title = titles[pathname] || 'Sanjivani Sewalaya Nursing & Maternity Home'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <div className="floating-contact" aria-label="Quick contact">
        <a
          className="floating-call"
          href={hospitalConfig.phoneLink}
          aria-label={`Call ${hospitalConfig.phoneDisplay}`}
          title={`Call ${hospitalConfig.phoneDisplay}`}
        >
          <Phone size={21} />
          <span>Call</span>
        </a>
        <a
          className="floating-whatsapp"
          href={hospitalConfig.whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${hospitalConfig.whatsappDisplay}`}
          title={`WhatsApp ${hospitalConfig.whatsappDisplay}`}
        >
          <MessageCircle size={22} />
          <span>WhatsApp</span>
        </a>
      </div>
    </BrowserRouter>
  )
}
