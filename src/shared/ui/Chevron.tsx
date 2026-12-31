const PATHS = { left: 'M9 1 2 8l7 7', right: 'm1 1 7 7-7 7' };

export const Chevron = ({ direction }: { direction: keyof typeof PATHS }) => (
  <svg aria-hidden="true" width="10" height="16" viewBox="0 0 10 16" fill="none">
    <path d={PATHS[direction]} stroke="currentColor" strokeWidth="2" />
  </svg>
);
