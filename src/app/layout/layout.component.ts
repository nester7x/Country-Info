import { ChangeDetectorRef, Component, inject, AfterViewInit, DestroyRef } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatProgressBar } from '@angular/material/progress-bar';
import { LoaderService } from '../coomon/services/loader.service';
import { AsyncPipe } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  standalone: true,
  imports: [RouterOutlet, MatProgressBar, AsyncPipe, RouterLink],
})
export class LayoutComponent implements AfterViewInit {
  protected _loaderService = inject(LoaderService);
  protected _destroyRef = inject(DestroyRef);
  private _cdr = inject(ChangeDetectorRef);

  isLoading$: Subject<boolean> = this._loaderService.isLoading;

  ngAfterViewInit(): void {
    this._loaderService.isLoading.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this._cdr.detectChanges();
    });
  }
}
