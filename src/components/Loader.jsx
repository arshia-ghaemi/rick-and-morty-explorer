import { LoaderIcon } from "react-hot-toast";

function Loader() {
  return (
    <div
      style={{
        color: "var(--slate-300)",
        textAlign:"center",
        display:"flex",
        justifyContent:"center",
        alignItems:"start",
        marginTop:"3rem",
        gap:"1rem",
        flex:1,
      }}
    >
      <p> Loading Data...</p>
      <LoaderIcon style={{ width: "1.3rem", height: "1.3rem" }} />
    </div>
  );
}

export default Loader;
