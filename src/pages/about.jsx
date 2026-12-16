import React from 'react'
import AboutBanner from '../component/about-banner'
import AboutUs from '../component/about-us'
import HowWork from '../component/how-work'
import SEO from '../component/SEO'

function About() {
  return (
    <main>
      <SEO 
        title="About Eacyclic – Official Online Store in Kerala & India" 
        description="Learn about Eacyclic (eacyclic.com), based in Edavannappara, Malappuram, Kerala — making thoughtful home utilities, decor, and everyday products easy to buy across India." 
        keywords="about eacyclic, eacyclic.com, online shopping Kerala, buy products Malappuram"
        canonical="https://eacyclic.com/about"
        pageType="AboutPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <AboutBanner />
      <AboutUs />
      <HowWork />
    </main>
  )
}

export default About