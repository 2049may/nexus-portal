import { Component, input } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title = input<string>('Suivi du Cursus Étudiant');
  readonly username = input<string>('User');
  readonly role = input<string>('Student');

  loginWithGitlab() {
    window.location.href = 'http://localhost:3000/auth/gitlab';
  }
}
