import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'profileState'

const loadState = () => {
	try {
		const saved = localStorage.getItem(STORAGE_KEY)
		return saved ? JSON.parse(saved) : null
	} catch {
		return null
	}
}

const defaultState = {
	id: 1,
	isLogin: false,
	email: 'jamshidbekmadaminjonov58@gmail.com',
	phoneNumber: '+998 94 945 24 09',
	ism: 'Jamshidbek',
	familiya: 'Madaminjonov',
	username: 'jambo_y08',
	bio: 'JavaScript | React dev',
	avatar: '',
	role: 'student',
	followers: "1M",
	following: 0,
}

const initialState = loadState() || defaultState

export const profileSlice = createSlice({
	name: 'profileSlice',
	initialState,
	reducers: {
		updateField: (state, action) => {
			const { field, value } = action.payload
			state[field] = value
		},
		setAvatar: (state, action) => {
			state.avatar = action.payload
		},
	},
})

export const { updateField, setAvatar } = profileSlice.actions

export default profileSlice.reducer
