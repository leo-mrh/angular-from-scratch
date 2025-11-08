import { LowerCasePipe, UpperCasePipe, JsonPipe, DatePipe, DecimalPipe, CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-pipes-page',
  standalone: true,
  imports: [UpperCasePipe, LowerCasePipe, JsonPipe, DatePipe, DecimalPipe, CurrencyPipe, PercentPipe],
  templateUrl: './pipes-page.html',
})
export class PipesPageComponent { 

  firstName= signal('john');
  lastName= signal('DOE');


  user = signal({
    id: 1,
    firstName: this.firstName(),
    lastName: this.lastName(),
    age: 35,
    email: 'john.doe@example.com',});




    currentDate = signal(new Date());
    birthDate = signal(new Date('2004-04-27'));

    price = signal(1234.567);
    percent = signal(0.256);
}