import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersState {
  users: User[];

}

const initialState: UsersState = {
  users: [],
};


//creating reducer that take massive of data from api
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    initialUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload; //here we store it to stare.users
    },
  },
});

export const {initialUsers} = usersSlice.actions;

export default usersSlice.reducer;