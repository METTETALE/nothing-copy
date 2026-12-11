function NotOwnedBadgeCard({ badge }) {
    return (
        <article className="rounded-xl border border-slate-200 bg-slate-100 p-5 shadow-sm grayscale opacity-60 transition-shadow hover:shadow-md">
            <h3 className="text-lg font-semibold text-slate-500">Non Débloqué</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{badge.conditionDescription}</p>
        </article>
    );
}

export default NotOwnedBadgeCard;