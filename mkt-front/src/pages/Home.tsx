import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Deities } from '../components/Deities';
import { FestivalCalendar } from '../components/FestivalCalendar';
import { TempleTimings } from '../components/TempleTimings';
import { Donations } from '../components/Donations';

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      {/* <Deities /> */}
      {/* <FestivalCalendar /> */}
      <TempleTimings />
      {/* <Donations /> */}
    </>
  );
}