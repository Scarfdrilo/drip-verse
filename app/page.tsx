'use client';

import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [businessEmail, setBusinessEmail] = useState('');
  const [businessSubmitted, setBusinessSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  const handleBusiness = (e: React.FormEvent) => {
    e.preventDefault();
    if (businessEmail) {
      setBusinessSubmitted(true);
      setBusinessEmail('');
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-pink-900/30" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30">
            <span className="text-sm font-medium text-purple-300">🚀 Web3 Fashion Metaverse</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            DRIP VERSE
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Tu estilo. Tu avatar. Tu economía.
          </p>
          
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            El primer metaverso donde tu ropa digital tiene valor real. 
            Colecciona, intercambia y vende NFTs de moda con royalties para diseñadores.
          </p>

          {/* Waitlist Form */}
          <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto mb-8">
            {!submitted ? (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 flex-1"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:from-purple-500 hover:to-pink-500 transition-all transform hover:scale-105"
                >
                  Únete al Waitlist
                </button>
              </>
            ) : (
              <div className="px-6 py-4 bg-green-500/20 border border-green-500/30 rounded-full text-green-300">
                ✓ ¡Estás en la lista! Te avisaremos pronto.
              </div>
            )}
          </form>

          <p className="text-sm text-gray-500">+2,400 early adopters ya registrados</p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-purple-950/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            El Futuro de la Moda Digital
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Más que un juego. Una economía completa donde tu estilo genera valor.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-gradient-to-br from-purple-900/20 to-transparent border border-purple-500/20 rounded-2xl hover:border-purple-500/40 transition-all">
              <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">👤</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Avatar 3D Personalizable</h3>
              <p className="text-gray-400">
                Crea tu avatar único y vístelo con ropa NFT de diseñadores reales. 
                Tu identidad digital, tu expresión.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-gradient-to-br from-pink-900/20 to-transparent border border-pink-500/20 rounded-2xl hover:border-pink-500/40 transition-all">
              <div className="w-14 h-14 bg-pink-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">NFTs con Royalties</h3>
              <p className="text-gray-400">
                Cada prenda es un NFT. Los diseñadores ganan royalties en cada reventa. 
                Moda sostenible on-chain.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-gradient-to-br from-blue-900/20 to-transparent border border-blue-500/20 rounded-2xl hover:border-blue-500/40 transition-all">
              <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Proof of Drip</h3>
              <p className="text-gray-400">
                Sistema de reputación on-chain. Tu estilo te da status. 
                Gana badges y acceso exclusivo por tu outfit game.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-gradient-to-br from-green-900/20 to-transparent border border-green-500/20 rounded-2xl hover:border-green-500/40 transition-all">
              <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🛒</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Marketplace Descentralizado</h3>
              <p className="text-gray-400">
                Compra, vende e intercambia ropa digital. 
                Sin intermediarios, fees mínimos, liquidez real.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-gradient-to-br from-yellow-900/20 to-transparent border border-yellow-500/20 rounded-2xl hover:border-yellow-500/40 transition-all">
              <div className="w-14 h-14 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🗳️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">DAOs de Moda</h3>
              <p className="text-gray-400">
                Comunidades que votan qué diseños producir. 
                Gobernanza descentralizada para la moda del futuro.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-gradient-to-br from-red-900/20 to-transparent border border-red-500/20 rounded-2xl hover:border-red-500/40 transition-all">
              <div className="w-14 h-14 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Analytics para Marcas</h3>
              <p className="text-gray-400">
                Datos en tiempo real de tendencias y comportamiento. 
                Insights para marcas que quieren entender el futuro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Mockup Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Tu Closet Digital
              </h2>
              <p className="text-gray-400 mb-6">
                Imagina tener un closet infinito de ropa digital. Piezas únicas de diseñadores 
                independientes, colaboraciones exclusivas con marcas, y drops limitados que 
                aumentan de valor.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">✓</span>
                  <span className="text-gray-300">Prendas verificadas on-chain</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">✓</span>
                  <span className="text-gray-300">Historial de propiedad transparente</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">✓</span>
                  <span className="text-gray-300">Interoperabilidad con otros metaversos</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">✓</span>
                  <span className="text-gray-300">Exporta a AR para probarte la ropa IRL</span>
                </li>
              </ul>
            </div>
            
            {/* Mockup Visual */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-3xl border border-purple-500/20 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-6xl">👔</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-white/10 rounded w-3/4 mx-auto" />
                    <div className="h-4 bg-white/10 rounded w-1/2 mx-auto" />
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="aspect-square bg-white/5 rounded-lg border border-white/10" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-medium">
                Coming Soon
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Brands Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
            <span className="text-sm font-medium text-blue-300">🏢 Para Empresas</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Eres una marca de moda?
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Drip Verse ofrece analytics B2B en tiempo real. Entiende las tendencias antes que nadie, 
            lanza colecciones digitales, y conecta con la próxima generación de consumidores.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-3xl font-bold text-blue-400 mb-2">50K+</div>
              <div className="text-gray-400">Avatares Proyectados</div>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-3xl font-bold text-purple-400 mb-2">Real-time</div>
              <div className="text-gray-400">Trend Analytics</div>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <div className="text-3xl font-bold text-pink-400 mb-2">Gen Z</div>
              <div className="text-gray-400">Target Audience</div>
            </div>
          </div>

          <form onSubmit={handleBusiness} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            {!businessSubmitted ? (
              <>
                <input
                  type="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="business@company.com"
                  className="px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 flex-1"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all transform hover:scale-105"
                >
                  Contactar
                </button>
              </>
            ) : (
              <div className="px-6 py-4 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300">
                ✓ Gracias! Nuestro equipo te contactará pronto.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Roadmap
          </h2>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black font-bold">✓</div>
                <div className="w-0.5 h-full bg-gradient-to-b from-green-500 to-purple-500" />
              </div>
              <div className="pb-8">
                <div className="text-green-400 text-sm font-medium mb-1">Q1 2024</div>
                <h3 className="text-xl font-semibold mb-2">Concepto & Landing</h3>
                <p className="text-gray-400">Definición del concepto, landing page, y construcción de comunidad inicial.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center font-bold">2</div>
                <div className="w-0.5 h-full bg-gradient-to-b from-purple-500 to-pink-500" />
              </div>
              <div className="pb-8">
                <div className="text-purple-400 text-sm font-medium mb-1">Q2 2024</div>
                <h3 className="text-xl font-semibold mb-2">MVP & Alpha</h3>
                <p className="text-gray-400">Lanzamiento del avatar editor, primeros NFTs de ropa, y marketplace básico.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-pink-500/50 rounded-full flex items-center justify-center font-bold border-2 border-pink-500">3</div>
                <div className="w-0.5 h-full bg-gradient-to-b from-pink-500 to-gray-700" />
              </div>
              <div className="pb-8">
                <div className="text-pink-400 text-sm font-medium mb-1">Q3 2024</div>
                <h3 className="text-xl font-semibold mb-2">Partnerships & Beta</h3>
                <p className="text-gray-400">Colaboraciones con diseñadores, beta pública, sistema de Proof of Drip.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center font-bold">4</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm font-medium mb-1">Q4 2024</div>
                <h3 className="text-xl font-semibold mb-2">Full Launch</h3>
                <p className="text-gray-400">Lanzamiento completo, DAOs de moda, analytics B2B, y expansión global.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DRIP VERSE
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Discord</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
            </div>
            
            <div className="text-gray-500 text-sm">
              © 2024 Drip Verse. El futuro de la moda.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
