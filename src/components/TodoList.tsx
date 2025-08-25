import React from 'react'
import type { Todo } from '@/types/todo'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string, completed: boolean) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
  getPriorityColor: (p: string) => string
  getPriorityText: (p: string) => string
  formatDate: (d: string) => string
}

export function TodoList({ todos, onToggle, onEdit, onDelete, getPriorityColor, getPriorityText, formatDate }: TodoListProps) {
  if (todos.length === 0) return null
  return (
    <div className="grid gap-4">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className={`bg-white rounded-lg shadow-sm border p-6 transition-all hover:shadow-md ${
            todo.completed ? 'opacity-75' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={() => onToggle(todo.id, !todo.completed)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    todo.completed
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-green-500'
                  }`}
                >
                  {todo.completed && (
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
                <h3 className={`text-lg font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                  {todo.title}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(todo.priority)}`}>
                  {getPriorityText(todo.priority)}
                </span>
              </div>

              {todo.description && (
                <p className={`text-gray-600 mb-3 ${todo.completed ? 'line-through' : ''}`}>
                  {todo.description}
                </p>
              )}

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Criado em: {formatDate(todo.created_at)}</span>
                {todo.due_date && (
                  <span className={`${new Date(todo.due_date) < new Date() && !todo.completed ? 'text-red-600 font-medium' : ''}`}>
                    Vence em: {formatDate(todo.due_date)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => onEdit(todo)}
                className="text-blue-600 hover:text-blue-800 p-2 rounded-md hover:bg-blue-50 transition-colors"
                title="Editar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="text-red-600 hover:text-red-800 p-2 rounded-md hover:bg-red-50 transition-colors"
                title="Excluir"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TodoList


