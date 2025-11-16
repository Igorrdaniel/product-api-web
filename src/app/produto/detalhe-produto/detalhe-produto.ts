import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {Produto} from '../model/produto';
import {DatePipe, NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-detalhe-produto',
  imports: [
    DatePipe,
    MatButton,
    NgIf
  ],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto {
  constructor(
    public dialogRef: MatDialogRef<DetalheProduto>,
    @Inject(MAT_DIALOG_DATA) public data: { produto: Produto }
  ) {
  }

  onFechar(): void {
    this.dialogRef.close();
  }

}
