The current implementation done here is absolute rubbish. It pains me to know that I have data, but an AI agent like you is refusing to structure it well.

To begin with, I don't want anything gradient in this website. I want something simple. I will prefer a white theme as background and then maybe blue or black for text colors. (Very simple).

SEO should be handled from the server-side using export const

```
import {Medata} from 'next';

metadata: Metadata = {...}

```

And the page should be clean as possible. Every logic and Jsx should be moved to the screens. Create a screens directory where we will have all of this, and it shall be imported to the page

In the page, we should Just have return <HomeScreen /> for example alongside the SEO declaration

Every text on this website include the SEO data should be translated using i18n for react and next (you should know how to do this). Create two JSON files (en.json and fr.json) and put every text inside and call the t function and pass the translation key (as you know).

Rebrand this website to look good, simple and professional.

On a page like the home page, my photo should appear just once since it is just one photo of me on this website (nde_in_office)

At the post sections, this should be very professional. Beginning with the cards displayed on pages like home, the image you should use as cover (if necessary should be something that fits well). Currently, some part of the images are hidding, and then you just picked even images that are not related and put there (very bad).

Every media should be embeded in this website and should be viewd from it. Eg, use react-pdf for pdf,... the current video player doesn't display any video, though it seems like the video is playing. For posts that have many media (images,video(s)), you can use something like a group/gallery to display them. The aim is to make each post professional.

Please take your time and do something nice


CRTV Interview on LinkedIn:

1. Link to post:
https://www.linkedin.com/posts/nfor-nde_softwareengineering-startups-edtech-ugcPost-7495431684885233664-y0uZ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADWiMJ4BlP3c9TGn1v3PIuxcZabHu2RX2Q8

2. Link to embed video:
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7495431684885233664?compact=1" height="399" width="504" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>