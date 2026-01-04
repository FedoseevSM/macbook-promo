import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Users } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
export function CTASection() {
  return <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Время не ждет!
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          До конца челленджа осталось совсем немного. Стань частью истории
          успеха и заработай на этом вместе со мной.
        </p>

        <div className="mb-10 flex justify-center">
          <CountdownTimer />
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" variant="primary" className="text-lg px-10 py-6 h-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0">
            Стать партнером
            <Users className="ml-2 w-6 h-6" />
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-10 py-6 h-auto border-gray-600 text-white hover:bg-gray-800 hover:text-white">
            Купить виджеты
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Присоединяйся к 150+ участникам челленджа сегодня
        </p>
      </div>
    </section>;
}