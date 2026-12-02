// The part of OpenSeadragon 5 the Sovereign Gallery uses (components/sections/home/SovereignGallery.tsx). The package ships no types.
declare module "openseadragon" {
  export class Rect {
    constructor(x?: number, y?: number, width?: number, height?: number);
    x: number;
    y: number;
    width: number;
    height: number;
  }
  export class Point {
    constructor(x?: number, y?: number);
    x: number;
    y: number;
  }
  export interface Viewport {
    fitBounds(bounds: Rect, immediately?: boolean): Viewport;
    getBounds(current?: boolean): Rect;
    goHome(immediately?: boolean): void;
    getZoom(current?: boolean): number;
    viewportToImageZoom(zoom: number): number;
  }
  export interface TiledImage {
    setOpacity(opacity: number): void;
  }
  export interface World {
    getItemCount(): number;
    getItemAt(index: number): TiledImage;
    removeItem(item: TiledImage): void;
  }
  export interface Viewer {
    viewport: Viewport;
    world: World;
    element: HTMLElement;
    addHandler(event: string, handler: (event: Record<string, unknown>) => void): void;
    addTiledImage(options: {
      tileSource: string | { type: "image"; url: string; buildPyramid?: boolean };
      x?: number;
      y?: number;
      width?: number;
      opacity?: number;
      success?: (event: { item: TiledImage }) => void;
    }): void;
    setMouseNavEnabled(enabled: boolean): void;
    destroy(): void;
  }
  export interface Options {
    element?: HTMLElement;
    tileSources: string;
    prefixUrl?: string;
    showNavigationControl?: boolean;
    showNavigator?: boolean;
    maxZoomPixelRatio?: number;
    minZoomImageRatio?: number;
    visibilityRatio?: number;
    constrainDuringPan?: boolean;
    animationTime?: number;
    springStiffness?: number;
    blendTime?: number;
    immediateRender?: boolean;
    preserveImageSizeOnResize?: boolean;
    crossOriginPolicy?: "Anonymous" | "use-credentials" | false;
    keyboardNavEnabled?: boolean;
    gestureSettingsMouse?: { scrollToZoom?: boolean; clickToZoom?: boolean; dblClickToZoom?: boolean };
    gestureSettingsTouch?: { pinchToZoom?: boolean; flickEnabled?: boolean };
  }
  interface OpenSeadragonStatic {
    (options: Options): Viewer;
    Rect: typeof Rect;
    Point: typeof Point;
  }
  const OpenSeadragon: OpenSeadragonStatic;
  export default OpenSeadragon;
}
