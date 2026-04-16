import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, single, tap, throwError } from 'rxjs';
import { Ipost } from '../model/posts';

@Injectable({
  providedIn: 'root',
})
export class Posts {

  private readonly BASE_URL = environment.BASE_URL;
  private readonly POSTS_URL = `${this.BASE_URL}/posts.json`;
  private _http = inject(HttpClient);
  postsSignal = signal<Ipost[]>([]);
selectedPost = signal<Ipost | null>(null);
isLoadingSignal = signal<boolean>(false)

  fetchposts(): Observable<Ipost[]> {
    this.isLoadingSignal.set(true);
    return this._http.get<Record<string, Ipost>>(this.POSTS_URL).pipe(

      map((res: any) => {
  if (!res) return [];
  const postsArr: Ipost[] = [];
  for (const key in res) {
    if (res[key]?.['0']) {
      postsArr.push({
        ...res[key]['0'],   
        id: key
      });
    }
  }

  return postsArr;
}),
  tap((posts) => {
        this.postsSignal.set(posts);
        this.isLoadingSignal.set(false)
      }),
      catchError(error  =>{
        this.isLoadingSignal.set(false)
        return throwError(() => error);
      })
      )
    
  }

  getPostById(id: string): Observable<Ipost> {
  this.isLoadingSignal.set(true);

  const url = `${this.BASE_URL}/posts/${id}.json`;

  return this._http
    .get<{ [key: string]: Ipost }>(url)
    .pipe(
      map(res => {
        const post = res['0'];   
        return { ...post, id };  
      }),
      tap(post => {
        this.selectedPost.set(post);
        this.isLoadingSignal.set(false);
      }),
      catchError(err => {
        this.isLoadingSignal.set(false);
        return throwError(() => err);
      })
    );
}

  handleError(){

  }
}