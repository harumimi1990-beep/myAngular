import { Component } from '@angular/core';
import { SharedModules } from '../../shared/shared.module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Api } from '../../services/api';
import { Ui } from '../../services/ui';
import { Router } from '@angular/router';
import { Data } from '../../services/data';

@Component({
  selector: 'app-login',
  imports: [...SharedModules],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  public loginForm: FormGroup;
  public signupForm: FormGroup;
  public showPassword: boolean = false;
  public showPassword2: boolean = false;
  public showPassword3: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: Api,
    private router: Router,
    private uiService: Ui,
    private dataService: Data

  ){
    this.loginForm = this.formBuilder.group({
      email:['',[Validators.required, Validators.email]],
      password: ['',[Validators.required]]
    });

    this.signupForm = this.formBuilder.group({
      name:['',[Validators.required]],
      phone: [''],
      email:['',[Validators.required, Validators.email]],
      password: ['',[Validators.required]],
      confirm_password: ['',[Validators.required]]
    });
  }


  onShowPassword(){
    this.showPassword=!this.showPassword;
  
  }

  onShowPassword2(){
    this.showPassword2=!this.showPassword2;
  
  }

  onShowPassword3(){
    this.showPassword3=!this.showPassword3;
  
  }

  async onSubmit(){
    const loginData = this.loginForm.value;
    try{
      const response: any = await this.apiService.httpPost('/auth/login',loginData);
      if(response.success){
        let token = response.token;
        let user = response.user;
        //save toke function
        this.dataService.saveStorage('TOKEN',token)
        this.dataService.saveStorage('USER',user)
        this.router.navigateByUrl('/reports');
      } else {
        // Some APIs return 200 OK but with success: false
        this.uiService.openSnackBar(response.message || 'Invalid credentials', 'Ok');
      }
    } catch(err: any){
      // This runs for 400, 401, 404, 500 errors
      console.error('Full Error Object:', err);

      // 1. Check if the backend sent a specific message (e.g., "User not found")
      const errorMessage = err.error?.message || err.message || 'An unexpected error occurred';

      // 2. Handle specific status codes
      if (err.status === 401) {
        this.uiService.openSnackBar('Invalid email or password', 'OK');
      } else if (err.status === 400) {
        this.uiService.openSnackBar('Bad request. Please check your inputs.', 'OK');
      } else {
        this.uiService.openSnackBar(errorMessage, 'OK');
      }
  
    }
  }
}
