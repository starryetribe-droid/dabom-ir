import React from 'react';
import { LNB } from './components/Navigation/LNB';

import { Slide01Introduction } from './components/sections/Slide01Introduction';
import { Slide02Problem } from './components/sections/Slide02Problem';
import { Slide03Solution } from './components/sections/Slide03Solution';
import { Slide04Product } from './components/sections/Slide04Product';
import { Slide05Evidence } from './components/sections/Slide05Evidence';
import { Slide06Technology } from './components/sections/Slide06Technology';
import { Slide07Market } from './components/sections/Slide07Market';
import { Slide08Target } from './components/sections/Slide08Target';
import { Slide09Competition } from './components/sections/Slide09Competition';
import { Slide10BusinessModel } from './components/sections/Slide10BusinessModel';
import { Slide11Traction } from './components/sections/Slide11Traction';
import { Slide12Roadmap } from './components/sections/Slide12Roadmap';
import { Slide13Team } from './components/sections/Slide13Team';
import { Slide14Funding } from './components/sections/Slide14Funding';
import { Slide15Closing } from './components/sections/Slide15Closing';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <div className="relative h-screen w-full bg-[#FBFBFD] text-[#1d1d1f] font-sans overflow-hidden">
      <LNB />
      <main className="h-full w-full overflow-y-scroll scroll-smooth no-scrollbar snap-y snap-mandatory relative z-10">
        <Slide01Introduction />
        <Slide02Problem />
        <Slide03Solution />
        <Slide04Product />
        <Slide05Evidence />
        <Slide06Technology />
        <Slide07Market />
        <Slide08Target />
        <Slide09Competition />
        <Slide10BusinessModel />
        <Slide11Traction />
        <Slide12Roadmap />
        <Slide13Team />
        <Slide14Funding />
        <Slide15Closing />
        <Footer />
      </main>
    </div>
  );
}

export default App;
