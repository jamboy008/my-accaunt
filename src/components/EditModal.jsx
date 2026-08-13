import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateField, setAvatar } from '../redux/ProfileSlice'

function EditModal({ field, label, value, type, onClose }) {
	const dispatch = useDispatch()
	const [inputValue, setInputValue] = useState(value)
	const [preview, setPreview] = useState(value)

	const handleFileChange = e => {
		const file = e.target.files[0]
		if (!file) return
		const reader = new FileReader()
		reader.onloadend = () => setPreview(reader.result)
		reader.readAsDataURL(file)
	}

	const handleSave = () => {
		if (type === 'avatar') {
			dispatch(setAvatar(preview))
		} else {
			dispatch(updateField({ field, value: inputValue }))
		}
		onClose()
	}

	return (
		<div className='fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4'>
			<div className='bg-[#17212b] w-full max-w-sm rounded-2xl p-6 text-white'>
				<h3 className='text-lg font-semibold mb-4'>{label}ni tahrirlash</h3>

				{type === 'avatar' ? (
					<div className='flex flex-col items-center gap-4'>
						<div className='w-28 h-28 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center'>
							{preview ? (
								<img
									src={preview}
									alt='avatar'
									className='w-full h-full object-cover'
								/>
							) : (
								<span className='text-3xl'>+</span>
							)}
						</div>
						<label className='bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg cursor-pointer text-sm'>
							Rasm tanlash
							<input
								type='file'
								accept='image/*'
								onChange={handleFileChange}
								className='hidden'
							/>
						</label>
					</div>
				) : (
					<input
						type='text'
						value={inputValue}
						onChange={e => setInputValue(e.target.value)}
						autoFocus
						className='w-full bg-[#0e1621] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
					/>
				)}

				<div className='flex gap-3 mt-6'>
					<button
						onClick={onClose}
						className='flex-1 bg-gray-700 hover:bg-gray-600 transition py-2.5 rounded-lg font-medium'
					>
						Bekor qilish
					</button>
					<button
						onClick={handleSave}
						className='flex-1 bg-blue-600 hover:bg-blue-700 transition py-2.5 rounded-lg font-medium'
					>
						Saqlash
					</button>
				</div>
			</div>
		</div>
	)
}

export default EditModal
