import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Post } from '../shared/models/post.model';

@Component({
  selector: 'app-add-post-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-post-form.html',
  styleUrls: ['./add-post-form.scss']
})
export class AddPostFormComponent {
  @Output() add = new EventEmitter<Omit<Post, 'id'>>();

  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: Validators.required }),
    body: new FormControl('', { nonNullable: true, validators: Validators.required })
  });

  submit() {
    if (this.form.invalid) return;

    this.add.emit(this.form.getRawValue());
    this.form.reset();
  }
}
