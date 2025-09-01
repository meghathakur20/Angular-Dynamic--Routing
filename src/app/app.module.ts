import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { Dashboard } from './dashboard/dashboard';
import { RouterOutlet } from '@angular/router';

@NgModule({
  declarations: [AppComponent,Dashboard],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
