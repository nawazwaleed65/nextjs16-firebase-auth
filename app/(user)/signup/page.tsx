'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaAngleLeft } from 'react-icons/fa6';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/Firebase/firebase';

export default function SignUpPage() {
	const router = useRouter();

	const [user, setUser] = useState({
		username: '',
		email: '',
		password: '',
	});

	const [buttonDisabled, setButtonDisabled] = useState(true);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	// Enable button only when all fields are filled
	useEffect(() => {
		if (user.username && user.email && user.password) {
			setButtonDisabled(false);
		} else {
			setButtonDisabled(true);
		}
	}, [user]);

	// 🔥 Firebase Sign Up (Auth only)
	const handleSignup = async () => {
		setLoading(true);
		setError('');

		try {
			await createUserWithEmailAndPassword(
				auth,
				user.email,
				user.password
			);

			router.push('/login'); // redirect after signup
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="py-10 mb-10 text-5xl">
				{loading ? 'Processing...' : 'Free Sign Up'}
				<span className="italic text-sm absolute ml-4 text-green-600">
					for free until November 2025
				</span>
			</h1>

			{error && <p className="text-red-500 mb-4">{error}</p>}

			<input
				className="w-[350px] text-slate-800 p-2 border rounded-lg mb-4"
				type="text"
				placeholder="Your Username..."
				value={user.username}
				onChange={(e) => setUser({ ...user, username: e.target.value })}
			/>

			<input
				className="w-[350px] text-slate-800 p-2 border rounded-lg mb-4"
				type="email"
				placeholder="Your Email..."
				value={user.email}
				onChange={(e) => setUser({ ...user, email: e.target.value })}
			/>

			<input
				className="w-[350px] text-slate-800 p-2 border rounded-lg mb-4"
				type="password"
				placeholder="Your Password..."
				value={user.password}
				onChange={(e) => setUser({ ...user, password: e.target.value })}
			/>

			<button
				onClick={handleSignup}
				disabled={buttonDisabled || loading}
				className={`p-2 border rounded-lg uppercase px-40 py-3 mt-10 font-bold
				${buttonDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
			>
				{loading ? 'Creating Account...' : 'Register My Account Now'}
			</button>

			<Link href="/login">
				<p className="mt-10">
					Do you have a free account already?
					<span className="font-bold text-green-600 ml-2 underline">
						Login to your account
					</span>
				</p>
			</Link>

			<Link href="/">
				<p className="mt-8 opacity-50">
					<FaAngleLeft className="inline mr-1" /> Back to the Homepage
				</p>
			</Link>
		</div>
	);
}
