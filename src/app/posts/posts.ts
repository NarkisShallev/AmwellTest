import { Component, computed, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBoxComponent } from '../search-box/search-box';
import { Post } from '../shared/models/post.model';
import { AddPostFormComponent } from '../add-post-form/add-post-form';
import { PostsService } from './posts.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, SearchBoxComponent, AddPostFormComponent],
  templateUrl: './posts.html',
  styleUrls: ['./posts.scss']
})
export class PostsComponent {
  private readonly postsService = inject(PostsService);

  posts = this.postsService.posts;
  loading = this.postsService.loading;
  error = this.postsService.error;
  search = signal('');
  showForm = signal(false);

  constructor() {
    this.postsService.loadPosts();
  }

  filteredPosts = computed(() =>
    this.posts().filter(p =>
      p.title.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  // Disable controls when there's an error or no posts
  controlsDisabled = computed(() =>
    !!this.error() || this.posts().length === 0
  );

  openModal() {
    this.showForm.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.showForm.set(false);
    document.body.style.overflow = '';
  }

  addPost(data: Omit<Post, 'id'>) {
    this.postsService.addPost(data);
    this.showForm.set(false);
  }

  @HostListener('document:keydown.escape')
  handleEscape() {
    if (this.showForm()) {
      this.closeModal();
    }
  }
}
