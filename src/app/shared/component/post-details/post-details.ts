import { Component, inject, OnInit } from '@angular/core';
import { Ipost } from '../../../model/posts';
import { Posts } from '../../../service/posts';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCard, MatCardTitle, MatCardContent, MatCardActions } from "@angular/material/card";
import { MatAnchor } from "@angular/material/button";
import { MATERIAL_IMPORTS } from '../../../material/material';

@Component({
  selector: 'app-post-details',
  imports: [...MATERIAL_IMPORTS, RouterLink],
  templateUrl: './post-details.html',
  styleUrl: './post-details.scss',
})
export class PostDetails implements OnInit {
  
 post !: Ipost
postId !: string |null
private _postService =inject(Posts)
private _routes = inject(ActivatedRoute)
private _router = inject(Router)

ngOnInit(): void {
    this.postId = this._routes.snapshot.paramMap.get('id');
    if(this.postId){
      this._postService.getPostById(this.postId).subscribe()
    }
  }

  selectedPost = this._postService.selectedPost;

  
    onEditClick() {
  this._router.navigate(['/posts', this.postId, 'edit']);
}
  }


