import { Link } from 'react-router-dom'
import { Activity, Baby, Bone, HeartPulse, Stethoscope, Syringe, ArrowRight } from 'lucide-react'
import { departments } from '../data/hospitalData'

const departmentDetails = {
  'General Medicine': ['General medical consultation', 'Evaluation and treatment of common illnesses', 'Referral guidance when specialist care is needed'],
  'Obstetrics & Gynaecology': ['Women’s health consultation', 'Pregnancy-related care', 'Gynaecological consultation'],
  'Maternity Care': ['Pregnancy-related support', 'Maternity medical services', 'Maternal healthcare guidance'],
  'General Surgery': ['General surgical consultation', 'Laparoscopic surgery', 'Laser-assisted surgical procedures'],
  'Orthopaedics': ['Bone and joint consultation', 'Musculoskeletal care', 'Evaluation of joint and mobility concerns'],
}

const iconMap = { Stethoscope, HeartPulse, Baby, Syringe, Bone }

export default function DepartmentsPage() {
  return (
    <main className="department-page">
      <section className="department-page-hero">
        <div className="container department-page-heading">
          <span className="eyebrow eyebrow-light">Departments</span>
          <h1>Medical Departments for Everyday and Specialised Care</h1>
          <p>Our department information helps you understand which service may be relevant to your healthcare enquiry.</p>
        </div>
      </section>
      <section className="section">
        <div className="container department-detail-grid">
          {departments.map((department) => {
            const Icon = iconMap[department.icon]
            return (
              <article className="department-detail-card" key={department.name}>
                <div className="department-detail-icon"><Icon size={28} /></div>
                <div>
                  <h2>{department.name}</h2>
                  <p>{department.description}</p>
                  <ul>
                    {departmentDetails[department.name].map((item) => (
                      <li key={item}><Activity size={15} /> {item}</li>
                    ))}
                  </ul>
                  <Link to="/contact">Enquire about this department <ArrowRight size={16} /></Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
      <section className="department-consultation">
        <div className="container">
          <h2>Not sure which department to contact?</h2>
          <p>Send an enquiry and our team can help direct your request to the appropriate service.</p>
          <Link className="btn btn-primary" to="/contact">Contact the Hospital <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  )
}
