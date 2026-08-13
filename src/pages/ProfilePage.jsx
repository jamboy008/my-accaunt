import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import EditModal from '../components/EditModal'

const fields = [
	{ field: 'ism', label: 'Ism' },
	{ field: 'familiya', label: 'Familiya' },
	{ field: 'username', label: 'Username', prefix: '@' },
	{ field: 'phoneNumber', label: 'Telefon raqam' },
	{ field: 'email', label: 'Email' },
	{ field: 'bio', label: 'Bio' },
]

function ProfilePage() {
	const user = useSelector(state => state.profileSlice)
	const [activeModal, setActiveModal] = useState(null)

	return (
		<div className='min-h-screen bg-[#0e1621] text-white flex justify-center py-10 px-4'>
			<div className='w-full max-w-md'>
				<div className='flex flex-col items-center'>
					<button
						onClick={() =>
							setActiveModal({
								field: 'avatar',
								label: 'Rasm',
								type: 'avatar',
								value: user.avatar,
							})
						}
						className='relative'
					>
						<div className='w-28 h-28 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center text-3xl font-bold'>
							{user.avatar ? (
								<img
									src={user.avatar}
									alt='avatar'
									className='w-full h-full object-cover'
								/>
							) : (
								<span>{user.ism?.[0]}</span>
							)}
						</div>
						<span className='absolute bottom-0 right-0 bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-sm'>
							📷
						</span>
					</button>

					<h2 className='mt-4 text-xl font-semibold'>
						{user.ism} {user.familiya}
					</h2>
					<p className='text-gray-400 text-sm'>@{user.username}</p>

					<div className='flex gap-8 mt-4'>
						<div className='text-center'>
							<p className='font-bold'>{user.followers}</p>
							<p className='text-gray-400 text-xs'>Obunachilar</p>
						</div>
						<div className='text-center'>
							<p className='font-bold'>{user.following}</p>
							<p className='text-gray-400 text-xs'>Obunalar</p>
						</div>
					</div>
				</div>

				<div className='mt-8 bg-[#17212b] rounded-xl divide-y divide-gray-700'>
					{fields.map(({ field, label, prefix }) => (
						<button
							key={field}
							onClick={() =>
								setActiveModal({
									field,
									label,
									type: 'text',
									value: user[field],
								})
							}
							className='w-full text-left px-4 py-3 hover:bg-[#1c2733] transition'
						>
							<p className='text-xs text-gray-400 mb-1'>{label}</p>
							<p>
								{prefix}
								{user[field] || '—'}
							</p>
						</button>
					))}
				</div>
			</div>

			{activeModal && (
				<EditModal
					field={activeModal.field}
					label={activeModal.label}
					value={activeModal.value}
					type={activeModal.type}
					onClose={() => setActiveModal(null)}
				/>
			)}
		</div>
	)
}

export default ProfilePage
