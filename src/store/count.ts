
import { defineStore } from "pinia";


export const userCounter = defineStore('count',
    {
    //state
        state: () => ({count: 0}),
    //getter
    getters:{
        doubleValue: (state) => state.count*2
    },
    actions: {
        increase():void{
            this.count++
        },
        decrease():void{
            if(this.count>0){
                this.count--
            }
        }
    }
    //action
}
)