import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Users, Brain, Menu, X, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import ErrorBoundary from './components/common/ErrorBoundary'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import StudentDetail from './pages/StudentDetail'
import AIContext from './pages/AIContext'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Students', href: '/students', icon: Users },
  { name: 'AI Context', href: '/ai-context', icon: Brain },
]

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        {/* Mobile sidebar */}
        <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? '' : 'hidden'}`}>
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex w-full max-w-xs flex-1 flex-col bg-white">
            <div className="absolute top-0 right-0 pt-2 pr-2">
              <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-gray-500">
                <X className="h-6 w-6" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
          <SidebarContent />
        </div>

        {/* Main content */}
        <div className="lg:pl-64">
          {/* Mobile top bar */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 lg:hidden">
            <div className="flex h-16 items-center px-4">
              <button onClick={() => setSidebarOpen(true)} className="text-gray-400 hover:text-gray-500">
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="ml-3 text-lg font-semibold text-gray-900">Student Digital Card</h1>
            </div>
          </div>

          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/students/:id" element={<StudentDetail />} />
              <Route path="/students/:id/card" element={<StudentDetail />} />
              <Route path="/ai-context" element={<AIContext />} />
            </Routes>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}

function SidebarContent() {
  const location = useLocation()

  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
      <div className="flex h-16 shrink-0 items-center">
        <GraduationCap className="h-8 w-8 text-blue-600" />
        <span className="ml-2 text-xl font-bold text-gray-900">Student Card</span>
      </div>
      <nav className="flex flex-1 flex-col">
        <ul className="-mx-2 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`flex gap-x-3 rounded-md p-2 text-sm font-semibold ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                    }`}
                >
                  <item.icon className="h-6 w-6 shrink-0" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default App