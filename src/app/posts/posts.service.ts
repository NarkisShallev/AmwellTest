import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post } from '../shared/models/post.model';
import { retry } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  private readonly maxRetries = 3;
  private readonly retryDelay = 1000; // 1 second

  // State signals
  readonly posts = signal<Post[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  loadPosts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<Post[]>(this.apiUrl)
      .pipe(
        retry({
          count: this.maxRetries,
          delay: this.retryDelay
        })
      )
      .subscribe({
        next: (posts) => {
          this.posts.set(posts);
          this.loading.set(false);
        },
        error: (error) => {
          const errorMessage = error?.message || 'Failed to load posts after retries.';
          this.error.set(errorMessage);
          this.loading.set(false);
        }
      });
  }

  addPost(data: Omit<Post, 'id'>): void {
    this.posts.update(posts => [
      {
        id: Date.now(),
        ...data
      },
      ...posts
    ]);
  }
}
