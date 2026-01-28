import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout';
import {
  Dashboard,
  Accounts,
  Transfers,
  Bills,
  Beneficiaries,
  ScheduledPayments,
  More,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="accounts/:accountNumber" element={<Accounts />} />
          <Route path="transfers" element={<Transfers />} />
          <Route path="bills" element={<Bills />} />
          <Route path="beneficiaries" element={<Beneficiaries />} />
          <Route path="scheduled" element={<ScheduledPayments />} />
          <Route path="more" element={<More />} />
          {/* Placeholder routes */}
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          <Route path="help" element={<PlaceholderPage title="Help & Support" />} />
          <Route path="scan" element={<PlaceholderPage title="Scan & Pay" />} />
          <Route path="recharge" element={<PlaceholderPage title="Mobile Recharge" />} />
          <Route path="cards" element={<PlaceholderPage title="Cards" />} />
          <Route path="loans" element={<PlaceholderPage title="Loans" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Placeholder component for routes not yet implemented
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-6">
        <span className="text-4xl">🚧</span>
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-2">{title}</h1>
      <p className="text-slate-500 max-w-sm">
        This feature is coming soon. We're working hard to bring you the best banking experience.
      </p>
    </div>
  );
}

export default App;
