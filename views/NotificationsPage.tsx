import { notificationGroups } from "@/data/settings";
import { BellIcon } from "@/components/Icons";
import { Button } from "@/components/Button";

export function NotificationsPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[var(--heading)]">
            Notifications
          </h2>
          <p className="mt-2 text-[16px] text-[var(--text-muted)]">
            You have <span className="text-[var(--brand)]">4</span> notifications
            to go through
          </p>
        </div>
        <Button variant="secondary">Mark all as read</Button>
      </div>

      <div className="space-y-8 pt-8">
        {notificationGroups.map((group) => (
          <section key={group.title}>
            <h3 className="text-[16px] font-semibold text-[#434b58]">
              {group.title}
            </h3>
            <div className="mt-5 space-y-5">
              {group.items.map((item) => (
                <article
                  key={`${group.title}-${item.title}-${item.time}`}
                  className="flex flex-col gap-4 rounded-[14px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-card)] md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ffd7ab] text-[var(--brand)]">
                      <BellIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-[18px] font-semibold text-[var(--heading)]">
                        {item.title}
                        <span className="ml-2 text-[15px] font-normal text-[#7b8390]">
                          {item.time}
                        </span>
                      </p>
                      <p className="mt-2 text-[16px] leading-8 text-[var(--text-muted)]">
                        {item.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="shrink-0 text-[18px] font-semibold text-[var(--brand)]"
                  >
                    View more
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
