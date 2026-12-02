import Link from "next/link";
import ShinyText from "@/components/reactbits/ShinyText/ShinyText";

/** The strip above the header. The beta is closed: people apply and get an invite. */
export function Announce() {
  return (
    <div className="announce">
      <Link href="#early">
        Closed beta · Invites going out now
        <span className="announce-more"> · Source-available · Runs on your own computer, or on a server you own</span>{" "}
        <b>
          <ShinyText text="Join the beta" color="#3d24c4" shineColor="#a493ff" speed={3} />
        </b>
      </Link>
    </div>
  );
}
