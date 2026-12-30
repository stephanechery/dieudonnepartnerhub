import React from "react";
import { ExternalLink, PhoneCall, ShieldAlert } from "lucide-react";

export default function WarningSignsPanel({ warningSigns, translateText: tx = (value) => value }) {
  if (!warningSigns) return null;

  return (
    <section className="lp-safety" aria-labelledby="recovery-signs">
      <h3 id="recovery-signs">{tx("Postpartum warning signs")}</h3>
      <div className="lp-urgent">
        <h4><ShieldAlert aria-hidden="true" size={22} />{tx("Get medical care immediately")}</h4>
        <p>{tx("Any one of these signs needs care now. Do not wait for a callback. In the U.S., call 911 if anyone is in immediate danger.")}</p>
        <ul>{warningSigns.emergency.map((item) => <li key={item}>{tx(item)}</li>)}</ul>
        <p>{tx("These are examples. Tell the care team if she gave birth within the last year.")}</p>
        <a href="https://www.cdc.gov/hearher/maternal-warning-signs/index.html" target="_blank" rel="noopener noreferrer">
          {tx("Full CDC warning signs list (English)")} <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="lp-contact">
        <h4><PhoneCall aria-hidden="true" size={20} />{tx("Contact the care team promptly")}</h4>
        <ul>{warningSigns.callProvider.map((item) => <li key={item}>{tx(item)}</li>)}</ul>
        <p>{tx("If there is also an urgent sign, get medical care immediately.")}</p>
      </div>
    </section>
  );
}
