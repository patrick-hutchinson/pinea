import { downloadEvent } from "@/helpers/downloadEvent";
import { translate } from "@/helpers/translate";

import AddButton from "@/components/Buttons/AddButton";
import ShareButton from "@/components/Buttons/ShareButton";

import { usePathname } from "@/context/RouteContext";

import styles from "../Calendar.module.css";

const ShareEvent = ({ event, url }) => {
  const translatedTitle = translate(event.title);
  const translatedArtist = translate(event.artist);
  const pathname = usePathname() || "";
  // Past PINEA events aren't on the calendar anymore, so link to their anchor on this page instead.
  const shareUrl = pathname.includes("/pinea-events") ? `/pinea-events#${event._id}` : url;

  return (
    <div style={{ display: "flex", gap: "3px" }} className={styles.shareIcons}>
      <AddButton className={styles.addButton} onClick={() => downloadEvent(event, translatedArtist, translatedTitle)} />
      <ShareButton url={shareUrl} />
    </div>
  );
};

export default ShareEvent;
