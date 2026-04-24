export type BehaviourTabVariant = "week" | "day" | "month";

type BehaviourTabSvgProps = {
  variant: BehaviourTabVariant;
  fill?: string;
};

const defaultFill: Record<BehaviourTabVariant, string> = {
  month: "white",
  day: "white",
  week: "brandRegularYellow",
};

const tabSvgStyle = { display: "block" as const, width: "100%", height: "100%" };

export function BehaviourTabSvg({ variant, fill }: BehaviourTabSvgProps) {
  const pathFill = fill ?? defaultFill[variant];

  if (variant === "month") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="358"
        height="41"
        viewBox="0 0 358 41"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden
        style={tabSvgStyle}
      >
        <path
          d="M129.697 16.3013C129.697 6.65582 143.324 0.000421169 149.17 0.000130034C153.057 -6.35845e-05 161.626 0 170.329 6.3049e-05L183 0.000127573C194.555 0.000127573 200.435 22.229 200.435 22.229H339.729C349.82 22.229 358 30.4092 358 40.5L0.193564 40.7289C0.326115 13.8307 -11.4751 22.229 129.697 22.229V16.3013Z"
          fill={pathFill}
        />
      </svg>
    );
  }

  if (variant === "day") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="358"
        height="42"
        viewBox="0 0 358 42"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden
        style={tabSvgStyle}
      >
        <path
          d="M68.519 16.3013C68.519 6.65582 82.1597 0.000421169 88.0022 0.000130034C93.8447 -0.0001611 100.951 0.000127573 112.5 0.000127573C124.049 0.000127573 129.944 22.229 129.944 22.229L339.229 22.229C349.596 22.2289 358 30.633 358 41L0.371923 41.2289C-0.0610067 20.7289 -7.30782 22.229 68.519 22.229V16.3013Z"
          fill={pathFill}
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="358"
      height="41"
      viewBox="0 0 358 41"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      style={tabSvgStyle}
    >
      <path
        d="M0 16.3013C0 6.65583 13.8714 0.00043377 19.8183 0.000142636C25.7652 -0.000148498 39.2441 0.000144543 51 0.000144543C62.7559 0.000144543 68.7559 22.229 68.7559 22.229H339.229C349.596 22.229 358 30.6331 358 41H0V16.3013Z"
        fill={pathFill}
      />
    </svg>
  );
}
