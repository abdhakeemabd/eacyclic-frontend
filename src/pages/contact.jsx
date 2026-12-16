import React from 'react'
import ContactBanner from '../component/contact-banner'
import ContactForm from '../component/contact-form'
import SEO from '../component/SEO'

function Contact() {
  return (
    <main>
      <SEO 
        title="Contact Eacyclic – Customer Support & Order Help" 
        description="Get in touch with Eacyclic (eacyclic.com). Call +91 98460 07257 or email eacyclic@gmail.com for order tracking, Cash on Delivery, and product support across Kerala & India." 
        keywords="contact eacyclic, eacyclic support, eacyclic customer service, eacyclic phone"
        canonical="https://eacyclic.com/contact"
        pageType="ContactPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <ContactBanner />
      <ContactForm />
    </main>
  )
}

export default Contact