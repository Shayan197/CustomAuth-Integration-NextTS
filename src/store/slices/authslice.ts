import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthSlice {
    accessToken: string | null;
    // user: any | null;
    Email: string | null;
}

const initialState: AuthSlice = {
    accessToken: null,
    // user: null,
    Email: null,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAccessToken: (state, action: PayloadAction<string | null>) => {
            state.accessToken = action.payload;
        },
        // setUser: (state, action: PayloadAction<any | null>) => {
        //     // state.user = action.payload;
        // },
        logout: (state) => {
            state.accessToken = null;
            // state.user = null;
        },
        Email: (state, action: PayloadAction<string | null>) => {
            state.Email = action.payload;
        },
    },
});

export const { setAccessToken, logout, Email } = authSlice.actions;
// export const { setAccessToken, setUser, logout } = authSlice.actions;
export default authSlice.reducer;
