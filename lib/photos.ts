/**
 * Every published photo of Nfor, with its intrinsic size and a focal point
 * (CSS object-position) chosen by looking at the picture, so that any crop
 * the layout applies keeps his face whole. Alt text and captions live in
 * messages/{en,fr}.json under `photos.<key>`.
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  /** CSS object-position, e.g. "50% 20%". */
  position: string;
}

export const photos = {
  portraitDesk: { src: '/images/me/portrait-desk.jpg', width: 1280, height: 1600, position: '45% 20%' },
  graduationPortrait: { src: '/images/me/graduation-portrait.jpg', width: 768, height: 960, position: '50% 12%' },
  portraitListening: { src: '/images/me/portrait-listening.jpg', width: 1280, height: 1600, position: '45% 15%' },
  portraitSeated: { src: '/images/me/portrait-seated.jpg', width: 1280, height: 1600, position: '50% 12%' },
  portraitSmiling: { src: '/images/me/portrait-smiling.jpg', width: 1280, height: 1600, position: '55% 15%' },
  panelDiscussion: { src: '/images/me/panel-discussion.jpg', width: 1280, height: 1435, position: '70% 25%' },
  speakingMicrophone: { src: '/images/me/speaking-microphone.jpg', width: 1280, height: 1600, position: '55% 18%' },
  speakingAudience: { src: '/images/me/speaking-audience.jpg', width: 1600, height: 1067, position: '78% 30%' },
  graduationMtech: { src: '/images/me/graduation-mtech.jpg', width: 810, height: 1080, position: '50% 8%' },
  odcEngageForChange: { src: '/images/me/odc-engage-for-change.jpg', width: 1600, height: 1067, position: '30% 30%' },
  odcClubTeam: { src: '/images/me/odc-club-team.jpg', width: 1600, height: 1067, position: '50% 45%' },
  odcCohort: { src: '/images/me/odc-cohort.jpg', width: 1600, height: 1067, position: '50% 40%' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
