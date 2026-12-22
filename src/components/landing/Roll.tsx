// Nova-style link hover: the word rolls up and out through a soft blur while a copy rolls in from below.
export const Roll = ({ children }: { children: string }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);
