import React from 'react';
import { Card } from './ui/Card';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
const weeks = [{
  week: 'Неделя 1',
  title: 'Старт и настройка',
  target: '$625',
  status: 'completed',
  tasks: ['Запуск лендинга', 'Настройка партнерки', 'Первые 10 клиентов', 'Тест гипотез']
}, {
  week: 'Неделя 2',
  title: 'Масштабирование',
  target: '$1,250',
  status: 'current',
  tasks: ['Подключение 5 партнеров', 'Запуск рекламы', 'Холодные рассылки', 'Оптимизация воронки']
}, {
  week: 'Неделя 3',
  title: 'Партнерская сеть',
  target: '$1,875',
  status: 'upcoming',
  tasks: ['Вебинар для партнеров', 'Новые виджеты', 'Кейсы клиентов', 'Увеличение чека']
}, {
  week: 'Неделя 4',
  title: 'Финальный рывок',
  target: '$2,500',
  status: 'upcoming',
  tasks: ['Акции и скидки', 'Дожим базы', 'Финальный отчет', 'Покупка MacBook!']
}];
export function TimelineSection() {
  return <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            План достижения цели
          </h2>
          <p className="text-xl text-gray-600">
            Четкая дорожная карта на 4 недели. Двигаемся спринтами, чтобы успеть
            собрать нужную сумму.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {weeks.map((week, index) => <Card key={index} className={`p-6 border-t-4 ${week.status === 'completed' ? 'border-t-green-500 bg-green-50/30' : week.status === 'current' ? 'border-t-blue-500 ring-2 ring-blue-500 shadow-xl' : 'border-t-gray-200'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-sm font-bold uppercase tracking-wider ${week.status === 'completed' ? 'text-green-600' : week.status === 'current' ? 'text-blue-600' : 'text-gray-400'}`}>
                    {week.week}
                  </span>
                  {week.status === 'completed' ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : week.status === 'current' ? <div className="w-6 h-6 rounded-full border-4 border-blue-500 animate-pulse" /> : <Circle className="w-6 h-6 text-gray-300" />}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {week.title}
                </h3>
                <div className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-sm text-gray-500 font-normal">
                    Цель:
                  </span>
                  {week.target}
                </div>

                <ul className="space-y-2">
                  {week.tasks.map((task, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <ArrowRight className="w-4 h-4 mt-0.5 text-gray-400 flex-shrink-0" />
                      {task}
                    </li>)}
                </ul>
              </Card>)}
          </div>
        </div>
      </div>
    </section>;
}