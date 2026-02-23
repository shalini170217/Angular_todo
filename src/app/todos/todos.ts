import { Component ,inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { NgIf } from '@angular/common';
import { TodoItem } from '../components/todo-item/todo-item';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';
@Component({
  selector: 'app-todos',
  imports: [NgIf,TodoItem,FormsModule,FilterTodosPipe],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit{
  todoSerivce=inject(TodosService);
  todoItems=signal<Array<Todo>>([]);
  searchTrem=signal('');
  ngOnInit(): void {
     this.todoSerivce
     .getTodosFromApi()
     .pipe(
      catchError((err)=>{
        console.log('error occured while fetching todos',err);
        throw err;
      }
     ))
     .subscribe((todos)=>{
      this.todoItems.set(todos);
     });  
  }
  updateTodoItem(updatedTodo:Todo){
    this.todoItems.update((todos)=>{
      return todos.map((todo)=>{
        if(todo.id===updatedTodo.id){
          return{
            ...todo,
            completed:!todo.completed
          }
        }
        return todo;
      })
    });
  }
}
