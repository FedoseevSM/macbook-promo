import React from 'react';
import { Card } from './ui/Card';
import { MessageSquare, CreditCard, BarChart3, Layout, Mail, Share2, Image, Shield } from 'lucide-react';
const widgets = [{
  icon: MessageSquare,
  title: 'Чат-виджет',
  description: 'Стильный чат поддержки для любого сайта. Интеграция с Telegram и WhatsApp.'
}, {
  icon: CreditCard,
  title: 'Форма оплаты',
  description: 'Принимайте платежи через Stripe/PayPal. Встраивается за 2 минуты.'
}, {
  icon: BarChart3,
  title: 'Аналитика',
  description: 'Простой дашборд посещаемости. Без cookies и нарушения GDPR.'
}, {
  icon: Layout,
  title: 'Pop-up конструктор',
  description: 'Всплывающие окна для сбора лидов. 50+ готовых шаблонов.'
}, {
  icon: Mail,
  title: 'Сбор Email',
  description: 'Красивые формы подписки на рассылку. Интеграция с Mailchimp.'
}, {
  icon: Share2,
  title: 'Соц. фид',
  description: 'Трансляция постов из Instagram/TikTok прямо на сайте клиента.'
}, {
  icon: Image,
  title: 'Галерея',
  description: 'Адаптивная галерея с лайтбоксом и ленивой загрузкой.'
}, {
  icon: Shield,
  title: 'Social Proof',
  description: 'Виджет "Сейчас на сайте 15 человек" для повышения конверсии.'
}];
export function ModulesSection() {
  return <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Виджеты и дополнения для сайтов
          </h2>
          <p className="text-xl text-gray-600">
            Готовые решения, которые легко продавать. Владельцы сайтов платят за
            них, потому что они увеличивают продажи и улучшают UX.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {widgets.map((widget, index) => <Card key={index} hover className="p-6 group bg-white">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                <widget.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {widget.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {widget.description}
              </p>
            </Card>)}
        </div>
      </div>
    </section>;
}