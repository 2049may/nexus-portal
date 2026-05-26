import { Component, inject, signal } from '@angular/core';
import { Sidebar } from "../../sidebar/sidebar";
import { RouterOutlet, ActivatedRoute, Router, NavigationEnd } from "@angular/router";
import { Header } from "../../header/header";
import { filter } from 'rxjs';

@Component({
  selector: 'app-layout',
  imports: [Sidebar, RouterOutlet, Header],
  templateUrl: './layout.html',
})
export class Layout {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  
  title = signal<string>('NEXUS Portal');

  constructor() {
    this.updateTitle();
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateTitle();
    });
  }

  private updateTitle(): void {
    const child = this.activatedRoute.firstChild;
    if (child && child.title) {
      child.title.subscribe(newTitle => {
        if (newTitle) {
          this.title.set(newTitle);
        }
      });
    }
  }
}
