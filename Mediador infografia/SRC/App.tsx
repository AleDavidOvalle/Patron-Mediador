// Fix: Implement the main application component to structure the page layout.
import React from 'react';
import Header from './components/Header';
import InfoCard from './components/InfoCard';
import CommunicationDiagrams from './components/CommunicationDiagrams';
import AnalogyCard from './components/AnalogyCard';
import StructureTabs from './components/StructureTabs';
import InteractiveExample from './components/InteractiveExample';
import Conclusion from './components/Conclusion';
import Footer from './components/Footer';
import PrintButton from './components/PrintButton';
import AnimatedSection from './components/AnimatedSection';
import { objectives, problems, benefits, challenges } from './data';

function App() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Header />

        <AnimatedSection>
          <CommunicationDiagrams />
        </AnimatedSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <AnimatedSection>
                <InfoCard 
                    title="Problemas que Resuelve"
                    color="rose"
                    items={problems}
                    iconPaths={[
                        "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ]}
                />
            </AnimatedSection>
            <AnimatedSection>
                <InfoCard 
                    title="Objetivos Principales"
                    color="sky"
                    items={objectives}
                    iconPaths={[
                       "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ]}
                />
            </AnimatedSection>
        </div>

        <AnimatedSection>
          <AnalogyCard />
        </AnimatedSection>

        <AnimatedSection>
          <StructureTabs />
        </AnimatedSection>

        <AnimatedSection>
          <InteractiveExample />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
             <AnimatedSection>
                <InfoCard 
                    title="Beneficios Clave"
                    color="emerald"
                    items={benefits}
                    iconPaths={[
                        "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    ]}
                />
            </AnimatedSection>
            <AnimatedSection>
                <InfoCard 
                    title="Desafíos y Riesgos"
                    color="amber"
                    items={challenges}
                    iconPaths={[
                        "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    ]}
                />
            </AnimatedSection>
        </div>
        
        <AnimatedSection>
          <Conclusion />
        </AnimatedSection>
        
      </main>
      <Footer />
      <PrintButton />
    </div>
  );
}

export default App;