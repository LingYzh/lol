import { defineStore } from 'pinia'

export const useTodo = defineStore('todo', {
    state: () => ({
        /**@type {{text: string, id: number, isFinished: boolean, date: Date}[]}*/
        todos: [],
        /**@type {'all' | 'finished' | 'unfinished'}*/
        filter: 'all',
        ID: 0
    }),
    getters: {
        finishedTodos(state) {
            return state.todos.filter((todo) => todo.isFinished)
        },
        unfinishedTodos(state) {
            return state.todos.filter((todo) => !todo.isFinished)
        },
        /**
         * @returns {{ text: string, id: number, isFinished: boolean }[]}
         */
        filteredTodos(state) {
            if (this.filter === 'finished') {
                return this.finishedTodos
            } else if (this.filter === 'unfinished') {
                return this.unfinishedTodos
            }
            return this.todos
        },
    },
    actions: {
        addTodo(txt) {
            this.todos.push(
                {
                    text: txt,
                    isFinished: false,
                    id: this.ID++,
                    date: Date.now(),
                }
            )
        }
    }
})
