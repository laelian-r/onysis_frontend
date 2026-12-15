"use client";

import { useEffect, useState } from "react";

type ProgressBarProps = {
	startDate: string | null;
	endDate: string | null;
};

// Convertit une date au format YYYY-MM-DD en date locale, sans tenir compte de l’heure.
function toLocalDay(value: string | null): Date | null {
	if (!value) return null;

	const [year, month, day] = value.slice(0, 10).split("-").map(Number);
	const date = new Date(year, month - 1, day);

	return Number.isNaN(date.getTime()) ? null : date;
}

export default function ProgressBar({ startDate, endDate }: ProgressBarProps) {
	// Stocke la date actuelle pour recalculer l’avancement côté navigateur.
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());

		// Actualise la date toutes les minutes et arrête le minuteur au démontage.
		const interval = window.setInterval(() => setNow(new Date()), 60_000);
		return () => window.clearInterval(interval);
	}, []);

	const start = toLocalDay(startDate);
	const end = toLocalDay(endDate);

	// Convertit une date en numéro de jour, sans effet des changements d’heure.
	const dayNumber = (date: Date) =>
		Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;

	let percentage = 0;

	if (start && end && now) {
		const totalDays = dayNumber(end) - dayNumber(start);
		const elapsedDays = dayNumber(now) - dayNumber(start);

		// Calcule l’avancement en jours, inclut le jour de début et arrondit le résultat.
		percentage =
			totalDays <= 0
				? elapsedDays >= 0
					? 100
					: 0
				: Math.round(
						Math.min(
							100,
							Math.max(0, ((elapsedDays + 1) / (totalDays + 1)) * 100),
						),
					);
	}

	// Assure une largeur visible d’au moins 1 % lorsque l’avancement est positif.
	const visibleWidth = percentage > 0 ? Math.max(1, percentage) : 0;

	return (
		<div className="flex flex-col gap-0">
			<div className="flex items-center justify-between">
				<p className="text-gray-500">Avancement jusqu’à la sortie</p>
				<p className="text-gray-500">{start && end ? `${percentage}%` : "—"}</p>
			</div>

			{/* Barre de fond avec les attributs d’accessibilité du pourcentage. */}
			<div
				role="progressbar"
				aria-valuenow={percentage}
				aria-valuemin={0}
				aria-valuemax={100}
				className="mt-4 h-2.5 w-full rounded-full bg-background"
			>
				{/* La largeur de cette partie représente l’avancement calculé. */}
				<div
					className="h-2.5 rounded-full bg-primary transition-all"
					style={{ width: `${visibleWidth}%` }}
				/>
			</div>
		</div>
	);
}
