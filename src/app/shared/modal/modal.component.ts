import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';

/* Reusable luxury modal.
   Usage: <app-modal [label]="'Title for screen readers'" (closed)="onClosed()"> ...content... </app-modal>
   Closes via: top-right button, click outside, Escape key. Animates in and out, body scroll is locked. */
@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
})
export class ModalComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() label = 'Dialog';
  @Output() closed = new EventEmitter<void>();
  @ViewChild('closeBtn') closeBtn?: ElementRef<HTMLButtonElement>;

  closing = false;
  private previousFocus: HTMLElement | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    this.previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
  }

  ngAfterViewInit(): void {
    this.closeBtn?.nativeElement.focus();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    document.body.style.overflow = '';
    this.previousFocus?.focus?.();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  /* Play the closing animation, then tell the parent */
  close(): void {
    if (this.closing) return;
    this.closing = true;
    this.timer = setTimeout(() => this.closed.emit(), 220);
  }
}
