import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatsStrip } from './components/StatsStrip';
import { ProgramsSection } from './components/ProgramsSection';
import { MembershipPlans } from './components/MembershipPlans';
import { TrainersSection } from './components/TrainersSection';
import { TimetableSection } from './components/TimetableSection';
import { TransformationsSection } from './components/TransformationsSection';
import { BmiCalculator } from './components/BmiCalculator';
import { FreeTrialForm } from './components/FreeTrialForm';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [trialGoal, setTrialGoal] = useState<string | undefined>(undefined);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectGoalForTrial = (goal: string) => {
    setTrialGoal(goal);
    scrollToSection('free-trial');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Header onBookTrialClick={() => scrollToSection('free-trial')} />

      <main>
        <HeroSection
          onJoinNowClick={() => scrollToSection('plans')}
          onBookTrialClick={() => scrollToSection('free-trial')}
        />
        <StatsStrip />
        <ProgramsSection onSelectGoalForTrial={handleSelectGoalForTrial} />
        <MembershipPlans />
        <TrainersSection />
        <TimetableSection />
        <TransformationsSection />
        <BmiCalculator onBookWithGoal={handleSelectGoalForTrial} />
        <FreeTrialForm preselectedGoal={trialGoal} />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
