import React from 'react';
import { Card } from './ui/Card';
import { Quote, Target, Clock, Rocket } from 'lucide-react';
export function MotivationSection() {
  return <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content */}
          <div className="lg:w-1/2">
            <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-bold mb-4">
              ЧЕЛЛЕНДЖ: 30 ДНЕЙ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Почему именно сейчас?
            </h2>
            <div className="space-y-6 text-lg text-gray-600">
              <p>
                Я поставил себе жесткий дедлайн: накопить на{' '}
                <strong className="text-gray-900">MacBook Pro M3</strong> ровно
                за один месяц. Это не просто покупка техники, это вызов самому
                себе и проверка моих навыков предпринимателя.
              </p>
              <p>
                Мой старый ноутбук тормозит работу, а новые идеи требуют мощного
                железа. Вместо того чтобы брать кредит, я решил создать ценность
                для других и заработать честным трудом.
              </p>
              <p>
                Присоединяясь к партнерской программе, вы не просто помогаете
                мне — вы участвуете в марафоне заработка. Давайте посмотрим,
                сколько мы сможем сделать вместе за 30 дней!
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-xl border border-gray-100">
                <Clock className="w-8 h-8 text-red-500 mb-3" />
                <span className="font-bold text-gray-900">Срочность</span>
                <span className="text-sm text-gray-600">Всего 30 дней</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-xl border border-gray-100">
                <Target className="w-8 h-8 text-blue-600 mb-3" />
                <span className="font-bold text-gray-900">Цель</span>
                <span className="text-sm text-gray-600">$2,500</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-xl border border-gray-100">
                <Rocket className="w-8 h-8 text-purple-600 mb-3" />
                <span className="font-bold text-gray-900">Драйв</span>
                <span className="text-sm text-gray-600">Общий успех</span>
              </div>
            </div>
          </div>

          {/* Testimonial / Visual */}
          <div className="lg:w-1/2 w-full">
            <Card className="p-8 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <Quote className="absolute top-6 left-6 w-12 h-12 text-white/10" />
              <div className="relative z-10">
                <p className="text-xl italic mb-6 text-gray-300 leading-relaxed">
                  "Вписался в партнерку ради интереса, чтобы помочь автору с
                  челленджем. За неделю продал 5 виджетов своим клиентам и
                  заработал $58. Мелочь, а приятно! Плюс клиенты довольны
                  красивыми формами на сайте."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center font-bold text-lg border-2 border-white">
                    Д
                  </div>
                  <div>
                    <div className="font-bold">Дмитрий К.</div>
                    <div className="text-sm text-gray-400">
                      Фрилансер, веб-дизайнер
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>;
}