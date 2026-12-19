// All state and behaviour of the portfolio in one hook.
// The components read everything from the object this returns (passed to them as `v`).
import { useEffect, useRef, useState } from 'react';
import { startBoxFx } from '../lib/boxFx.js';

const COUNTERS = { years: 1.5, bugs: 450, apis: 200, products: 5 };
const COUNT_DURATION = 1800; // ms

// Colours for the selected / unselected state of tabs and sub-tabs.
function tabStyle(on, pick) {
  return {
    sel: on ? 'true' : 'false',
    pick,
    bd: on ? '#3A4A14' : 'transparent',
    bg: on ? '#161D0B' : 'transparent',
    fg: on ? '#E8EAF0' : '#9AA0B2',
    ibg: on ? '#C6F432' : '#151922',
    ic: on ? '#0B0D10' : '#9AA0B2',
  };
}

export default function usePortfolio() {
  const [tab, setTab] = useState('product'); // experience tab (desktop)
  const [sub, setSub] = useState('hr'); // product sub-tab (desktop)
  const [menu, setMenu] = useState(false); // mobile menu
  const [modal, setModal] = useState(''); // experience popup (mobile)
  const [p, setP] = useState(1); // counter progress 0..1

  const statsRef = useRef(null);
  const fxHero = useRef(null);
  const fxContact = useRef(null);

  // Counters: count up every time the row scrolls into view, reset when it leaves.
  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / COUNT_DURATION);
        setP(1 - Math.pow(1 - k, 3));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) run();
          else {
            cancelAnimationFrame(raf);
            setP(0);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Animated boxes behind the hero (starts horizontal) and contact (starts with the snake).
  useEffect(
    () =>
      startBoxFx([
        [fxHero.current, 0],
        [fxContact.current, 2],
      ]),
    [],
  );

  // Close the mobile menu / popup with the Escape key, and when the screen grows to desktop size.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenu(false);
        setModal('');
      }
    };
    const mq = window.matchMedia('(min-width: 1025px)');
    const onWide = () => {
      if (mq.matches) {
        setMenu(false);
        setModal('');
      }
    };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
    };
  }, []);

  const t = (id) => tabStyle(tab === id, () => setTab(id));
  const sb = (id) => tabStyle(sub === id, () => setSub(id));
  const openModal = (id) => () => setModal(id);

  return {
    // counters
    statsRef,
    s1: (COUNTERS.years * p).toFixed(1),
    s2: Math.round(COUNTERS.bugs * p),
    s3: Math.round(COUNTERS.apis * p),
    s4: Math.round(COUNTERS.products * p),
    // canvases
    fxHero,
    fxContact,
    // mobile menu
    menuOpen: menu,
    menuExpanded: menu ? 'true' : 'false',
    openMenu: () => setMenu(true),
    closeMenu: () => setMenu(false),
    // experience popups (mobile)
    openP: openModal('P'),
    openJ: openModal('J'),
    openF: openModal('F'),
    openE: openModal('E'),
    closeModal: () => setModal(''),
    modalP: modal === 'P',
    modalJ: modal === 'J',
    modalF: modal === 'F',
    modalE: modal === 'E',
    // experience tabs (desktop)
    tP: t('product'),
    tJ: t('project'),
    tF: t('freelance'),
    tE: t('education'),
    showProduct: tab === 'product',
    showProject: tab === 'project',
    showFreelance: tab === 'freelance',
    showEducation: tab === 'education',
    // product sub-tabs (desktop)
    subHr: sb('hr'),
    subPos: sb('pos'),
    subAi: sb('ai'),
    subErp: sb('erp'),
    subSec: sb('sec'),
    showHr: sub === 'hr',
    showPos: sub === 'pos',
    showAi: sub === 'ai',
    showErp: sub === 'erp',
    showSec: sub === 'sec',
  };
}
