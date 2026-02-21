import { Products } from './shared/products/products';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../../shared/header/header';
import { Footer } from '../../../shared/footer/footer';
import { Contact } from './shared/contact/contact';
import { AboutUs } from './shared/about-us/about-us';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Contact, AboutUs, Products],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  products: any[] = [];
}
