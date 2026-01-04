import React from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Check, Star, Zap } from 'lucide-react';
const plans = [{
  name: 'Старт',
  price: '$9',
  period: '/мес',
  description: 'Для одного сайта',
  features: ['Доступ к 3 любым виджетам', 'Установка на 1 домен', 'Базовая поддержка', 'Обновления раз в месяц'],
  cta: 'Купить для себя',
  variant: 'outline' as const
}, {
  name: 'Бизнес',
  price: '$29',
  period: '/мес',
  description: 'Для малого бизнеса',
  features: ['Все 8+ виджетов', 'Установка на 5 доменов', 'Приоритетная поддержка', 'Удаление копирайта', 'API доступ'],
  cta: 'Выбрать Бизнес',
  variant: 'primary' as const,
  popular: true
}, {
  name: 'Партнер',
  price: 'Бесплатно',
  period: '',
  description: 'Зарабатывай на перепродаже',
  features: ['40% комиссия с продаж', 'Личный кабинет партнера', 'Маркетинговые материалы', 'Выплаты каждую неделю', 'Обучение продажам'],
  cta: 'Стать партнером',
  variant: 'secondary' as const,
  highlight: true
}];
export function PricingSection() {
  return <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Тарифы для клиентов и партнеров
          </h2>
          <p className="text-xl text-gray-600">
            Прозрачные цены для клиентов и выгодные условия для партнеров.
            Помогайте мне достичь цели, зарабатывая вместе со мной.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => <Card key={index} className={`p-8 flex flex-col relative ${plan.popular ? 'ring-2 ring-blue-500 shadow-xl scale-105 z-10' : plan.highlight ? 'ring-2 ring-purple-500 shadow-xl bg-purple-50' : ''}`}>
              {plan.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                  <Star className="w-3 h-3 fill-current" />
                  Популярный выбор
                </div>}

              {plan.highlight && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                  <Zap className="w-3 h-3 fill-current" />
                  Для заработка
                </div>}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-purple-600' : 'text-green-500'}`} />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>)}
              </ul>

              <Button variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </Card>)}
        </div>
      </div>
    </section>;
}