import { Directive, inject } from '@angular/core';
import { input } from '@angular/core';
import { effect } from '@angular/core';
import { ElementRef } from '@angular/core';
@Directive({
  selector: '[appHighlightCompletedTodo]',
})
export class HighlightCompletedTodo {
 isCompleted=input(false);
 el=inject(ElementRef);
 stylesEffect=effect(()=>{
    if(this.isCompleted()){
        this.el.nativeElement.style.backgroundColor='#d3f9d8';
        this.el.nativeElement.style.textDecoration='line-through';
        this.el.nativeElement.style.color='#6c757d';
    }else{
        this.el.nativeElement.style.backgroundColor='#fff';
        this.el.nativeElement.style.textDecoration='none';
        this.el.nativeElement.style.color='#000';
    }
 });
  

}
