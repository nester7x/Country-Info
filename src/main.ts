import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appRoutes } from './app/app-routing.module';
import { apiInterceptor } from './app/coomon/interceptors/api.interceptor';
import { errorInterceptor } from './app/coomon/interceptors/error.interceptor';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(appRoutes), provideHttpClient(withInterceptors([apiInterceptor, errorInterceptor]))],
});
