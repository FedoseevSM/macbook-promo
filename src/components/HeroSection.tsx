import React from 'react';
import { Button } from './ui/Button';
import { CountdownTimer } from './CountdownTimer';
import { Laptop, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
export function HeroSection() {
  return <section className="relative overflow-hidden bg-gray-900 pt-24 pb-32 lg:pt-36 lg:pb-40">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px] opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold mb-8 backdrop-blur-sm animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>Челлендж: MacBook за 30 дней</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 max-w-5xl">
          Зарабатывай на перепродаже <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            Веб-Виджетов
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Присоединяйся к моему челленджу: я коплю на MacBook Pro M3 за один
          месяц, а ты получаешь 40% с каждой продажи готовых виджетов для
          сайтов.
        </p>

        <div className="mb-12">
          <CountdownTimer />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto">
          <Button size="lg" variant="primary" className="w-full group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0">
            Стать партнером
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="w-full border-gray-700 text-white hover:bg-gray-800 hover:text-white">
            <Laptop className="mr-2 w-5 h-5" />
            Следить за целью
          </Button>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <span>Уже присоединилось 14 партнеров сегодня</span>
        </div>
      </div>
    </section>;
}