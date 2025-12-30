'use client';

import Link from 'next/link';

export default function Home() {

	return (
		<div className="h-screen flex flex-col justify-center items-center text-center">
			<h1 className="text-7xl break-words font-bold">
				NextJS 16
				<span className="text-4xl text-slate-400 ml-4">Conference</span>
			</h1>

			<h3 className="my-10 text-2xl font-bold">
				Boston, December 2025
			</h3>

				<Link href="/signup">
					<button className="bg-green-600 px-20 py-5 rounded-full font-bold text-2xl hover:opacity-80">
						Count me in
					</button>
				</Link>
			
		</div>
	);
}
