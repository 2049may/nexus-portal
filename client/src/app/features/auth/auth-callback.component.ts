import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth-service';
import { getHomeRoute } from '../../core/utils/home-route';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  template: '<p>Connexion en cours...</p>'
})
export class AuthCallbackComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];

      if (token) {
        this.authService.handleCallback(token).subscribe({
          next: () => {
            const user = this.authService.getCurrentUser();
            this.router.navigate([getHomeRoute(user?.type)]);
          },
          error: (error) => {
            console.error('Authentication error:', error);
            this.router.navigate(['/login']);
          }
        });
      } else {
        this.router.navigate(['/login']);
      }
    });
  }
}
