import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

interface Particle {
  X: number;
  Y: number;
  // velocidad actual, incluye el empuje del cursor
  Vx: number;
  Vy: number;
  // deriva a la que vuelve despues de ser empujada
  BaseVx: number;
  BaseVy: number;
  Radius: number;
  Opacity: number;
  Color: string;
}

// misma red que el login de kainet4x: azul, indigo, violeta y morado
const Colors = ['59, 130, 246', '99, 102, 241', '139, 92, 246', '168, 85, 247'];
const LinkColor = '99, 102, 241';

// el cursor empuja a las particulas y abre camino a su paso
const RepelRadius = 150;
const RepelForce = 0.8;
const Damping = 0.03;
const PushNow = 2.2;

// mas espaciada que en el login para que el texto se lea bien
const AreaPerParticle = 9000;
const MinParticles = 45;
const MaxParticles = 170;

// todo el dibujo se atenua con esto, es un fondo y no debe competir con el texto
const Dim = 0.55;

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
      /* mas tenue en el centro, donde va el texto, y presente en los bordes */
      mask-image: radial-gradient(ellipse 75% 80% at 45% 45%, rgb(0 0 0 / 25%) 30%, #000 95%);
    }

    canvas {
      display: block;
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
  private readonly Destroy = inject(DestroyRef);

  private Ctx: CanvasRenderingContext2D | null = null;
  private Particles: Particle[] = [];
  private Width = 0;
  private Height = 0;
  private LinkDistance = 140;
  private Frame = 0;
  private Pointer: { X: number; Y: number } | null = null;
  // duracion media del frame (1 = 60 hz) para que avance parejo
  private SmoothDt = 1;
  // con movimiento reducido va mas lento, pero no se congela
  private Calm = false;

  constructor() {
    afterNextRender(() => this.Start());
  }

  private Start(): void {
    this.Ctx = this.Canvas().nativeElement.getContext('2d');
    if (!this.Ctx) return;
    this.Calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const Resize = new ResizeObserver(() => this.Resize());
    Resize.observe(this.Host.nativeElement);

    const OnVisibility = () => this.Resume();
    // el canvas no recibe eventos, el cursor se escucha en toda la ventana
    const OnMove = (Event: PointerEvent) => {
      const Box = this.Host.nativeElement.getBoundingClientRect();
      this.Pointer = { X: Event.clientX - Box.left, Y: Event.clientY - Box.top };
    };
    const OnLeave = () => (this.Pointer = null);
    document.addEventListener('visibilitychange', OnVisibility);
    addEventListener('pointermove', OnMove, { passive: true });
    document.addEventListener('pointerleave', OnLeave);

    this.Resize();

    this.Destroy.onDestroy(() => {
      cancelAnimationFrame(this.Frame);
      Resize.disconnect();
      document.removeEventListener('visibilitychange', OnVisibility);
      removeEventListener('pointermove', OnMove);
      document.removeEventListener('pointerleave', OnLeave);
    });
  }

  private Resize(): void {
    const El = this.Canvas().nativeElement;
    const Box = this.Host.nativeElement.getBoundingClientRect();
    if (!Box.width || !Box.height || !this.Ctx) return;

    const OldWidth = this.Width || Box.width;
    const OldHeight = this.Height || Box.height;
    this.Width = Box.width;
    this.Height = Box.height;

    const Ratio = Math.min(devicePixelRatio || 1, 2);
    El.width = Math.round(Box.width * Ratio);
    El.height = Math.round(Box.height * Ratio);
    this.Ctx.setTransform(Ratio, 0, 0, Ratio, 0, 0);

    this.LinkDistance = Math.min(150, Math.max(100, Math.min(this.Width, this.Height) * 0.2));
    const Count = Math.round(
      Math.min(MaxParticles, Math.max(MinParticles, (this.Width * this.Height) / AreaPerParticle)),
    );

    if (!this.Particles.length) {
      this.Particles = Array.from({ length: Count }, () => this.MakeParticle());
    } else {
      // escala lo que ya hay al nuevo tamaño, sin saltos
      for (const P of this.Particles) {
        P.X *= this.Width / OldWidth;
        P.Y *= this.Height / OldHeight;
      }
      while (this.Particles.length < Count) this.Particles.push(this.MakeParticle());
      this.Particles.length = Count;
    }

    this.Resume();
  }

  private MakeParticle(): Particle {
    const Speed = this.Calm ? 0.25 : 0.6;
    const BaseVx = (Math.random() - 0.5) * Speed;
    const BaseVy = (Math.random() - 0.5) * Speed;
    return {
      X: Math.random() * this.Width,
      Y: Math.random() * this.Height,
      Vx: BaseVx,
      Vy: BaseVy,
      BaseVx,
      BaseVy,
      Radius: Math.random() * 2 + 0.6,
      Opacity: Math.random() * 0.4 + 0.55,
      Color: Colors[Math.floor(Math.random() * Colors.length)],
    };
  }

  private Resume(): void {
    cancelAnimationFrame(this.Frame);
    if (document.hidden) return;
    let Last = 0;
    const Loop = (Now: number) => {
      // avanza segun el tiempo real; se limita para no saltar despues de una pausa
      const Dt = Last ? Math.min((Now - Last) / (1000 / 60), 3) : 1;
      Last = Now;
      this.SmoothDt =
        Math.abs(Dt - this.SmoothDt) > 1 ? Dt : this.SmoothDt + (Dt - this.SmoothDt) * 0.2;
      this.Update(this.SmoothDt);
      this.Draw();
      this.Frame = requestAnimationFrame(Loop);
    };
    this.Frame = requestAnimationFrame(Loop);
  }

  private Update(Dt: number): void {
    const Ease = 1 - Math.pow(1 - Damping, Dt);
    for (const P of this.Particles) {
      if (this.Pointer) {
        const Dx = P.X - this.Pointer.X;
        const Dy = P.Y - this.Pointer.Y;
        const D = Math.hypot(Dx, Dy);
        if (D < RepelRadius && D > 0.01) {
          // empuje hacia afuera, mas fuerte cuanto mas cerca del cursor
          const Near = (RepelRadius - D) / RepelRadius;
          const Ex = Dx / D;
          const Ey = Dy / D;
          P.X += Ex * Near * Near * PushNow * Dt;
          P.Y += Ey * Near * Near * PushNow * Dt;
          P.Vx += Ex * Near * RepelForce * Dt;
          P.Vy += Ey * Near * RepelForce * Dt;
        }
      }

      // de a poco vuelve a su deriva
      P.Vx += (P.BaseVx - P.Vx) * Ease;
      P.Vy += (P.BaseVy - P.Vy) * Ease;
      P.X += P.Vx * Dt;
      P.Y += P.Vy * Dt;

      if (P.X < 0 || P.X > this.Width) {
        P.Vx *= -1;
        P.BaseVx *= -1;
        P.X = Math.min(this.Width, Math.max(0, P.X));
      }
      if (P.Y < 0 || P.Y > this.Height) {
        P.Vy *= -1;
        P.BaseVy *= -1;
        P.Y = Math.min(this.Height, Math.max(0, P.Y));
      }
    }
  }

  private Draw(): void {
    const Ctx = this.Ctx;
    if (!Ctx) return;
    Ctx.clearRect(0, 0, this.Width, this.Height);
    Ctx.globalAlpha = Dim;
    const Link = this.LinkDistance;

    // lineas finas entre particulas cercanas
    Ctx.lineWidth = 0.6;
    for (let I = 0; I < this.Particles.length; I++) {
      const A = this.Particles[I];
      for (let J = I + 1; J < this.Particles.length; J++) {
        const B = this.Particles[J];
        const Dx = A.X - B.X;
        if (Dx > Link || Dx < -Link) continue;
        const Dy = A.Y - B.Y;
        if (Dy > Link || Dy < -Link) continue;
        const D = Math.hypot(Dx, Dy);
        if (D >= Link) continue;
        Ctx.strokeStyle = `rgba(${LinkColor}, ${0.3 * (1 - D / Link)})`;
        Ctx.beginPath();
        Ctx.moveTo(A.X, A.Y);
        Ctx.lineTo(B.X, B.Y);
        Ctx.stroke();
      }
    }

    // halo suave en las grandes y nucleo de color
    for (const P of this.Particles) {
      if (P.Radius > 1.5) {
        Ctx.fillStyle = `rgba(${P.Color}, ${P.Opacity * 0.22})`;
        Ctx.beginPath();
        Ctx.arc(P.X, P.Y, P.Radius * 3.2, 0, Math.PI * 2);
        Ctx.fill();
      }
      Ctx.fillStyle = `rgba(${P.Color}, ${P.Opacity})`;
      Ctx.beginPath();
      Ctx.arc(P.X, P.Y, P.Radius, 0, Math.PI * 2);
      Ctx.fill();
    }
    Ctx.globalAlpha = 1;
  }
}
