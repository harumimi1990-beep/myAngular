import { Component } from '@angular/core';
import { SharedModules } from '../../shared/shared.module';

@Component({
  selector: 'app-homepage',
  imports: [...SharedModules],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage {
   public name: string = "Angular Index!" ;
   public inputText: string = '';

    btnClick(){
    this.name = this.inputText;
    
  }
}
