import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import PartnersSlider from '../components/Partners';
import AbouttheFoundation from '../components/AbouttheFoundation';
import Containers from '../components/Containersbox';
import CustomersSection from '../components/CustomersSection';
import ServicesSection from '../components/ServicesSection';
import DownloadAppSection from '../components/DownloadAppSection';
import { Follow } from '../components/Follow';

const Home = () => {
  return (
    <>
      <HeroSection></HeroSection>
      <AboutSection></AboutSection>
      <Containers></Containers>
       <CustomersSection></CustomersSection>
      <PartnersSlider></PartnersSlider>
      <Follow></Follow>

      {/* 
      
     
      <DownloadAppSection></DownloadAppSection> 
     */}
    </>
  );
}

export default Home;
