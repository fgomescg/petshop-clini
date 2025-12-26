import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith, switchMap } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslationService, Language } from '../../services/translation.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TranslatePipe],
})
export class HeaderComponent {
  authService = inject(AuthService);
  translationService = inject(TranslationService);
  router: Router = inject(Router);
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  
  currentUser = this.authService.currentUser;
  isLangDropdownOpen = signal(false);
  currentLanguage = this.translationService.language;

  private readonly pageTitleKey = toSignal(this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    startWith(null), // emit on subscription
    map(() => {
      let route = this.activatedRoute;
      while (route.firstChild) {
        route = route.firstChild;
      }
      return route;
    }),
    switchMap(route => route.data),
    map(data => data['titleKey'] || 'sidebar.dashboard')
  ));

  // Fix: Replaced faulty constructor logic with a computed signal to fix an error where `.subscribe` was called on a signal.
  // This signal automatically updates the page title when either the route changes
  // or the language is switched, as it depends on both `pageTitleKey` (from routing) and the
  // language signal used within the `translate` service method.
  pageTitle = computed(() => {
    const key = this.pageTitleKey();
    return this.translationService.translate(key ?? 'sidebar.dashboard');
  });

  setLanguage(lang: Language): void {
    this.translationService.setLanguage(lang);
    this.isLangDropdownOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
  }
}
