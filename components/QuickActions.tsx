'use client'

import { Send, Plus, Eye, Zap } from 'lucide-react'

interface ActionButtonProps {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}

function ActionButton({ icon, label, onClick }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white hover:bg-secondary transition-colors"
    >
      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center text-primary">
        {icon}
      </div>
      <span className="text-xs font-medium text-dark text-center">{label}</span>
    </button>
  )
}

export default function QuickActions() {
  return (
    <div className="grid grid-cols-4 gap-3 mb-8">
      <ActionButton icon={<Send className="w-6 h-6" />} label="Send" />
      <ActionButton icon={<Plus className="w-6 h-6" />} label="Request" />
      <ActionButton icon={<Eye className="w-6 h-6" />} label="Invest" />
      <ActionButton icon={<Zap className="w-6 h-6" />} label="Bills" />
    </div>
  )
}
