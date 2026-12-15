import { translate } from "@/helpers/translate";

import styles from "../Calendar.module.css";

import { useContext } from "react";
import { StateContext } from "@/context/StateContext";

import ShareEvent from "./ShareEvent";

// Defined outside Location: an inline component gets a new identity on every render, so React
// remounted the link next to the address text. iOS turns addresses into links of its own, and
// that remount then crashed with NotFoundError (insertBefore) when the gallery opened.
const Museum = ({ event }) => {
  const museum = translate(event.location?.museum);

  return event.location?.url ? (
    <a href={event.location.url} target="_blank">
      {museum}
    </a>
  ) : (
    <span>{museum}</span>
  );
};

const Location = ({ event }) => {
  const { isMobile } = useContext(StateContext);
  const street = event.location?.street;
  const city = translate(event.location?.city);

  return (
    <div style={{ display: "flex", justifyContent: "space-between", zIndex: 2 }} className={styles.location}>
      <div>
        <Museum event={event} />
        <span>{`${street ? `, ${street}` : ""}, ${city}`}</span>
        <span style={{ position: "relative", top: "1px" }}></span>
      </div>

      {!isMobile && <ShareEvent event={event} url={`/calendar#${event._id}`} />}
    </div>
  );
};

export default Location;
