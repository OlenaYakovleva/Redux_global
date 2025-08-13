import { useDispatch } from "react-redux";
import { Counter } from "./components/Counter";
import { Users } from "./components/Users";
import type { AppDispatch } from "./store/store";
import { increment, incrementByAmount } from "./store/slices/counterslice";
import {useState} from 'react'
 
function App() {
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const dispatch = useDispatch<AppDispatch>();
 
  return (
    <div className="flex flex-col h-screen gap-2 container mx-auto p-6">
      <Users />
      <br />
      <Counter />
      <br />
      <button
        className="bg-blue-500 text-white p-2 rounded"
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment Global Counter
      </button>
      <br />
      <input
        className="p-2 rounded border border-gray-300 mb-2"
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <button className="bg-blue-500 text-white p-2 rounded" onClick={() => {dispatch(incrementByAmount(amount ?? 0));}}>
        Increment Global Counter by amount
      </button>
    </div>
  );
}
 
export default App;