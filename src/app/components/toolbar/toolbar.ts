import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Data } from '../../services/data';

interface menuItem{
  title: string
  route:string
}
@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})
export class Toolbar {
  public menu:menuItem [] = [
    {route:'/home', title:'home'},
    {route:'/calculator', title:'calculator'},
    {route:'/todo', title:'todo'},
    {route: '/reports', title: 'reports' },
  ]; 

  constructor(private router: Router, private data:Data){
   
  }

  navigatePage(item:any){
    this.router.navigateByUrl(item.route);
    this.data.publishEvent(item.title);
  }
  }
