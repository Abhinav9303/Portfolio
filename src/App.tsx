import { useCallback, useEffect, useRef, useState } from 'react';
import { FallingLeaves } from 'falling-leaves/react';
import Navigation, { LeafMode } from './components/Navigation';
import Hero from './components/Hero';
import AboutExperience from './components/AboutExperience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import PromenadeStage from './components/PromenadeStage';
import Contact, { ContactWalkState } from './components/Contact';
import AnimatedFooter from './components/AnimatedFooter';

const AUTUMN_COLORS = ['#d95d39', '#e88b47', '#c84b31', '#f5b971', '#b83b2b'];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [leafMode, setLeafMode] = useState<LeafMode>('gentle');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [walkState, setWalkState] = useState<ContactWalkState>('idle');
  const [senderName, setSenderName] = useState('');
  const arrivalTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const ids = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (arrivalTimerRef.current) window.clearTimeout(arrivalTimerRef.current);
    };
  }, []);

  const cycleLeafMode = () => {
    setLeafMode((prev) => (prev === 'gentle' ? 'breeze' : prev === 'breeze' ? 'off' : 'gentle'));
  };

  const startContactWalk = useCallback(() => {
    setWalkState((prev) => {
      if (prev === 'arrived' || prev === 'sent') return prev;
      return 'approaching';
    });

    if (arrivalTimerRef.current) window.clearTimeout(arrivalTimerRef.current);
    arrivalTimerRef.current = window.setTimeout(() => {
      setWalkState((prev) => (prev === 'sent' ? 'sent' : 'arrived'));
    }, 2250);
  }, []);

  const triggerContactAndScroll = useCallback(() => {
    startContactWalk();
    const target = document.getElementById('promenade') ?? document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth' });
  }, [startContactWalk]);

  const handleMessageSent = useCallback((name: string) => {
    setSenderName(name);
    if (arrivalTimerRef.current) window.clearTimeout(arrivalTimerRef.current);
    setWalkState('approaching');
    arrivalTimerRef.current = window.setTimeout(() => {
      setWalkState('sent');
    }, 1500);
  }, []);

  const resetWalk = useCallback(() => {
    if (arrivalTimerRef.current) window.clearTimeout(arrivalTimerRef.current);
    setSenderName('');
    setWalkState('idle');
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0b0d] text-[#ececec]">
      {leafMode !== 'off' && (
        <FallingLeaves
          fullScreen
          count={leafMode === 'breeze' ? 42 : 22}
          shapes={['maple', 'oak', 'ginkgo', 'birch']}
          colors={AUTUMN_COLORS}
          size={[12, 24]}
          speed={leafMode === 'breeze' ? [1.2, 2.5] : [0.6, 1.4]}
          wind={leafMode === 'breeze' ? [0.6, 1.8] : [-0.2, 0.5]}
          sway={[0.4, 1.2]}
          opacity={0.68}
          zIndex={25}
        />
      )}

      <Navigation
        activeSection={activeSection}
        leafMode={leafMode}
        onCycleLeafMode={cycleLeafMode}
        onTriggerContact={triggerContactAndScroll}
      />

      <main>
        <Hero onTriggerContact={triggerContactAndScroll} />
        <AboutExperience />
        <Projects selectedTech={selectedTech} onClearTech={() => setSelectedTech(null)} />
        <Skills selectedTech={selectedTech} onSelectTech={setSelectedTech} />

        {/* Live Animated Promenade directly above Let's Connect so typing keeps it visible */}
        <PromenadeStage
          walkState={walkState}
          senderName={senderName}
          onTriggerWalk={startContactWalk}
          onResetWalk={resetWalk}
        />

        <Contact
          walkState={walkState}
          onStartWalk={startContactWalk}
          onMessageSent={handleMessageSent}
        />
      </main>

      <AnimatedFooter />
    </div>
  );
}

export default App;
