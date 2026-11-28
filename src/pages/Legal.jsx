import { Link } from 'react-router-dom'
import { company } from '../data/site'
import { Button, Reveal } from '../components/ui'
import { PageHero } from '../components/sections'

function LegalBody({ sections }) {
  return (
    <section className="bg-white px-6 py-14 sm:py-20">
      <Reveal className="mx-auto max-w-4xl">
        <p className="text-sm text-muted">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <div className="mt-8 space-y-9">
          {sections.map(([h, body], i) => (
            <div key={h} className="border-l-2 border-line pl-6 transition-colors duration-300 hover:border-brand">
              <h2 className="text-xl font-bold"><span className="text-brand">{i + 1}.</span> {h}</h2>
              <p className="mt-2.5 leading-relaxed text-body">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 rounded-xl bg-canvas p-6 text-sm text-body">
          Questions? Contact us at <a href={`mailto:${company.email}`} className="font-semibold text-brand">{company.email}</a> or visit our <Link to="/contact" className="font-semibold text-brand">contact page</Link>.
        </p>
      </Reveal>
    </section>
  )
}

export function Privacy() {
  return (
    <>
      <PageHero crumb="Privacy Policy" eyebrow="Legal" title="Privacy" highlight="Policy" sub={`How ${company.name} collects, uses and protects your information.`} />
      <LegalBody sections={[
        ['Information we collect', 'We collect information you provide directly, such as your name, email address, phone number and message when you contact us, apply for a role or request a quote. We may also collect basic, non-identifying usage data such as browser type and pages visited.'],
        ['How we use information', 'We use your information to respond to enquiries, provide and improve our services, process job applications and communicate with you about projects you have requested. We do not sell your personal information.'],
        ['Sharing of information', 'We share information only with trusted service providers who help us operate our business, and only as needed, or when required by law.'],
        ['Data security', 'We use reasonable technical and organisational measures to protect your information. However, no method of transmission over the internet is completely secure.'],
        ['Cookies', 'Our website may use cookies to improve your browsing experience. You can control cookies through your browser settings.'],
        ['Your rights', 'You may request access to, correction of or deletion of your personal information by contacting us.'],
        ['Changes to this policy', 'We may update this policy from time to time. Changes will be posted on this page with an updated date.'],
      ]} />
    </>
  )
}

export function Terms() {
  return (
    <>
      <PageHero crumb="Terms & Conditions" eyebrow="Legal" title="Terms &" highlight="Conditions" sub="Please read these terms carefully before using our website." />
      <LegalBody sections={[
        ['Acceptance of terms', 'By accessing this website, you agree to these terms. If you do not agree, please do not use the website.'],
        ['Use of website', 'You agree to use this website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the website.'],
        ['Intellectual property', `All content on this website, including text, graphics, logos and design, is the property of ${company.name} unless otherwise stated and may not be reproduced without permission.`],
        ['Services', 'Information about our services is provided for general purposes. Specific project terms, deliverables and pricing are agreed separately in writing with each client.'],
        ['Limitation of liability', 'We make every effort to keep information accurate but do not guarantee completeness. We are not liable for any loss arising from use of this website.'],
        ['Governing law', 'These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts in Chennai, Tamil Nadu.'],
      ]} />
    </>
  )
}

export function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-canvas px-6 pt-32 text-center">
      <div>
        <p className="font-display text-[8rem] font-extrabold leading-none text-brand sm:text-[10rem]">404</p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="mt-3 text-body">The page you are looking for doesn't exist or has moved.</p>
        <div className="mt-8"><Button to="/">Back to Home</Button></div>
      </div>
    </section>
  )
}
