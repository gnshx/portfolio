declare module "vanta" {
  interface VantaEffect {
    destroy(): void;
  }
}

declare module "vanta/dist/vanta.clouds.min" {
  import type * as THREE from "three";
  interface VantaEffect {
    destroy(): void;
  }
  interface VantaOptions {
    el: HTMLElement | null;
    THREE?: typeof THREE;
    [key: string]: unknown;
  }
  const CLOUDS: (options: VantaOptions) => VantaEffect;
  export default CLOUDS;
}

declare module "vanta/dist/vanta.globe.min" {
  import type * as THREE from "three";
  interface VantaEffect {
    destroy(): void;
  }
  interface VantaOptions {
    el: HTMLElement | null;
    THREE?: typeof THREE;
    [key: string]: unknown;
  }
  const GLOBE: (options: VantaOptions) => VantaEffect;
  export default GLOBE;
}