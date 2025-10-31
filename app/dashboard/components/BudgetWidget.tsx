'use client';

interface ChannelData {
  id: string;
  name: string;
  type: 'social' | 'context' | 'seo' | 'email' | 'other';
  budget: number;
  spent: number;
  visits: number;
  conversions: number;
  roi: number;
  status: 'active' | 'paused' | 'completed';
}

interface BudgetWidgetProps {
  channels: ChannelData[];
}

export default function BudgetWidget({ channels }: BudgetWidgetProps) {
  const totalBudget = channels.reduce((sum, channel) => sum + channel.budget, 0);
  const totalSpent = channels.reduce((sum, channel) => sum + channel.spent, 0);
  const remainingBudget = totalBudget - totalSpent;

  const budgetByType = channels.reduce((acc, channel) => {
    acc[channel.type] = (acc[channel.type] || 0) + channel.budget;
    return acc;
  }, {} as Record<string, number>);

  const spentByType = channels.reduce((acc, channel) => {
    acc[channel.type] = (acc[channel.type] || 0) + channel.spent;
    return acc;
  }, {} as Record<string, number>);

  const typeLabels: Record<string, string> = {
    social: 'Социальные сети',
    context: 'Контекстная реклама',
    seo: 'SEO',
    email: 'Email маркетинг',
    other: 'Другое'
  };

  return (
    <div className="space-y-6">
      {/* Общий бюджет */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Общий бюджет</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Потрачено:</span>
            <span className="text-sm font-medium">{totalSpent.toLocaleString()} ₽</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Осталось:</span>
            <span className="text-sm font-medium">{remainingBudget.toLocaleString()} ₽</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${(totalSpent / totalBudget) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>0%</span>
            <span>{((totalSpent / totalBudget) * 100).toFixed(1)}%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Бюджет по типам */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Бюджет по типам</h3>
        <div className="space-y-3">
          {Object.entries(budgetByType).map(([type, budget]) => {
            const spent = spentByType[type] || 0;
            const percentage = (spent / budget) * 100;
            return (
              <div key={type}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">{typeLabels[type] || type}</span>
                  <span className="text-sm font-medium">{spent.toLocaleString()} / {budget.toLocaleString()} ₽</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
