"use client";

import { useState, useSyncExternalStore } from "react";

import { cn } from "~/lib/utils";

type Tab = {
  id: string;
  label: string;
  content: React.ReactNode;
};

// The URL only changes through selectTab (replaceState) or a navigation that
// remounts the page, so there is nothing to subscribe to.
const noSubscription = () => () => undefined;

function readTabParam() {
  return new URLSearchParams(window.location.search).get("tab");
}

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  // ?tab= is read during render, so Back from a case study (a client-side
  // navigation) shows the right tab on the first frame. The server snapshot
  // is null because a static page has no query string.
  const tabParam = useSyncExternalStore(
    noSubscription,
    readTabParam,
    () => null,
  );
  const [clickedTab, setClickedTab] = useState<string | null>(null);
  const requested = clickedTab ?? tabParam;
  const activeTab = tabs.some(tab => tab.id === requested)
    ? requested
    : tabs[0]?.id;

  function selectTab(id: string) {
    setClickedTab(id);
    const url = new URL(window.location.href);
    if (id === tabs[0]?.id) url.searchParams.delete("tab");
    else url.searchParams.set("tab", id);
    window.history.replaceState(null, "", url);
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const count = tabs.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
        next = (index - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    const tab = tabs[next];
    if (!tab) return;
    event.preventDefault();
    selectTab(tab.id);
    document.getElementById(`tab-${tab.id}`)?.focus();
  }

  return (
    <div className="w-full">
      <div role="tablist" aria-label="Sections" className="flex gap-6">
        {tabs.map((tab, index) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={event => onKeyDown(event, index)}
              className={cn(
                "py-2 text-sm font-medium transition-colors",
                selected
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map(tab => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeTab !== tab.id}
          className="pt-6"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
