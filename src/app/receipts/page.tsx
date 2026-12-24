import { ViewShell } from "@/components/view/ViewShell";
import shell from "@/components/view/view.module.css";
import { claims } from "@/content/profile";
import { share } from "@/content/share";
import { sofia, sofiaCondensed, sometype } from "../fonts";
import { ClaimPicker } from "./ClaimPicker";
import styles from "./receipts.module.css";

export const metadata = share(
  "Results and the numbers behind them",
  "App size from 130 MB to 40 MB, load time from 15 seconds to 1, features in 3 days instead of 2 weeks. See which part was mine.",
  "/receipts"
);

export default function ReceiptsView() {
  return (
    <ViewShell
      view="/receipts"
      className={`${sofia.className} ${sofia.variable} ${sofiaCondensed.variable} ${sometype.variable} ${styles.view}`}
      ask="Have a role or a project in mind?"
    >
      <section id="work" className={shell.wrap}>
        <ClaimPicker>
          <h1>{claims.length} claims, and my part in each.</h1>
          <p>
            At Juspay I build the app people use to claim expenses, so it seemed
            fair to hold my own work to the same standard. Pick a claim.
          </p>
        </ClaimPicker>
      </section>
    </ViewShell>
  );
}
