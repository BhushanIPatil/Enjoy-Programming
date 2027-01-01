import React from 'react';
import { Composition } from 'remotion';
import { GooglePayVideo } from '../videos/how-google-pay-transfers-money-in-seconds/Video';
import timeline from '../videos/how-google-pay-transfers-money-in-seconds/timeline.json';
import {ThinkLikeAKid,settings} from '../videos/think-like-a-kid/long-form-video/Video';
import {SubscribeOutro} from '../videos/think-like-a-kid/long-form-video/subscribe-outro/Video';
import {outroSettings} from '../videos/think-like-a-kid/long-form-video/subscribe-outro/timeline';
import {BloodPart01} from '../videos/blood-programming-course/long-form-video/parts/part-01/Video';
import {part01Settings} from '../videos/blood-programming-course/long-form-video/parts/part-01/timeline';
export const StudioRoot: React.FC = () => <>
  <Composition id="GooglePayExplained" component={GooglePayVideo} width={timeline.width} height={timeline.height} fps={timeline.fps} durationInFrames={timeline.durationInFrames}/>
  <Composition id="ThinkLikeAKid" component={ThinkLikeAKid} {...settings}/>
  <Composition id="SubscribeOutro" component={SubscribeOutro} {...outroSettings}/>
  <Composition id="BloodPart01" component={BloodPart01} {...part01Settings}/>
</>;

