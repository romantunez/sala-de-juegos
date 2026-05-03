import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quien-soy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quien-soy.html'
})
export class QuienSoy implements OnInit {
  private http = inject(HttpClient);
  
  public perfilGitHub: any = null; 

  ngOnInit(): void {
    console.log('1. El componente Quién Soy arrancó correctamente.');
    
    const url = 'https://api.github.com/users/romantunez'; // <-- ¡Revisá que esto esté bien!
    console.log('2. Voy a buscar los datos a:', url);

    this.http.get(url).subscribe({
      next: (data) => {
        console.log('3. ¡Llegaron los datos de GitHub!', data);
        this.perfilGitHub = data;
      },
      error: (err) => {
        console.error('3. ERROR: Hubo un problema al traer los datos', err);
      }
    });
  }
}