import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.css']
})
export class RatingComponent {

  @Input() rating:number=0;
  fullStars:number[]=[];
  hasHalfStar:boolean=false;
  emptyStars:number[]=[];


  ngOnChanges(){
    const full=Math.floor(this.rating);
    const half=this.rating % 1>=0.5;
    const empty= 5 - full - (half? 1:0);

    this.fullStars= Array(full).fill(0);
    this.hasHalfStar=half;
    this.emptyStars=Array(empty).fill(0);
  }


}
