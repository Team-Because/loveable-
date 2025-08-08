import './framer/styles.css'

import VideoTestimonialCardFramerComponent from './framer/video-testimonial-card'
import StatsFramerComponent from './framer/stats'
import Arrow1FramerComponent from './framer/arrow-1'
import ElementFramerComponent from './framer/element'
import PencilFramerComponent from './framer/pencil'
import Highlight8FramerComponent from './framer/highlight-8'
import Button2FramerComponent from './framer/button-2'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(255,_246, 230)]'>
      <VideoTestimonialCardFramerComponent.Responsive
        background={"rgb(255, 246, 230)"}
        clientName={"Purav Shah"}
        clientDetails={"Parent of Riya Shah"}
      />
      <StatsFramerComponent.Responsive
        title={"Young Learners, Each Known by Name"}
        value={200}
        suffix={"+"}
      />
      <Arrow1FramerComponent.Responsive/>
      <ElementFramerComponent.Responsive/>
      <PencilFramerComponent.Responsive/>
      <Highlight8FramerComponent.Responsive/>
      <Button2FramerComponent.Responsive/>
    </div>
  );
};