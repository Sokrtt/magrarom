const drawings = {
  book: <><rect x="7" y="4" width="28" height="34" rx="3" fill="var(--glaze)"/><path d="M13 4v34m0-7h22M18 11h12v10H18zM18 26h8"/></>,
  postcard: <g transform="rotate(-10 21 21)"><rect x="3" y="9" width="36" height="24" rx="2" fill="var(--glaze)"/><path d="M21 13v16m5-15h8v6h-8zM7 17h9m-9 5h8m-8 5h5"/></g>,
  train: <><path d="M6 28V10h13v8h14l4 10z" fill="var(--glaze)"/><path d="M4 10h17M10 15h5v6h-5zM27 18l-2-9h8l-2 9M3 36h36"/><circle cx="13" cy="32" r="4"/><circle cx="29" cy="32" r="4"/></>,
  crystal: <><path d="M4 11h34c-2 20-32 20-34 0Z" fill="var(--glaze)"/><path d="M21 26v9m-7 0h14M11 11l10 15 10-15M21 11v15M8 19h26"/></>,

  all: <><path d="M5 5h13v13H5zM5 24h13v13H5zM24 24h13v13H24z"/><path d="M30 3q0 8-8 9 8 1 8 9 1-8 9-9-8-1-9-9Z" fill="var(--glaze)"/></>,
  porcelain: <><path d="M15 5h12c-6 10 5 10 5 21 0 5-3 8-6 10H16C4 27 13 19 16 15q3-4-1-10Z" fill="var(--glaze)"/><path d="M14 37h14M16 13h10M21 34v-9q0-5 5-6M21 29q-5 0-6-5 4 0 6 5Zm0 3q3-5 6-4-1 4-6 4"/></>,
  camera: <><rect x="3" y="12" width="36" height="24" rx="4" fill="var(--glaze)"/><path d="M8 12V8h6v4m4 0 3-5h10l3 5M3 19h12m18 0h6M8 16h3"/><circle cx="24" cy="24" r="9" fill="var(--glaze)"/><circle cx="24" cy="24" r="5"/></>,
  silver: <><g transform="rotate(32 21 21)"><path d="M14 4C5 4 7 19 13 19L12 36q2 5 4 0l-1-17c6 0 8-15-1-15Z" fill="var(--glaze)"/><path d="M26 4v11q0 3 3 4l-1 17q2 5 4 0l-1-17q3-1 3-4V4M30 4v11"/></g></>,
  coins: <><path d="M7 25v6a14 6 0 0 0 28 0v-6" fill="var(--glaze)"/><ellipse cx="21" cy="25" rx="14" ry="6"/><path d="M13 30v5m5-4v5m6-5v5m5-6v5"/><circle cx="24" cy="14" r="10" fill="var(--glaze)"/><path d="m24 8 1 4 5 2-5 1-1 5-2-5-4-1 4-2Z"/></>,
  enamel: <><path d="M7 18Q21 8 35 18L32 32Q21 39 10 32Z" fill="var(--glaze)"/><path d="M7 18q14 11 28 0M9 15Q21 5 33 15M21 10V6m-2 0h4"/><path d="m21 25 3 4-3 4-3-4Z"/></>,
  box: <><path d="M6 14 21 6l15 8-15 8Z" fill="var(--glaze)"/><path d="M6 14v16l15 8 15-8V14M21 22v16M14 10l15 8v7"/></>,
};

export function CategoryIcon({ icon }: { icon: keyof typeof drawings }) {
  return <svg viewBox="0 0 42 42" aria-hidden="true">{drawings[icon]}</svg>;
}
