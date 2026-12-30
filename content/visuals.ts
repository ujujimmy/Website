/**
 * Rendered artwork, generated in Higgsfield.
 *
 * Stills go through next/image, so visitors get a resized AVIF/WebP from this
 * site's own domain. The two hero loops are compressed MP4s streamed from the
 * Higgsfield CDN. To self-host them, drop the files in /public and change the
 * URLs here; nothing else refers to them.
 */
const RENDERS =
  "https://d8j0ntlcm91z4.cloudfront.net/user_3HKIFiYRhX3wvrkyQEE60I0Okvt/";
const LOOPS =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_3HKIFiYRhX3wvrkyQEE60I0Okvt/";

export const heroVisual = {
  still: `${RENDERS}hf_20261230_065251_21dc0758-aefd-48c2-a605-ca6aff6affca.23416e86e5470890f406b5e1a71c84bcda314ed0f5c0ff56c5adf76ea48fb593.png`,
  loop: `${LOOPS}87e56f4b-6ffb-49fa-ab0a-7ab9a71a98ba.mp4`,
  loopMobile: `${LOOPS}8a041775-9fc4-48c6-9353-578bea2c7f92.mp4`,
};

export type ServiceVisual = { src: string; alt: string };

/** Services without an entry simply render without artwork. */
export const serviceVisuals: Record<string, ServiceVisual | undefined> = {
  "google-reviews": {
    src: `${RENDERS}hf_20261230_065432_e12ea67f-86e1-4958-a486-e736691ee04d.e092565cff3c8cf140aa362b975fd6a57f3c795582cc7e207313d32871f35a5f.png`,
    alt: "A phone with three five-star review cards floating out of its screen",
  },
  "web-design": {
    src: `${RENDERS}hf_20261230_065434_29f7c734-0525-45a6-aaf4-ef6a70b1c57d.1f9bd3bcbb997ea401022459a9c0066a303c3d74484ae7c77454eaa08bf3e92a.png`,
    alt: "A glass website layout on desktop and phone, with one glowing button",
  },
};
