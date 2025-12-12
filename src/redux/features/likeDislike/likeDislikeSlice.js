import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    likes : 0,
    dislikes : 0
}

export const likeDislikeSlice = createSlice({
    name:"likeDislike",
    initialState,
    reducers:{
        increaseLikes: (state) => {
            state.likes += 1;
        },
        increaseDislikes: (state) => {
            state.dislikes += 1;
        },
        reset: (state) => {
            state.likes = 0,
            state.dislikes = 0
        }

    }
})

export const {increaseLikes,increaseDislikes,reset} = likeDislikeSlice.actions;

export default likeDislikeSlice.reducer;