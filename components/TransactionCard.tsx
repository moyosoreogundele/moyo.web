'use client'

interface TransactionCardProps {
  icon: string
  title: string
  subtitle: string
  amount: string
  timestamp: string
  type: 'sent' | 'received'
}

export default function TransactionCard({
  icon,
  title,
  subtitle,
  amount,
  timestamp,
  type,
}: TransactionCardProps) {
  const amountColor = type === 'sent' ? 'text-red-600' : 'text-green-600'

  return (
    <div className="bg-white rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <p className="font-semibold text-dark">{title}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
          <p className="text-xs text-gray-400 mt-1">{timestamp}</p>
        </div>
      </div>
      <div>
        <p className={`font-semibold ${amountColor}`}>{amount}</p>
      </div>
    </div>
  )
}
