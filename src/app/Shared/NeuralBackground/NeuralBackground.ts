import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

interface Node {
  X: number;
  Y: number;
  Vx: number;
  Vy: number;
  R: number;
  // fase propia para que cada punto brille a su ritmo
  Phase: number;
}

// distancias en px css
const LinkDistance = 140;
const PointerDistance = 190;
const AreaPerNode = 15000;
const MaxNodes = 110;
const Speed = 0.28;

// red de puntos que se conectan entre si y con el cursor, se dibuja en un canvas
@Component({
  selector: 'app-neural-background',
  template: '<canvas #Canvas></canvas>',
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      display: block;
      pointer-events: none;
    }

    canvas {
      width: 100%;
      height: 100%;
    }
  `,
  host: { 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeuralBackground {
  private readonly Canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('Canvas');
  private readonly Host = inject<ElementRef<HTMLElement>>(ElementRef);

  private Ctx: CanvasRenderingContext2D | null = null;
  private Nodes: Node[] = [];
  private Width = 0;
  private Height = 0;
  private Pointer: { X: number; Y: number } | null = null;
  private Color = '#6366f1';
  private Frame = 0;
  private Tick = 0;
  private Still = false;

  constructor() {
    afterNextRender(() => this.Start());
    inject(DestroyRef).onDestroy(() => this.Stop());
  }

  private readonly OnResize = () => this.Resize();
  private readonly OnMove = (Event: PointerEvent) => {
    const Box = this.Host.nativeElement.getBoundingClientRect();
    this.Pointer = { X: Event.clientX - Box.left, Y: Event.clientY - Box.top };
  };
  private readonly OnLeave = () => (this.Pointer = null);
  private readonly OnVisibility = () => {
    cancelAnimationFrame(this.Frame);
    if (!document.hidden && !this.Still) this.Loop();
  };

  private Start(): void {
    this.Ctx = this.Canvas().nativeElement.getContext('2d');
    if (!this.Ctx) return;
    // con movimiento reducido se pinta una sola vez y queda quieto
    this.Still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.Resize();
    addEventListener('resize', this.OnResize, { passive: true });
    addEventListener('pointermove', this.OnMove, { passive: true });
    document.addEventListener('pointerleave', this.OnLeave);
    document.addEventListener('visibilitychange', this.OnVisibility);
    if (this.Still) this.Draw();
    else this.Loop();
  }

  private Stop(): void {
    cancelAnimationFrame(this.Frame);
    removeEventListener('resize', this.OnResize);
    removeEventListener('pointermove', this.OnMove);
    document.removeEventListener('pointerleave', this.OnLeave);
    document.removeEventListener('visibilitychange', this.OnVisibility);
  }

  private Resize(): void {
    const El = this.Canvas().nativeElement;
    const Ratio = Math.min(devicePixelRatio || 1, 2);
    this.Width = El.clientWidth;
    this.Height = El.clientHeight;
    El.width = Math.round(this.Width * Ratio);
    El.height = Math.round(this.Height * Ratio);
    this.Ctx?.setTransform(Ratio, 0, 0, Ratio, 0, 0);

    // la cantidad de puntos depende del tamaño de la pantalla
    const Count = Math.min(MaxNodes, Math.round((this.Width * this.Height) / AreaPerNode));
    while (this.Nodes.length < Count) this.Nodes.push(this.MakeNode());
    this.Nodes.length = Count;
    for (const N of this.Nodes) {
      N.X = Math.min(N.X, this.Width);
      N.Y = Math.min(N.Y, this.Height);
    }
    this.ReadColor();
    if (this.Still) this.Draw();
  }

  private MakeNode(): Node {
    const Angle = Math.random() * Math.PI * 2;
    const Velocity = Speed * (0.4 + Math.random() * 0.6);
    return {
      X: Math.random() * this.Width,
      Y: Math.random() * this.Height,
      Vx: Math.cos(Angle) * Velocity,
      Vy: Math.sin(Angle) * Velocity,
      R: 1.2 + Math.random() * 1.4,
      Phase: Math.random() * Math.PI * 2,
    };
  }

  // el color sale del acento del tema, asi cambia solo con claro/oscuro
  private ReadColor(): void {
    const Value = getComputedStyle(document.documentElement).getPropertyValue('--Accent').trim();
    if (Value) this.Color = Value;
  }

  private Loop(): void {
    this.Frame = requestAnimationFrame(() => {
      this.Step();
      this.Draw();
      this.Loop();
    });
  }

  private Step(): void {
    // revisa el tema cada tanto sin leer estilos en cada frame
    if (++this.Tick % 60 === 0) this.ReadColor();

    for (const N of this.Nodes) {
      // el cursor atrae un poco a los puntos cercanos
      if (this.Pointer) {
        const Dx = this.Pointer.X - N.X;
        const Dy = this.Pointer.Y - N.Y;
        const D = Math.hypot(Dx, Dy);
        if (D < PointerDistance && D > 1) {
          N.Vx += (Dx / D) * 0.012;
          N.Vy += (Dy / D) * 0.012;
        }
      }

      // vuelve de a poco a su velocidad normal
      const V = Math.hypot(N.Vx, N.Vy);
      if (V > Speed * 2.5) {
        N.Vx *= 0.96;
        N.Vy *= 0.96;
      }

      N.X += N.Vx;
      N.Y += N.Vy;
      if (N.X < 0 || N.X > this.Width) N.Vx *= -1;
      if (N.Y < 0 || N.Y > this.Height) N.Vy *= -1;
      N.X = Math.max(0, Math.min(this.Width, N.X));
      N.Y = Math.max(0, Math.min(this.Height, N.Y));
    }
  }

  private Draw(): void {
    const Ctx = this.Ctx;
    if (!Ctx) return;
    Ctx.clearRect(0, 0, this.Width, this.Height);
    Ctx.strokeStyle = this.Color;
    Ctx.fillStyle = this.Color;
    Ctx.lineWidth = 1;

    const Nodes = this.Nodes;
    for (let I = 0; I < Nodes.length; I++) {
      const A = Nodes[I];
      for (let J = I + 1; J < Nodes.length; J++) {
        const B = Nodes[J];
        const D = Math.hypot(A.X - B.X, A.Y - B.Y);
        if (D > LinkDistance) continue;
        Ctx.globalAlpha = (1 - D / LinkDistance) * 0.28;
        Ctx.beginPath();
        Ctx.moveTo(A.X, A.Y);
        Ctx.lineTo(B.X, B.Y);
        Ctx.stroke();
      }

      // conexiones con el cursor, mas marcadas
      if (this.Pointer) {
        const D = Math.hypot(A.X - this.Pointer.X, A.Y - this.Pointer.Y);
        if (D < PointerDistance) {
          Ctx.globalAlpha = (1 - D / PointerDistance) * 0.55;
          Ctx.beginPath();
          Ctx.moveTo(A.X, A.Y);
          Ctx.lineTo(this.Pointer.X, this.Pointer.Y);
          Ctx.stroke();
        }
      }
    }

    const Time = this.Tick / 60;
    for (const N of Nodes) {
      Ctx.globalAlpha = 0.45 + Math.sin(Time * 1.6 + N.Phase) * 0.25;
      Ctx.beginPath();
      Ctx.arc(N.X, N.Y, N.R, 0, Math.PI * 2);
      Ctx.fill();
    }
    Ctx.globalAlpha = 1;
  }
}
