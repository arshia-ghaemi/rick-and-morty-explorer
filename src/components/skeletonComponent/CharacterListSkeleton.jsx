import Skeleton from "react-loading-skeleton";

function CharacterListSkeleton({characterLength}) {
  return (
    <div className="characters-list">
      {Array.from({ length: characterLength }).map((_, i) => (
        <CharacterItem key={i} />
      ))}
    </div>
  );
}
function CharacterItem(){
  return(
      <div className="list__item" style={{height:90 , width:412.8}}>
        <Skeleton
         width={64}
         height={64}
          style={{
            gridColumn: 1 / 3,
            gridRow: 1 / 3,
            width: 40,
            height: 40,
            borderRadius: 10,
          }}
        />
        <h3 style={{paddingTop:8}} >
          <Skeleton height={15}  />
          <Skeleton height={8} />
        </h3>

        <div style={{display:"flex" , justifyContent:"center" , alignItems:"center"}}>
          <Skeleton width={26} height={26} circle={true}  />
        </div>
      </div>
  )
}

export default CharacterListSkeleton;
