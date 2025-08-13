import type { Root } from "react-dom/client";
import { useSelector } from "react-redux";
import type { AppDispatch, RootStateApp } from "../store/store";
import { useDispatch } from "react-redux";
import { increment, decrement, incrementByAmount } from "../store/slices/counterslice";

export const Counter = () => {

  const count = useSelector((state: RootStateApp) => state.counter.value); //local state

  const dispatch = useDispatch<AppDispatch>(); //change state


  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-2">Counter {count}</h1>

      <div className="flex gap-2">
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={() => {
            dispatch(increment());
          }}
        >
          Increment
        </button>
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={() => {dispatch(decrement());}} //action
        >
          Decrement
        </button>
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={() => {
            dispatch(incrementByAmount(200));
          }}
        >
          Increment By Amount
        </button>
      </div>
    </div>
  );
};
