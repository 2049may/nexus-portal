import { Component } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";

@Component({
  selector: 'app-admin-users-page',
  imports: [LucideAngularModule],
  templateUrl: './admin-users-page.html',
})
export class AdminUsersPage {
  isCollapsed = false;

    toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

}
