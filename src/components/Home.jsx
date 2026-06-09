import ChooseUs from '../pages/ChooseUs';
import GrowthCTA from '../pages/GrowthCta';
import HeroSection from '../pages/HeroSection'
import Methodology from '../pages/Methodology';
import Solutions from '../pages/Solutions';
import TrustedBy from '../pages/TrustedBy';
import UpcomingEvents from '../pages/UpcomingEvent';
function Home(){
    return(
       <div>
        <HeroSection/>
        <ChooseUs/>
       <Solutions/>
          <Methodology/>
        <GrowthCTA/>
        <UpcomingEvents/>
        <TrustedBy/>
       </div>
 )
}
export default Home;