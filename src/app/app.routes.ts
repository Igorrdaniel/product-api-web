import {Routes} from '@angular/router';
import {ListaProdutoComponent} from './produto/lista-produto-component/lista-produto-component';
import {FormProduto} from './produto/form-produto/form-produto';

export const routes: Routes = [
  {path: '', redirectTo: 'lista', pathMatch: 'full'},
  {path: 'lista', component: ListaProdutoComponent},
  {path: 'novo', component: FormProduto},
  {path: 'editar/:id', component: FormProduto},
  {path: '**', redirectTo: 'lista'}

];
