import React from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Users, DollarSign, Briefcase, Rocket, Check } from 'lucide-react';
export function PartnershipSection() {
  return <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              <span>Партнерская программа</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Зарабатывай <span className="text-blue-400">40%</span> с каждой
              продажи виджетов
            </h2>

            <p className="text-xl text-gray-400 mb-8">
              Не нужно писать код. Просто рекомендуй готовые виджеты владельцам
              сайтов и получай пассивный доход. Помоги мне купить MacBook,
              зарабатывая на этом.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Высокая комиссия</h3>
                  <p className="text-gray-400 text-sm">
                    Получай 40% от всех платежей приведенных клиентов.
                    Пожизненно.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Готовые материалы</h3>
                  <p className="text-gray-400 text-sm">
                    Баннеры, тексты рассылок и презентации для клиентов уже
                    готовы.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Быстрый старт</h3>
                  <p className="text-gray-400 text-sm">
                    Регистрация за 1 минуту. Первая выплата уже через неделю.
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" variant="primary" className="bg-blue-600 hover:bg-blue-700 border-0">
              Стать партнером сейчас
            </Button>
          </div>

          <div className="lg:w-1/2 w-full">
            <Card className="bg-white text-gray-900 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
                ХИТ СЕЗОНА
              </div>

              <h3 className="text-2xl font-bold mb-6">
                Калькулятор дохода партнера
              </h3>

              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Продаж в месяц</span>
                    <span className="font-bold">10 подписок</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[20%]"></div>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <span className="text-gray-600">Средний чек</span>
                  <span className="font-bold">$29</span>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                  <span className="text-gray-600">Ваша комиссия (40%)</span>
                  <span className="font-bold text-green-600">$11.60 / шт</span>
                </div>

                <div className="pt-4">
                  <div className="text-sm text-gray-500 mb-1">
                    Ваш ежемесячный доход
                  </div>
                  <div className="text-4xl font-bold text-gray-900">
                    $116
                    <span className="text-lg text-gray-400 font-normal">
                      /мес
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    *При продаже всего 10 подписок. А если продать 100?
                  </p>
                </div>
              </div>

              <Button className="w-full mt-6" variant="outline">
                Рассчитать свой доход
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>;
}