import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootStateApp, AppDispatch } from "../store/store";
import { initialUsers } from "../store/slices/usersSlice";



export interface User {
  id: number;
  name: string;
  email: string;
}

export const Users= () => {
//to take data from store
  const users = useSelector ((state: RootStateApp) => state.users.users);
const dispatch = useDispatch<AppDispatch>();

const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  const fetchUsers = async () => {
    setIsLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      dispatch(initialUsers(data));
      setIsLoading(false);
    };
    fetchUsers();

} , [dispatch]);


  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {isLoading ? (<p>Loading...</p>) : (
        users.map((user) => (
          <div
            key={user.id}
            className="flex flex-col items-center justify-center gap-2 border border-gray-300 p-2 rounded"
          >
            <p>{user.name}</p>
            <p>{user.email}</p>
          </div>
        ))
      )}
    </div>
  );
};
