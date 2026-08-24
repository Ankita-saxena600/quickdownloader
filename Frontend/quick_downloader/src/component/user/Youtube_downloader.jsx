import UserHeader from "./UserHeader"
const Youtube_downloader=()=>
{
    return(
        <>
        <UserHeader/>
        <div className="youtube-container">

<h2 style={{textAlign:"center", marginTop:"60px"}}> Youtube_downloader</h2>
<label>Link</label>
<input type="text" placeholder="paste your link"/>
<button type="submit"> Download</button>

        </div>
        </>
    )
}
export default Youtube_downloader