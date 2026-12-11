function DifficultySelect({ difficulty, setDifficulty }) {

    return (
        <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
            className="w-full max-w-[360px] cursor-pointer rounded-[10px] border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-800 shadow-[0_2px_6px_rgba(15,23,42,0.08)] outline-none">
            <option value="">Sélectionnez une difficulté</option>
            <option value="facile">facile</option>
            <option value="moyen">moyen</option>
            <option value="ambitieux">ambitieux</option>
        </select>
    );
}

export default DifficultySelect;