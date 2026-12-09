import { useEffect, useState } from 'react';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function useEasterEgg() {
  const [triggered, setTriggered] = useState(false);
  const [triggerSource, setTriggerSource] = useState('');

  useEffect(() => {
    let konamiIdx = 0;
    let typedBuffer = '';

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || event.target?.isContentEditable) {
        return;
      }

      if (event.key === 'Escape' && triggered) {
        setTriggered(false);
        return;
      }

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

      // Check Konami code
      if (key === KONAMI_SEQUENCE[konamiIdx].toLowerCase()) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI_SEQUENCE.length) {
          konamiIdx = 0;
          setTriggerSource('KONAMI_OVERRIDE');
          setTriggered(true);
          return;
        }
      } else {
        konamiIdx = key === KONAMI_SEQUENCE[0].toLowerCase() ? 1 : 0;
      }

      // Check typing "sudo"
      if (event.key.length === 1 && /[a-z]/i.test(event.key)) {
        typedBuffer = (typedBuffer + key).slice(-4);
        if (typedBuffer === 'sudo') {
          typedBuffer = '';
          setTriggerSource('SUDO_ELEVATION');
          setTriggered(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggered]);

  return {
    triggered,
    triggerSource,
    closeEasterEgg: () => setTriggered(false),
    openEasterEgg: () => {
      setTriggerSource('MANUAL_SHELL');
      setTriggered(true);
    },
  };
}
