import useApi from "../../hooks/useApi";
import OwnedBadgeCard from "../Cards/OwnedBadgeCard";
import NotOwnedBadgeCard from "../Cards/NotOwnedBadgeCard";

function BadgesList({ profileId }) {
    const { data: badges } = useApi(`http://localhost:3001/badges`);
    let { data: OwnedBadges } = useApi(`http://localhost:3001/userBadges?userId=${profileId}`);

    let OwnedBadgesIds = OwnedBadges.map((owned) => owned.badgeId)

    badges.map((badge) => {
        if (OwnedBadgesIds.includes(Number(badge.id))) {
            badge.owned = true;
            badge.date = OwnedBadges.find((owned) => owned.badgeId === Number(badge.id))?.unlockedAt;
        } else {
            badge.owned = false;
        }
    });



    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {badges?.map((badge) => {
                if (badge.owned) {
                    return <OwnedBadgeCard key={badge.id} badge={badge} />;
                }
                else {
                    return <NotOwnedBadgeCard key={badge.id} badge={badge} />;
                }
            })}
        </div>
    );
}

export default BadgesList;