import React from 'react'

interface HeaderProps {
  onNewClick: () => void
}

export function Header({ onNewClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gerenciador de Tarefas</h1>
            <p className="text-gray-600">Organize suas atividades de forma eficiente</p>
          </div>
          <button
            onClick={onNewClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Nova Tarefa
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header


