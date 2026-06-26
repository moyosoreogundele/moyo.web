'use client'

import { Send, CreditCard, Eye, EyeOff, LogOut } from 'lucide-react'
import { useState } from 'react'
import TransactionCard from './TransactionCard'
import QuickActions from './QuickActions'

interface DashboardProps {
  onLogout: () => void
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [showBalance, setShowBalance] = useState(true)

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Moyo</h1>
          <button
            onClick={onLogout}
            className="p-2 hover:bg-secondary rounded-full transition-colors"
            title="Logout"
          >
            <LogOut className="w-6 h-6 text-dark" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-8 mb-8 shadow-lg">
          <div className="flex justify-between items-start mb-12">
            <div>
              <p className="text-primary-light text-sm opacity-80 mb-2">Total Balance</p>
              <div className="flex items-center gap-3">
                <h2 className="text-4xl font-bold">
                  {showBalance ? '$12,450.50' : '••••'}
                </h2>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-2 hover:bg-primary-dark hover:bg-opacity-50 rounded-full transition-colors"
                >
                  {showBalance ? (
                    <Eye className="w-5 h-5" />
                  ) : (
                    <EyeOff className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <CreditCard className="w-8 h-8" />
          </div>

          <div className="flex justify-between text-sm">
            <div>
              <p className="opacity-75 mb-1">Card Number</p>
              <p className="font-mono">•••• •••• •••• 4829</p>
            </div>
            <div className="text-right">
              <p className="opacity-75 mb-1">Expiry</p>
              <p className="font-mono">12/25</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Recent Transactions */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-dark">Recent Transactions</h3>
            <button className="text-primary text-sm font-semibold hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-3">
            <TransactionCard
              icon="💸"
              title="Money Transfer"
              subtitle="To John Doe"
              amount="-$500.00"
              timestamp="Today at 2:30 PM"
              type="sent"
            />
            <TransactionCard
              icon="💰"
              title="Salary Credit"
              subtitle="From Company Inc"
              amount="+$3,500.00"
              timestamp="Yesterday"
              type="received"
            />
            <TransactionCard
              icon="🛒"
              title="Online Purchase"
              subtitle="Amazon"
              amount="-$89.99"
              timestamp="2 days ago"
              type="sent"
            />
          </div>
        </div>
      </main>
    </div>
  )
}
