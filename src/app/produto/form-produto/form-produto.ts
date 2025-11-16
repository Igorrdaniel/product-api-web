import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ProdutoService} from '../service/produto-service';
import {ActivatedRoute, Router} from '@angular/router';
import {MatLabel, MatError, MatFormField} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-form-produto',
  imports: [
    MatFormField,
    ReactiveFormsModule,
    MatLabel,
    MatError,
    MatInput,
    MatButton,
    NgIf
  ],
  templateUrl: './form-produto.html',
  styleUrl: './form-produto.css',
})
export class FormProduto implements OnInit {
  protected carregando = false;

  form: FormGroup;
  id?: string;

  constructor(
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required, Validators.maxLength(100)],
      descricao: ['', Validators.maxLength(200)],
      preco: [0, Validators.min(0.0)],
      quantidade: [0, Validators.min(0)]
    });
  }

  ngOnInit(): void {
    this.carregando = true;
    this.id = this.route.snapshot.paramMap.get('id') ?? undefined;
    if (this.id) {
      this.produtoService.getProdutoById(this.id).subscribe({
        next: produto => this.form.patchValue(produto),
        error: err => console.error('Erro ao carregar o produto:', err),
        complete: () => this.carregando = false
      });
    }
  }

  onSalvar(): void {
    this.carregando = true;
    const produto = this.form.value;
    const obs = this.id ? this.produtoService.alterar(this.id, produto) : this.produtoService.incluir(produto);
    obs.subscribe({
      next: () => this.router.navigate(['/lista']),
      error: err => console.error('Erro ao salvar o produto:', err),
      complete: () => this.carregando = false
    })
  }

  onCancelar(): void {
    this.router.navigate(['/lista']);
  }

}
