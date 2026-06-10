import GrowthCTA from '../pages/GrowthCta';
import HeroSection from '../pages/HeroSection'
import ClientTrustUs from '../pages/ClientTrustUs'
import Methodology from '../pages/Methodology';
import Solutions from '../pages/Solutions';
import TrustedBy from '../pages/TrustedBy';
import UpcomingEvents from '../pages/UpcomingEvent';
function Home(){
    return(
       <div>
        <HeroSection/>
        <ClientTrustUs/>
       <Solutions/>
          <Methodology/>
        <GrowthCTA/>
        <UpcomingEvents/>
        <TrustedBy/>
       </div>
 )
}
export default Home;