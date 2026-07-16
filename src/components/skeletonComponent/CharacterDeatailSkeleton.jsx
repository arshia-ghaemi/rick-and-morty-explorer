import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function CharacterDetailSkeleton() {
  return (
    <div className="skeleton-wrapper">
      {/* Character Card */}
      <div className="detail-skeleton">
        <Skeleton className="detail-skeleton__img" width={310} height={260} />

        <div className="detail-skeleton__info">
          <Skeleton width={220} height={34} />

          <Skeleton width={120} height={18} />

          <div className="location-skeleton">
            <Skeleton width={150} height={18} />
            <Skeleton width={200} height={22} />
          </div>

          <Skeleton width={170} height={44} style={{marginTop:7}} borderRadius={999} />
        </div>
      </div>

      {/* Episodes */}
      <div className="episode-skeleton">
        <Skeleton width={230} height={34} />

        <div className="episode-skeleton__list">
          {[...Array(5)].map((_, index) => (
            <div className="episode-item-skeleton" key={index}>
              <Skeleton width={330} height={15} />

              <Skeleton width={145} height={20} borderRadius={999} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CharacterDetailSkeleton;
