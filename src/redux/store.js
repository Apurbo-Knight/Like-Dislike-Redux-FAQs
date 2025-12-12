import { configureStore } from '@reduxjs/toolkit'

import likeDislikeReducer from "../redux/features/likeDislike/likeDislikeSlice"

const store = configureStore({
  reducer: {
    likeDislike: likeDislikeReducer
  }
})

export default store;