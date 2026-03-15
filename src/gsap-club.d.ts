declare module "gsap-club/ScrollSmoother.js" {
  export const ScrollSmoother: {
    create: (vars: Record<string, unknown>) => ScrollSmootherInstance;
    get: () => ScrollSmootherInstance | undefined;
    register: (core: unknown) => boolean;
    refresh: (soft?: boolean, force?: boolean) => void;
    version: string;
  };
  export interface ScrollSmootherInstance {
    scrollTop: (value?: number) => number | ScrollSmootherInstance;
    scrollTo: (target: unknown, smooth?: boolean, position?: string) => void;
    content: (element?: unknown) => unknown;
    wrapper: (element?: unknown) => unknown;
    effects: (targets?: unknown, config?: unknown) => unknown;
    getVelocity: () => number;
    offset: (target: unknown, position?: string, ignoreSpeed?: boolean) => number;
    smooth: (value?: number) => number;
    refresh: (soft?: boolean, force?: boolean) => void;
    paused: (value?: boolean, allowNestedScroll?: boolean) => boolean | ScrollSmootherInstance;
    kill: () => void;
    revert: () => void;
    progress: number;
    scrollTrigger: unknown;
  }
  export default ScrollSmoother;
}

declare module "gsap-club/SplitText.js" {
  export interface SplitTextInstance {
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];
    masks: HTMLElement[];
    elements: HTMLElement[];
    split: (config?: Record<string, unknown>) => SplitTextInstance;
    revert: () => SplitTextInstance;
    kill: () => void;
    isSplit: boolean;
  }
  export const SplitText: {
    new (elements: unknown, config?: Record<string, unknown>): SplitTextInstance;
    create: (elements: unknown, config?: Record<string, unknown>) => SplitTextInstance;
    register: (core: unknown) => void;
    version: string;
  };
  export default SplitText;
}
