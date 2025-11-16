import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Produto} from '../model/produto';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  private apiUrl = 'http://localhost:8080/produtos';


  constructor(private httpClient: HttpClient) {
  }

  getProdutos(): Observable<Produto[]> {
    return this.httpClient.get<Produto[]>(`${this.apiUrl}/buscar`);
  }

  getProdutoById(id: string): Observable<Produto> {
    return this.httpClient.get<Produto>(`${this.apiUrl}/buscar/${id}`);
  }

  incluir(produto: Produto): Observable<Produto> {
    return this.httpClient.post<Produto>(`${this.apiUrl}/incluir`, produto);
  }

  alterar(id: string, produto: Produto): Observable<Produto> {
    return this.httpClient.put<Produto>(`${this.apiUrl}/alterar/${id}`, produto);
  }

  excluir(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/excluir/${id}`);
  }
}
