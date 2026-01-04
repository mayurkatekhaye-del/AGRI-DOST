import React, { useEffect, useState } from 'react'
import io from 'socket.io-client'

const socket = io(import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000')

function ModuleCard({ title, children }: any) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      {children}
    </div>
  )
}

export default function App() {
  const [events, setEvents] = useState<any[]>([])

  useEffect(() => {
    socket.on('sensor', (data: any) => {
      setEvents(e => [data, ...e].slice(0, 100))
    })
    return () => { socket.off('sensor') }
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="mb-4">
        <h1 className="text-2xl font-bold">AGRI-DOST Dashboard</h1>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ModuleCard title="AI Laser Fencing">
          <p>Live status, alerts and logs.</p>
        </ModuleCard>
        <ModuleCard title="Crop Health Monitoring">
          <p>Charts and scores.</p>
        </ModuleCard>
        <ModuleCard title="Smart Irrigation Control">
          <p>Zones, schedules and overrides.</p>
        </ModuleCard>
        <ModuleCard title="Disease & Risk Alerts">
          <p>Notifications and risk predictions.</p>
        </ModuleCard>

        <div className="md:col-span-3">
          <div className="bg-white shadow rounded p-4">
            <h3 className="font-semibold mb-2">Live Events</h3>
            <ul className="text-sm max-h-60 overflow-auto">
              {events.map((e, i) => (
                <li key={i} className="border-b py-1">{JSON.stringify(e)}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
