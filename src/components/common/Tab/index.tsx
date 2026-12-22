import { useId, useState, type ReactNode } from "react";
import { Tab as MuiTab, Tabs } from "@mui/material";

interface TabProps {
  ariaLabel: string;
  items: readonly { id: string; label: string; content: ReactNode }[];
}

export default function Tab({ items, ariaLabel }: TabProps) {
  const prefix = useId();
  const [selected, setSelected] = useState(items[0]?.id);
  const active = items.find((item) => item.id === selected) ?? items[0];

  if (!active) return null;

  return (
    <>
      <Tabs
        aria-label={ariaLabel}
        value={active.id}
        onChange={(_, id: string) => setSelected(id)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider" }}
      >
        {items.map(({ id, label }) => (
          <MuiTab
            key={id}
            id={`${prefix}-tab-${id}`}
            aria-controls={`${prefix}-panel-${id}`}
            value={id}
            label={label}
            sx={{ textTransform: "none", fontWeight: 600 }}
          />
        ))}
      </Tabs>
      {items.map(({ id, content }) => (
        <div
          key={id}
          role="tabpanel"
          id={`${prefix}-panel-${id}`}
          aria-labelledby={`${prefix}-tab-${id}`}
          hidden={active.id !== id}
          tabIndex={0}
        >
          {active.id === id && content}
        </div>
      ))}
    </>
  );
}
