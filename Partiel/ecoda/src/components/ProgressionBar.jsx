function ProgressionBar({ progress }) {
    return (
        <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm">
                <strong className="font-medium text-slate-700">Progression</strong>
                <span className="font-bold tabular-nums text-emerald-800">{progress}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-emerald-100" role="progressbar" aria-label="Goal progression" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress ?? 0}>
                <div className="h-full rounded-full bg-emerald-600 transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, Number(progress) || 0))}%` }} />
            </div>
        </div>
    )
}

export default ProgressionBar;