import React from 'react';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'Appointment Confirmed',
      message: 'SparkleClean Pros accepted your Deep Home Cleaning for Oct 24th at 10:00 AM.',
      time: '10m ago',
      read: false,
      icon: 'check_circle',
      color: 'text-emerald-400 bg-emerald-950/60 border border-emerald-800/40'
    },
    {
      id: 2,
      title: 'Merchant Payout Processed',
      message: '$450.00 was transferred to your verified Chase Bank checking account.',
      time: '2h ago',
      read: true,
      icon: 'payments',
      color: 'text-indigo-400 bg-indigo-950/60 border border-indigo-800/40'
    },
    {
      id: 3,
      title: 'Special Autumn Offer',
      message: 'Get $15 off all HVAC & Furnace Tune-ups this weekend with code PROSERVICE10.',
      time: '1d ago',
      read: true,
      icon: 'local_offer',
      color: 'text-amber-400 bg-amber-950/60 border border-amber-800/40'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-sm bg-[#0f172a] shadow-2xl flex flex-col border-l border-slate-800">
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-indigo-400">notifications</span>
              <h2 className="text-base font-bold text-white">Notifications</h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-xl border transition-all ${
                  n.read
                    ? 'border-slate-800 bg-slate-900/40'
                    : 'border-indigo-800/60 bg-indigo-950/40'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.color}`}>
                    <span className="material-symbols-outlined text-sm">{n.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-xs text-white">{n.title}</h4>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{n.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800 text-center">
            <button
              onClick={() => alert('All notifications marked as read.')}
              className="text-xs text-indigo-400 font-semibold hover:text-indigo-300 hover:underline"
            >
              Mark all as read
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
