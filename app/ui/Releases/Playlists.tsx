"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

type Playlist = {
	id: number;
	title: string;
	plateform: {
		id: number;
		logo_url: string;
		plateform: string;
		hexa_color?: string | null;
	};
	link: string;
	createur: string;
	audience: number;
	image: string;
};

export default function Playlists() {
	const [playlists, setPlaylists] = useState<Playlist[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		api
			.get<Playlist[]>("/playlists")
			.then((res) => setPlaylists(res.data))
			.finally(() => setLoading(false));
	}, []);

	return (
		<section className="bg-white p-4 rounded-lg w-full flex flex-col gap-2">
			<h2 className="text-lg font-bold">Playlists</h2>

			<div className="flex flex-col gap-4">
				{loading ? (
					<p className="text-gray-500">Chargement des playlists…</p>
				) : playlists.length === 0 ? (
					<p className="text-gray-500">Aucune playlist disponible.</p>
				) : (
					playlists.map((playlist) => (
						<article key={playlist.id} className="flex gap-4 items-center">
							<img
								src={playlist.image}
								alt={playlist.title}
								className="w-30 h-30 object-cover rounded-md"
							/>
							<div key={playlist.id} className="flex flex-col gap-1">
								<a
									href={playlist.link}
									target="_blank"
									rel="noopener noreferrer"
									className="font-bold underline"
								>
									{playlist.title}
								</a>
								<div className="flex gap-2 items-center">
									<img
										src={playlist.plateform.logo_url}
										alt={playlist.plateform.plateform}
										className="h-4"
									/>
									<p
										style={{
											color: playlist.plateform.hexa_color ?? undefined,
										}}
									>
										{playlist.plateform.plateform}
									</p>
								</div>
								<p className="text-sm text-gray-600">Par {playlist.createur}</p>
								<p className="text-sm text-gray-600">
									{playlist.audience.toLocaleString()} auditeurs
								</p>
							</div>
						</article>
					))
				)}
			</div>
		</section>
	);
}
