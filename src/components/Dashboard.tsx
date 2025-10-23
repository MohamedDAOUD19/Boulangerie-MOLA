import { useAuth } from '../contexts/AuthContext';
import { LogOut, User } from 'lucide-react';

export function Dashboard() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold text-lg">Dashboard</span>
            </div>
            <button
              onClick={signOut}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/20"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <h1 className="text-3xl font-bold text-white mb-4">
            Welcome!
          </h1>
          <div className="bg-white/5 rounded-lg p-6 border border-white/10">
            <p className="text-slate-300 mb-2">You are signed in as:</p>
            <p className="text-white font-medium text-lg">{user?.email}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-600/20 to-blue-700/20 rounded-xl p-6 border border-blue-500/30">
              <div className="text-blue-300 text-sm font-medium mb-2">User ID</div>
              <div className="text-white text-xs font-mono break-all">{user?.id}</div>
            </div>

            <div className="bg-gradient-to-br from-green-600/20 to-green-700/20 rounded-xl p-6 border border-green-500/30">
              <div className="text-green-300 text-sm font-medium mb-2">Status</div>
              <div className="text-white font-semibold">Active</div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/20 to-purple-700/20 rounded-xl p-6 border border-purple-500/30">
              <div className="text-purple-300 text-sm font-medium mb-2">Last Sign In</div>
              <div className="text-white text-sm">
                {user?.last_sign_in_at
                  ? new Date(user.last_sign_in_at).toLocaleDateString()
                  : 'N/A'}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
