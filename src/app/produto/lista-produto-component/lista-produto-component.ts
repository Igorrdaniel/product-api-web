import {Component, OnInit} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {Produto} from '../model/produto';
import {ProdutoService} from '../service/produto-service';
import {finalize, take} from 'rxjs';
import {RouterLink} from '@angular/router';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {DetalheProduto} from '../detalhe-produto/detalhe-produto';
import {MatIcon} from '@angular/material/icon';
import {MatTooltip} from '@angular/material/tooltip';
import {isValidUUID} from '../utils/uuid.validator';

@Component({
  selector: 'app-lista-produto-component',
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    RouterLink,
    MatButton,
    MatHeaderRow,
    MatRow,
    MatCellDef,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatIcon,
    MatIconButton,
    MatTooltip
  ],
  templateUrl: './lista-produto-component.html',
  styleUrl: './lista-produto-component.css',
})
export class ListaProdutoComponent implements OnInit {
  protected dataSource = new MatTableDataSource<Produto>();
  protected displayedColumns: string[] = ['nome', 'preco', 'quantidade', 'acoes'];
  protected carregando = false;

  constructor(private produtoService: ProdutoService, private dialog: MatDialog) {
  }

  ngOnInit(): void {
    this.carregando = true;
    this.produtoService.getProdutos().pipe(
      take(1),
      finalize(() => (this.carregando = false))
    ).subscribe({
      next: produtos => this.dataSource.data = produtos,
      error: err => console.error('Erro ao carregar os produtos:', err)
    });
  }

  onAbrirDetalhe(produto: Produto): void {
    this.dialog.open(DetalheProduto, {
      width: '400px',
      data: {produto}
    })
  }

  onExcluir(id: string): void {
    if (!id || !isValidUUID(id)) {
      console.error('Tentativa de exclusão com ID inválido:', id);
      return;
    }

    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.produtoService.excluir(id).subscribe({
          next: () => this.ngOnInit(),
          error: (err) => console.error('Erro ao excluir:', err)
        }
      );
    }
  }


  protected readonly isValidUUID = isValidUUID;
}
