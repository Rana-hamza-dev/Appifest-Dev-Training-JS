import ProfileHeader from './ProfileHeader.jsx'
import ProfileStats from './ProfileStats.jsx'
import ProfileActions from './ProfileActions.jsx'
import ProfileBio from './ProfileBio.jsx'

function ProfileCard(){
    return(
        <div>
            <ProfileHeader/>
            <ProfileActions/>
            <ProfileBio/>
            <ProfileStats/>
        </div>

    );
}
export default ProfileCard;