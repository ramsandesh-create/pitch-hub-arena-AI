import { useState } from 'react';
import { Page } from '../App';
import { mockNotifications } from '../data/mockData';

interface NotificationsPageProps {
  onNavigate: (page: Page) => void;
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter((n) =>
    filter === 'all' ? true : !n.read
  );

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    const icons: Record<string, string> = {
      message: '💌',
      match: '🤝',
      feedback: '💬',
      nda: '📋',
      investment: '💰',
    };
    return icons[type] || '📬';
  };

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Notifications</h1>
          <p className="text-gray-400">Stay updated with all your activities and connections</p>
        </div>

        {/* Filter and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800/50 text-gray-300 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800/50 text-gray-300 hover:text-white'
              }`}
            >
              Unread ({notifications.filter((n) => !n.read).length})
            </button>
          </div>

          {notifications.some((n) => !n.read) && (
            <button
              onClick={handleMarkAllAsRead}
              className="text-purple-400 hover:text-purple-300 transition-colors text-sm font-medium"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 rounded-xl border transition-all ${
                  notification.read
                    ? 'bg-slate-800/50 border-purple-500/20'
                    : 'bg-slate-800/70 border-purple-500/40 shadow-lg shadow-purple-500/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xl ${
                      notification.read
                        ? 'bg-slate-700/50'
                        : 'bg-purple-500/20'
                    }`}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className={`font-semibold ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                          {notification.title}
                        </h3>
                        <p className="text-gray-400 text-sm mt-1">
                          {notification.description}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-3 h-3 rounded-full bg-purple-500 flex-shrink-0 mt-2" />
                      )}
                    </div>

                    {/* Timestamp */}
                    <p className="text-gray-500 text-xs mb-3">
                      {getTimestamp(notification.createdAt)}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      {!notification.read && (
                        <button
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                        >
                          Mark as read
                        </button>
                      )}
                      {notification.actionUrl && (
                        <button
                          onClick={() => onNavigate('dashboard')}
                          className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                        >
                          View →
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(notification.id)}
                        className="text-gray-500 hover:text-red-400 text-sm font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📬</div>
            <h2 className="text-2xl font-bold text-white mb-2">No notifications</h2>
            <p className="text-gray-400">
              {filter === 'unread'
                ? "You're all caught up! No unread notifications."
                : "When something happens, you'll see it here"}
            </p>
          </div>
        )}

        {/* Notification Preferences */}
        <div className="mt-12 p-8 bg-slate-800/50 border border-purple-500/20 rounded-xl backdrop-blur">
          <h2 className="text-xl font-bold text-white mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { label: 'Match notifications', enabled: true },
              { label: 'Message alerts', enabled: true },
              { label: 'Feedback updates', enabled: true },
              { label: 'NDA reminders', enabled: false },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <span className="text-gray-300">{pref.label}</span>
                <button
                  className={`w-12 h-6 rounded-full transition-colors ${
                    pref.enabled ? 'bg-purple-600' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      pref.enabled ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
}

function getTimestamp(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString();
}
