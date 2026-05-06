import { formatDate } from '../../utils/formatters';

export const NotificationsPopover = ({
  notifications,
  unreadCount,
  isLoading,
  onMarkAllAsRead,
  onOpenNotification,
}) => (
  <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-[360px] rounded-[28px] border border-ink/10 bg-white p-4 shadow-soft">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="font-display text-lg font-semibold text-ink">Bildirimler</p>
        <p className="text-sm text-slate">{unreadCount} okunmamış bildirim</p>
      </div>
      <button
        type="button"
        onClick={onMarkAllAsRead}
        className="focus-ring rounded-xl border border-ink/10 px-3 py-2 text-xs font-semibold text-ink"
      >
        Tümünü okundu yap
      </button>
    </div>

    <div className="mt-4 space-y-3">
      {isLoading ? (
        <div className="rounded-2xl bg-mist p-4 text-sm text-slate">Bildirimler yükleniyor...</div>
      ) : notifications.length ? (
        notifications.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenNotification(item)}
            className={`w-full rounded-2xl border p-4 text-left transition ${
              item.isRead
                ? 'border-ink/8 bg-white text-slate'
                : 'border-tide/20 bg-tide/5 text-ink'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold">{item.title}</p>
              {!item.isRead ? <span className="mt-1 size-2 rounded-full bg-tide" /> : null}
            </div>
            <p className="mt-2 text-sm leading-6">{item.message}</p>
            <p className="mt-3 text-xs text-slate">{formatDate(item.createdAt)}</p>
          </button>
        ))
      ) : (
        <div className="rounded-2xl bg-mist p-4 text-sm text-slate">
          Şu anda yeni bildiriminiz bulunmuyor.
        </div>
      )}
    </div>
  </div>
);
