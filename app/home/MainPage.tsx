import React from 'react'
import HeroSection from './HeroSection'
import About from './About'
import Services from './Services'
import PatientBenefits from './PatientBenefits'
import HealthCalculator from './HealthCalculator'
import Doctors from './Doctors'
import Reviews from './Reviews'
import Appointment from './Appointment'

const MainPage = () => {
  return (
    <>
    <HeroSection/>
    <About/>
    <Services/>
    <PatientBenefits/>
    <HealthCalculator/>
    <Doctors/>
    <Reviews/>
    <Appointment/>
    </>
  )
}

export default MainPage