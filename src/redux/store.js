import { configureStore } from '@reduxjs/toolkit'
import profileReducer from './ProfileSlice'

const STORAGE_KEY = 'profileState'

export const store = configureStore({
	reducer: {
		profileSlice: profileReducer,
	},
})

store.subscribe(() => {
	const state = store.getState().profileSlice
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
})
