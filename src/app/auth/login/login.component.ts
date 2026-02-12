import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

declare const google: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private router: Router,  private authService: AuthService) {
   
  }

  ngOnInit(): void {
    this.authService.logout();
    
    // Initialize Google Sign-In with proper configuration
    google.accounts.id.initialize({
      client_id: '438599119800-1p2qggbk73op6v5dig78dfecuminrlam.apps.googleusercontent.com',
      callback: this.handleCredentialResponse.bind(this),
      auto_select: false,
      cancel_on_tap_outside: true
    });

    // Render the button with proper configuration
    const googleButton = document.getElementById('google-signin-button');
    if (googleButton) {
      google.accounts.id.renderButton(
        googleButton,
        { 
          theme: 'outline', 
          size: 'large', 
          width: '100%',
          type: 'standard'
        }
      );
    } else {
      console.error('The Google Sign-In button container is not found!');
    }
    
    // Prompt the user to select an account when the page loads
    google.accounts.id.prompt();
  }

  handleCredentialResponse(response: any): void {
    console.log('Full Google response:', response);
    
    if (!response || !response.credential) {
      console.error('Invalid response from Google Sign-In');
      return;
    }
    
    const token = response.credential;
    console.log('Google token received (first 20 chars):', token.substring(0, 20) + '...');

    try {
      // Decode token to verify it's valid
      const decodedToken = this.decodeToken(token);
      console.log('Token decoded successfully, email:', decodedToken.email);
      
      // Store the token
      localStorage.setItem('auth_token', token);
      
      // Set authentication state
      this.authService.setAuthenticated(true);
      
      // Send token to backend
      this.authService.sendTokenToBackend(token).subscribe({
        next: (response) => {
          console.log('Token accepted by backend:', response);
          this.router.navigate(['/profile/profile-management']);
        },
        error: (error) => {
          console.error('Backend rejected token:', error);
          
          if (error.status === 400) {
            // Clear invalid token
            this.authService.logout();
            
            // Wait and try again
            setTimeout(() => {
              console.log('Prompting for re-authentication...');
              google.accounts.id.prompt();
            }, 1000);
          }
        }
      });
    } catch (error) {
      console.error('Error processing Google token:', error);
      this.authService.logout();
    }
  }
  
  
  decodeToken(token: string): any {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token');
    }
    const decoded = atob(parts[1]); 
    const decodedData = JSON.parse(decoded);  
    console.log("aaa",decodedData);  
    return decodedData;
  }
  

}
