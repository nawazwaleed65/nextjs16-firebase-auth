'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaAngleLeft } from 'react-icons/fa6';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/Firebase/firebase';

export default function LoginPage() {
	const router = useRouter();

	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleLogin = async () => {
		setLoading(true);
		setError('');

		try {
			await signInWithEmailAndPassword(auth, email, password);
			router.push('/'); // redirect after login
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="py-10 mb-10 text-5xl">
				{loading ? 'Logging in...' : 'Login'}
			</h1>

			{error && <p className="text-red-500 mb-4">{error}</p>}

			<input
				className="w-[350px] p-2 border rounded-lg mb-4"
				type="email"
				placeholder="Your Email..."
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>

			<input
				className="w-[350px] p-2 border rounded-lg mb-4"
				type="password"
				placeholder="Your Password..."
				value={password}
				onChange={(e) => setPassword(e.target.value)}
			/>

			<button
				onClick={handleLogin}
				disabled={loading}
				className="p-2 border rounded-lg uppercase px-40 py-3 mt-6 font-bold"
			>
				{loading ? 'Please wait...' : 'Login'}
			</button>

			<Link href="/signup">
				<p className="mt-10">
					Don’t have an account?
					<span className="font-bold text-green-600 ml-2 underline">
						Create one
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
