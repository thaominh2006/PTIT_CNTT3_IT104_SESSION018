import React, {useReducer} from 'react'

export default function Increase() {
    const initialState = {
        count: 0,
    };
    const countReducer = (state: any, action: any) => {
        console.log("action: ", action);
        if(action.type === "INCREASE") {
            return {count : state.count + 1}
        }
        return state
    }
    const [state, dispatch] = useReducer(countReducer, initialState);
    const increase = () => {
        dispatch({type: "INCREASE"})
    }
  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={increase}>Increase</button>
    </div>
  )
}
