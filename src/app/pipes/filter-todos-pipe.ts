import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../model/todo.type';

@Pipe({
  name: 'filterTodos',
})
export class FilterTodosPipe implements PipeTransform {

  transform(todos: Todo[], searchTrem: string): Todo[] {
    if(!searchTrem){
      return todos;
    }
    const text=searchTrem.toLowerCase();
    return todos.filter((todo)=>{
      return todo.title.toLowerCase().includes(text);
    });
  }

}
