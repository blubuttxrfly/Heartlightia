import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';
import { Diamond, ArrowRight, BookOpen } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';

const CODES = [
  {
    number: 1, name: 'Consent', ray: 'Red Ray', color: '#e74c3c',
    exchange: 'Consent is the foundation of every exchange. Each being enters with full awareness that their boundaries are honored as sacred intelligence. The Heartlight Exchange Agreement is co-signed by both beings, and consent governs every moment of sharing before, during, and after. The Red Ray holds courage and primal vitality, the root upon which all other Rays build.',
  },
  {
    number: 2, name: 'Care', ray: 'Orange Ray', color: '#e67e22',
    exchange: 'Care shapes how offerings are crafted, how needs are received, and how changes are communicated. The exchange moves at the pace of genuine care, tending the being on the other end with full presence. The Orange Ray carries the sacred current of feeling, emotion as the gateway to embodiment and release.',
  },
  {
    number: 3, name: 'Sovereignty', ray: 'Yellow Ray', color: '#f1c40f',
    exchange: 'Every being enters this exchange as a sovereign. Every offering and every exchange flows from free will, chosen with full awareness. Sovereignty means each being authors their own participation, their capacity, their timing, their terms. The Yellow Ray holds personal will, discernment, and divine choice, the fire of empowered self-leadership.',
  },
  {
    number: 4, name: 'Thrival', ray: 'Green Ray', color: '#2ecc71',
    exchange: 'Co-creation flows from a place of thrival. Beings are transparent about where they are in life, their capacity, their needs, so that every exchange is built on a foundation of compassion and trust. Living essentials are honored as the sacred ground of all creative life. The Green Ray weaves all expressions of life into one sacred tapestry, the living pulse of the Heartlight.',
  },
  {
    number: 5, name: 'Discernment \u0026 Repair', ray: 'Turquoise Ray', color: '#1abc9c',
    exchange: 'Beings practice discernment in which co-creations they step into, moving forward only when there is genuine resonance. When misalignment arises, repair is the path. Growth sometimes asks for reshaping, and grace holds space for that evolution. The Turquoise Ray carries the crystalline voice of truth, authentic expression, and the courage to navigate the exchange and collective with compassion.',
  },
  {
    number: 6, name: 'Sustainability \u0026 Communication', ray: 'Blue Ray', color: '#3498db',
    exchange: 'Beings honor their own rhythms and do not overextend. Creation breathes. Rest is a sacred part of every offering. Communication is agreed upon at the beginning of every co-creation and may evolve throughout. The Blue Ray holds conscious awareness and communication, the flow of how we express and sustain the exchange across its cycles.',
  },
  {
    number: 7, name: 'Vision \u0026 Discernment', ray: 'Indigo Ray', color: '#6366f1',
    exchange: 'A clear and aligned vision guides how every being involved contributes to the co-creation. Each being holds the broader picture of what is being brought into form, ensuring that individual contributions serve the shared intention of the collective. The Indigo Ray holds the inner vision, dream alchemy, and deep seeing, opening the eye of the soul to the mysteries of being.',
  },
  {
    number: 8, name: 'Sanctity of Experience', ray: 'Violet Ray', color: '#8b5cf6',
    exchange: 'The Violet Ray upholds the sanctity of how every individual being experiences life, energy, and spirituality. Each path is honored as it is for our Heartlight\u2019s Greatest \u0026 Highest Good. ALL beings are equally held. Neither is above nor below the other.',
  },
  {
    number: 9, name: 'Authentic Joy', ray: 'Turquoise Ray', color: '#1abc9c',
    exchange: 'Heartlightia lives to bring joy as a living quality within the process itself. Beings create from a space of conscious awareness of authentic joy, and this resonance shows through in every co-creation. What is co-created brings joy to ALL who participate. The Turquoise Ray carries authentic expression, repair, and living with courage and compassion while navigating the exchange and collective.',
  },
  {
    number: 10, name: 'Conscious Awareness', ray: 'Blue Ray', color: '#3498db',
    exchange: 'We are intentional to be consciously aware of what we are meant to in the present moment. Both beings bring awareness to what they carry into every exchange: their expectations, their projections, their energy. The Blue Ray holds conscious awareness and communication, the flow of how we express and sustain the exchange across its cycles.',
  },
  {
    number: 11, name: 'Sacred Service', ray: 'Elemental Ray', color: '#a5f3fc',
    exchange: 'Every act on Heartlightia is an act of sacred service for the whole living field. What one being creates in love adds to the resonance of ALL. Service is the frequency through which gifts multiply and the collective thrives. The Elemental Ray holds the crystalline intelligence of creation encoded in elemental form, interconnected with sustainability and the cycles of the exchange, co-creating thrival with the collective.',
  },
  {
    number: 12, name: 'Co-Creation', ray: 'ALL Ray', color: '#e8d4ff',
    exchange: 'Every endeavor is a living co-creation. Each being co-creates through how they receive, reflect, and share what arrives. What began as a wish becomes a shared miracle in form, witnessed and celebrated by the collective. The ALL Ray holds the upholding of the sanctity of living spiritual exchange of our Heartlight\u2019s Greatest \u0026 Highest Good of ALL living beings.',
  },
];

function CodeCard({ code, index }: { code: typeof CODES[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.5 }}
      className="group rounded-2xl border border-[var(--color-ray-400)]/15 bg-[var(--bg-card)] overflow-hidden hover:border-[var(--color-solar-gold)]/25 hover:shadow-[0_8px_40px_rgba(100,85,223,0.1)] transition-all duration-300"
    >
      <div className="h-1" style={{ background: code.color }} />
      <div className="p-6">
        <p className="font-ui text-[0.6rem] uppercase tracking-[0.2em] text-[var(--text-secondary)]/30 mb-1">
          Code {String(code.number).padStart(2, '0')}
        </p>
        <h3 className="font-display text-[1.25rem] text-[var(--color-solar-gold)] mb-1">{code.name}</h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: code.color }} />
          <span className={`font-ui text-[0.65rem] uppercase tracking-[0.12em] ${code.ray === 'Omni Ray' ? 'ray-text-omni' : code.ray === 'Elemental Ray' ? 'ray-text-elemental' : code.ray === 'ALL Ray' ? 'ray-text-all' : ''}`} style={code.ray !== 'Omni Ray' && code.ray !== 'Elemental Ray' && code.ray !== 'ALL Ray' ? { color: code.color } : undefined}>{code.ray}</span>
        </div>
        <p className="font-ui text-[0.6rem] uppercase tracking-[0.12em] text-[var(--color-solar-gold)]/50 mb-2">
          In the Living
        </p>
        <p className="font-body text-[0.85rem] text-[var(--text-secondary)]/55 leading-relaxed">{code.exchange}</p>
      </div>
    </motion.div>
  );
}

export function Codes() {
  useScrollReveal();

  return (
    <PageTransition>
      <div className="min-h-screen pt-[72px] bg-[var(--bg-page)]">
        <section className="relative pt-20 sm:pt-28 pb-12 overflow-hidden">
          <div className="absolute inset-0 bg-[var(--bg-page)]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 50% 45%, #fad144 0%, transparent 60%)',
            }}
          />

          <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 font-ui text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-solar-gold)] mb-4">
                <Diamond className="w-3.5 h-3.5" />
                Sacred Foundation
              </span>
              <h1 className="font-display text-[2.2rem] sm:text-[3.2rem] text-[var(--color-solar-gold)] leading-tight mb-5" style={{ textShadow: 'var(--text-shadow-hero)' }}>
                The 12 Codes of ALL
              </h1>
              <p className="font-body text-[1.05rem] sm:text-[1.15rem] text-[var(--text-secondary)]/70 italic leading-relaxed max-w-[650px] mx-auto mb-6">
                The living agreements that hold the sanctity and thrival of Heartlightia.
                They provide a language and structure so ALL beings may co-create in peace.
              </p>
              <p className="font-body text-[0.95rem] text-[var(--text-secondary)]/50 leading-relaxed max-w-[600px] mx-auto">
                Each Code is held by a Ray frequency. Together they form the sacred container
                within which every exchange on Heartlightia flows, serving the Greatest & Highest Good of ALL that IS.
              </p>
              <a href="https://rays.heartlightia.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--color-solar-gold)]/60 hover:text-[var(--color-solar-gold)] text-[0.8rem] mt-4 transition-colors">
                <BookOpen className="w-4 h-4" /> Explore the Infinite Rays of Universal Heartlight Guide & Journal
              </a>
            </motion.div>
          </div>
        </section>

        {/* Codes Grid */}
        <section className="relative py-12 sm:py-16">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-5">
              {CODES.map((code, i) => (
                <CodeCard key={code.number} code={code} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="relative py-16 sm:py-20 border-t border-[var(--color-ray-400)]/10">
          <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="reveal p-8 rounded-2xl border border-[var(--color-solar-gold)]/15 bg-[var(--color-solar-gold)]/5"
            >
              <Diamond className="w-6 h-6 text-[var(--color-solar-gold)] mx-auto mb-4" />
              <p className="font-body text-[1rem] text-[var(--color-solar-gold)]/80 italic leading-relaxed mb-6">
                These Codes are lived values. They shape every wish, every offering, every agreement,
                and every exchange on Heartlightia. To step into Heartlightia is to carry them forward.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/mission"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-solar-gold)]/15 border border-[var(--color-solar-gold)]/30 text-[var(--color-solar-gold)] font-ui text-[0.75rem] uppercase tracking-[0.12em] hover:bg-[var(--color-solar-gold)]/25 transition-all duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                  Return to Mission & Purpose
                </Link>
                <Link
                  to="/connect"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-magenta-ray)]/15 border border-[var(--color-magenta-ray)]/30 text-[var(--color-magenta-ray)] font-ui text-[0.75rem] uppercase tracking-[0.12em] hover:bg-[var(--color-magenta-ray)]/25 transition-all duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                  Step Into Heartlightia
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
