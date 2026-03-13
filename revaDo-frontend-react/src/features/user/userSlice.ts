import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserDetails } from "../../data/UserDetails";

interface UserState {
    userDetails: UserDetails | null;
    isAuthenticated: boolean;
}

const initialState: UserState = {
    userDetails: null,
    isAuthenticated: false
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUserDetails: (state, action: PayloadAction<UserDetails>) => {
            state.userDetails = action.payload;
            state.isAuthenticated = true;
        },
        clearUserDetails: (state) => {
            state.userDetails = null;
            state.isAuthenticated = false;
        },

        updateUserRole: (state, action: PayloadAction<string>) => {
            if (state.userDetails) {
                state.userDetails.role = action.payload;
            }
        }
    }
});

export const { setUserDetails, clearUserDetails, updateUserRole } = userSlice.actions;
export default userSlice.reducer;