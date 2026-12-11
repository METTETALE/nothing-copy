function OwnedBadgeCard({ badge }) {
    return (
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="text-lg font-semibold text-slate-900">{badge.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{badge.conditionDescription}</p>
            <p className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{badge.date}</p>
        </article>
    );
}

export default OwnedBadgeCard;