import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';

interface Dot {
  X: number;
  Y: number;
  Vx: number;
  Vy: number;
  // lugar en la palabra, relativo a la caja
  HomeX: number;
  HomeY: number;
  Radius: number;
  Color: number;
  // frames que espera antes de ir a su lugar
  Wait: number;
  Phase: number;
}

// mismos colores que la red de fondo, de izquierda a derecha
const Colors = ['59, 130, 246', '99, 102, 241', '139, 92, 246', '168, 85, 247'];

const Pull = 0.022;
const Friction = 0.87;
const RepelRadius = 90;
// cada cuantos frames (60 por segundo) una onda desarma y rearma la palabra
const WaveEvery = 420;
const WaveFrames = 80;

// puntos repartidos por la pantalla que se juntan hasta formar una palabra
@Component({
  selector: 'app-particle-word',
  template: '<canvas #Canvas></canvas>',
  styles: `
    :host {
      display: block;
      width: 100%;
    }

    /* ocupa toda la pantalla para que los puntos lleguen desde cualquier lado */
    canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `,
  host: { role: 'img', '[attr.aria-label]': 'Word()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParticleWord {
  readonly Word = input.required<string>();

  private readonly Canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('Canvas');
  private readonly Host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly Destroy = inject(DestroyRef);

  private Ctx: CanvasRenderingContext2D | null = null;
  private Dots: Dot[] = [];
  private Links: [number, number][] = [];
  private LinkMax = 0;
  private BoxWidth = 0;
  private Frame = 0;
  private Tick = 0;
  private Calm = false;
  private Gone = false;
  private Pointer: { X: number; Y: number } | null = null;

  constructor() {
    afterNextRender(() => void this.Start());
    this.Destroy.onDestroy(() => {
      this.Gone = true;
      cancelAnimationFrame(this.Frame);
    });
  }

  private async Start(): Promise<void> {
    this.Ctx = this.Canvas().nativeElement.getContext('2d');
    if (!this.Ctx) return;
    this.Calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // la fuente tiene que estar lista para copiar su forma; si tarda se usa la del sistema
    await Promise.race([
      document.fonts.load(`700 100px 'Schibsted Grotesk'`, this.Word()).catch(() => []),
      new Promise((Done) => setTimeout(Done, 1500)),
    ]);
    if (this.Gone) return;

    const OnResize = () => this.Resize();
    const OnScroll = () => this.Calm && this.Draw();
    const OnVisibility = () => this.Resume();
    const OnMove = (Event: PointerEvent) => (this.Pointer = { X: Event.clientX, Y: Event.clientY });
    const OnLeave = () => (this.Pointer = null);
    addEventListener('resize', OnResize, { passive: true });
    addEventListener('scroll', OnScroll, { passive: true });
    addEventListener('pointermove', OnMove, { passive: true });
    document.addEventListener('pointerleave', OnLeave);
    document.addEventListener('visibilitychange', OnVisibility);
    this.Destroy.onDestroy(() => {
      removeEventListener('resize', OnResize);
      removeEventListener('scroll', OnScroll);
      removeEventListener('pointermove', OnMove);
      document.removeEventListener('pointerleave', OnLeave);
      document.removeEventListener('visibilitychange', OnVisibility);
    });

    this.Resize();
    this.Resume();
  }

  private Resize(): void {
    const El = this.Canvas().nativeElement;
    const Ratio = Math.min(devicePixelRatio || 1, 2);
    El.width = Math.round(innerWidth * Ratio);
    El.height = Math.round(innerHeight * Ratio);
    this.Ctx?.setTransform(Ratio, 0, 0, Ratio, 0, 0);

    const Box = this.Host.nativeElement.getBoundingClientRect();
    // en celular el alto cambia al ocultarse la barra del navegador, la palabra no
    if (Box.width && Box.width !== this.BoxWidth) this.Build(Box);
    if (this.Calm) this.Draw();
  }

  // escribe la palabra en un canvas aparte y pone un punto donde hay tinta
  private Build(Box: DOMRect): void {
    const First = !this.Dots.length;
    this.BoxWidth = Box.width;
    const Sheet = document.createElement('canvas');
    Sheet.width = Math.ceil(Box.width);
    Sheet.height = Math.ceil(Box.height);
    const Pen = Sheet.getContext('2d', { willReadFrequently: true });
    if (!Pen) return;

    const Font = (Size: number) => `700 ${Size}px 'Schibsted Grotesk', sans-serif`;
    Pen.font = Font(100);
    const Probe = Pen.measureText(this.Word());
    const Size = Math.min(
      (100 * Box.width * 0.98) / Probe.width,
      (100 * Box.height * 0.94) / (Probe.actualBoundingBoxAscent + Probe.actualBoundingBoxDescent),
    );
    Pen.font = Font(Size);
    const Real = Pen.measureText(this.Word());
    Pen.fillText(this.Word(), Real.actualBoundingBoxLeft, Real.actualBoundingBoxAscent + 2);
    const Ink = Pen.getImageData(0, 0, Sheet.width, Sheet.height).data;

    const Step = Math.max(3.6, Size / 30);
    const Dots: Dot[] = [];
    for (let Row = 0, Y = Step / 2; Y < Sheet.height; Y += Step * 0.87, Row++) {
      // filas alternadas, como un panal, para que las uniones formen triangulos
      for (let X = Row % 2 ? Step : Step / 2; X < Sheet.width; X += Step) {
        if (Ink[(Math.floor(Y) * Sheet.width + Math.floor(X)) * 4 + 3] < 130) continue;
        const Part = X / Math.max(1, Real.width);
        const Old = this.Dots[Dots.length];
        Dots.push({
          X: Old?.X ?? Math.random() * innerWidth,
          Y: Old?.Y ?? Math.random() * innerHeight,
          Vx: 0,
          Vy: 0,
          HomeX: X + (Math.random() - 0.5) * Step * 0.35,
          HomeY: Y + (Math.random() - 0.5) * Step * 0.35,
          Radius: Step * (0.2 + Math.random() * 0.14),
          Color: Math.min(
            Colors.length - 1,
            Math.max(0, Math.floor(Part * Colors.length + (Math.random() - 0.5) * 0.9)),
          ),
          Wait: First ? 10 + Part * 45 + Math.random() * 35 : 0,
          Phase: Math.random() * Math.PI * 2,
        });
      }
    }

    this.LinkMax = Step * 2.6;
    this.Links = [];
    const Near = Step * 1.45;
    for (let I = 0; I < Dots.length; I++) {
      for (let J = I + 1; J < Dots.length; J++) {
        // van ordenados por fila: pasada esta distancia ya no hay vecinos
        if (Dots[J].HomeY - Dots[I].HomeY > Near + Step) break;
        const D = Math.hypot(Dots[I].HomeX - Dots[J].HomeX, Dots[I].HomeY - Dots[J].HomeY);
        if (D < Near) this.Links.push([I, J]);
      }
    }
    this.Dots = Dots;
  }

  private Resume(): void {
    cancelAnimationFrame(this.Frame);
    if (document.hidden) return;
    if (this.Calm) {
      this.Draw();
      return;
    }
    let Last = performance.now();
    let Debt = 0;
    const Loop = (Now: number) => {
      // pasos fijos de 60 hz, asi se mueve igual en cualquier pantalla
      Debt = Math.min(Debt + Math.max(0, Now - Last) / (1000 / 60), 4);
      Last = Now;
      const Box = this.Host.nativeElement.getBoundingClientRect();
      for (; Debt >= 1; Debt--) this.Step(Box);
      this.Draw();
      this.Frame = requestAnimationFrame(Loop);
    };
    this.Frame = requestAnimationFrame(Loop);
  }

  private Step(Box: DOMRect): void {
    this.Tick++;
    const Turn = this.Tick % WaveEvery;
    const Waving = this.Tick > WaveEvery && Turn <= WaveFrames;
    const Front = (Turn / WaveFrames) * Box.width;
    const Band = Box.width / WaveFrames;

    for (const D of this.Dots) {
      if (D.Wait > 0) {
        D.Wait--;
        continue;
      }
      if (Waving && D.HomeX <= Front && D.HomeX > Front - Band) {
        D.Vx += 2 + Math.random() * 5;
        D.Vy += (Math.random() - 0.5) * 22;
      }
      if (this.Pointer) {
        const Dx = D.X - this.Pointer.X;
        const Dy = D.Y - this.Pointer.Y;
        const Far = Math.hypot(Dx, Dy);
        if (Far < RepelRadius && Far > 0.01) {
          const Force = (1 - Far / RepelRadius) * 1.6;
          D.Vx += (Dx / Far) * Force;
          D.Vy += (Dy / Far) * Force;
        }
      }
      const Sway = Math.sin(this.Tick * 0.025 + D.Phase) * 0.8;
      D.Vx = (D.Vx + (Box.left + D.HomeX - D.X) * Pull) * Friction;
      D.Vy = (D.Vy + (Box.top + D.HomeY + Sway - D.Y) * Pull) * Friction;
      D.X += D.Vx;
      D.Y += D.Vy;
    }
  }

  private Draw(): void {
    const Ctx = this.Ctx;
    if (!Ctx) return;
    Ctx.clearRect(0, 0, innerWidth, innerHeight);

    if (this.Calm) {
      const Box = this.Host.nativeElement.getBoundingClientRect();
      for (const D of this.Dots) {
        D.X = Box.left + D.HomeX;
        D.Y = Box.top + D.HomeY;
      }
    }

    // un solo trazo por color, son muchos puntos para pintarlos de a uno
    Colors.forEach((Color, Index) => {
      Ctx.strokeStyle = `rgba(${Color}, 0.5)`;
      Ctx.lineWidth = 0.8;
      Ctx.beginPath();
      for (const [I, J] of this.Links) {
        const A = this.Dots[I];
        if (A.Color !== Index) continue;
        const B = this.Dots[J];
        if (Math.hypot(A.X - B.X, A.Y - B.Y) > this.LinkMax) continue;
        Ctx.moveTo(A.X, A.Y);
        Ctx.lineTo(B.X, B.Y);
      }
      Ctx.stroke();

      Ctx.fillStyle = `rgb(${Color})`;
      Ctx.beginPath();
      for (const D of this.Dots) {
        if (D.Color !== Index) continue;
        Ctx.moveTo(D.X + D.Radius, D.Y);
        Ctx.arc(D.X, D.Y, D.Radius, 0, Math.PI * 2);
      }
      Ctx.fill();
    });
  }
}
