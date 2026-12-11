import BadgesList from "../components/Lists/Badges";

function Badges({ profileId }) {
    return (
        <section className="flex flex-col justify-center items-center pt-8">
            <h1 className="text-2xl font-bold mb-4">Badges</h1>
            <BadgesList profileId={profileId} />
        </section>
    );
}

export default Badges;