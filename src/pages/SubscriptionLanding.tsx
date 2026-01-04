import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ProgressTracker } from '../components/ProgressTracker';
import { TimelineSection } from '../components/TimelineSection';
import { PartnershipSection } from '../components/PartnershipSection';
import { ModulesSection } from '../components/ModulesSection';
import { PricingSection } from '../components/PricingSection';
import { MotivationSection } from '../components/MotivationSection';
import { CTASection } from '../components/CTASection';
export function SubscriptionLanding() {
  return <div className="min-h-screen bg-white font-sans text-gray-900">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-white flex items-center gap-2">
            <span className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              M
            </span>
            <span>MacGoal</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors">
              План
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Партнерка
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Виджеты
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Цены
            </a>
          </nav>
          <button className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors">
            Стать партнером
          </button>
        </div>
      </header>

      <main>
        <HeroSection />
        <ProgressTracker />
        <TimelineSection />
        <PartnershipSection />
        <ModulesSection />
        <MotivationSection />
        <PricingSection />
        <CTASection />
      </main>

      <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm">
              © 2024 MacGoal Challenge. Все права защищены.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Партнерское соглашение
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Условия использования
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Контакты
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>;
}