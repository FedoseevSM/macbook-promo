import React from 'react';
import { Card } from './ui/Card';
import { Laptop, TrendingUp, Calendar, DollarSign, Target } from 'lucide-react';
export function ProgressTracker() {
  // Data
  const targetAmount = 2500; // $2500 for MacBook
  const currentAmount = 850; // Current savings
  const percentage = Math.min(currentAmount / targetAmount * 100, 100);
  // Daily calculations
  const now = new Date();
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const daysLeft = Math.max(1, Math.ceil((endOfMonth.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  const remainingAmount = targetAmount - currentAmount;
  const dailyTarget = Math.ceil(remainingAmount / daysLeft);
  const todaySales = 120; // Example value
  return <section className="py-12 bg-gray-50 -mt-20 relative z-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Progress Card */}
          <Card className="lg:col-span-2 p-6 md:p-8 shadow-xl border-t-4 border-t-blue-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Laptop className="w-6 h-6 text-blue-600" />
                  Прогресс к MacBook Pro M3
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Цель: собрать $2,500 за 30 дней
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">
                  ${currentAmount}
                </div>
                <div className="text-sm text-gray-500">
                  из ${targetAmount} собрано
                </div>
              </div>
            </div>

            <div className="relative h-6 bg-gray-100 rounded-full overflow-hidden mb-4">
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out rounded-full" style={{
              width: `${percentage}%`
            }}>
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>

            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>Старт: $0</span>
              <span className="flex items-center gap-1 text-blue-600 font-bold">
                <TrendingUp className="w-4 h-4" />
                {percentage.toFixed(1)}% выполнено
              </span>
              <span>Финиш: ${targetAmount}</span>
            </div>
          </Card>

          {/* Daily Stats Card */}
          <Card className="p-6 shadow-xl border-t-4 border-t-purple-500 bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              Статистика дня
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-semibold">
                      План на день
                    </div>
                    <div className="font-bold text-gray-900">
                      ${dailyTarget}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-semibold">
                      Продано сегодня
                    </div>
                    <div className="font-bold text-gray-900">${todaySales}</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">
                  {Math.round(todaySales / dailyTarget * 100)}%
                </div>
              </div>

              <div className="text-xs text-center text-gray-400 mt-2">
                Осталось {daysLeft} дней до конца месяца
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>;
}