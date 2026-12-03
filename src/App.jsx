import { useState } from 'react'
import { ClickSparkles } from './components/ClickSparkles'
import { ContactReportSection } from './components/ContactReportSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { JoinSection } from './components/JoinSection'
import { Navbar } from './components/Navbar'
import { ProblemSection } from './components/ProblemSection'
import { RecyclePointsSection } from './components/RecyclePointsSection'
import { StrategiesSection } from './components/StrategiesSection'

export function App() {
  const [reportType, setReportType] = useState('Acumulación de residuos en vía pública')
  const [sparklesEnabled, setSparklesEnabled] = useState(true)

  return (
    <div className="min-h-screen bg-[#FAFDF9] text-[#143326]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#143326] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <ClickSparkles enabled={sparklesEnabled} />
      <Navbar />

      <main id="contenido-principal">
        <HeroSection />
        <ProblemSection />
        <StrategiesSection />
        <RecyclePointsSection />
        <JoinSection onSelectInitiative={setReportType} />
        <ContactReportSection
          reportType={reportType}
          onReportTypeChange={setReportType}
        />
      </main>

      <Footer
        sparklesEnabled={sparklesEnabled}
        onToggleSparkles={() => setSparklesEnabled((prev) => !prev)}
      />
    </div>
  )
}

export default App
