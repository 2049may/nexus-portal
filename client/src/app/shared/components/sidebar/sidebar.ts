import { Component } from '@angular/core';
import { SidebarItem } from "../sidebar-item/sidebar-item";

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
})
export class Sidebar {

}
