import ScrollProvider from '@/components/gsap/ScrollProvider';
import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import TickerStrip from '@/components/sections/TickerStrip';
import SelectedWork from '@/components/sections/SelectedWork';
import AboutPhilosophy from '@/components/sections/AboutPhilosophy';
import DesignProcess from '@/components/sections/DesignProcess';
import CaseStudy from '@/components/sections/CaseStudy';
import AlgorithmicStory from '@/components/sections/AlgorithmicStory';
import Testimonials from '@/components/sections/Testimonials';
import Writing from '@/components/sections/Writing';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

// Canvas embedded section
import WebGLCanvas from '@/components/canvas/WebGLCanvas';
import BaseSection from '@/components/sections/BaseSection';

export default function Home() {
  return (
    <>
      <Navigation />
      
      <ScrollProvider>
        {/* We map the indices backwards so z-index stacks properly from back to front */}
        <Hero index={14} />
        <TickerStrip index={13} />
        <SelectedWork index={12} />
        
        {/* 05 INTERACTIVE NODE GRAPH (Skills/Connections) */}
        <BaseSection id="neural-graph" index={11} className="card-elevated">
           <div className="stack" style={{ padding: '10vh 0', backgroundColor: 'var(--color-bone)' }}>
             <p className="font-secondary ui-label" style={{ paddingLeft: '5vw', marginBottom: '4vh' }}>
               02 / Neural Architecture
             </p>
             <WebGLCanvas />
           </div>
        </BaseSection>

        <AboutPhilosophy index={10} />
        <DesignProcess index={9} />
        <CaseStudy index={8} />
        <AlgorithmicStory index={7} />
        <Testimonials index={6} />
        <Writing index={5} />
        <Contact index={4} />
        <Footer index={3} />

      </ScrollProvider>
    </>
  );
}
