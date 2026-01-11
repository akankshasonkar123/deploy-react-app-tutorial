import reduxtoolkit from 'redux-toolkit';
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialsStete = [
  { id: nanoid(), title: 'Learn Redux Toolkit', completed: false },
  { id: nanoid(), title: 'Build a Redux App', completed: false },
];

const toDoSlice=CreateSlice({
    name:"todos",
    initialsStete,
    reducers:{
        addTodo:{

            reducer(state,action){
                state.push(action.payLoad)
            }
        },
        removetodo(state,action){ state.toDoSlice=state.toDoSlice.filter(todo=>todo.id!==action.payLoad) }
    }


})
