import { LABELS } from "../data/species.js";

function formatDay(day) {
  return new Date(day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Confirmation({ appointment }) {
  if (!appointment) {
    return (
      <section className="panel">
        <h2 className="panel-title">Your request</h2>
        <p className="empty">No request sent yet.</p>
      </section>
    );
  }

  const animal =
    appointment.species === "other" ? appointment.otherSpecies : LABELS[appointment.species];

  return (
    <section className="panel">
      <h2 className="panel-title">Your request</h2>
      <div className="confirmation">
        <p className="confirmation-id">Request {appointment.id} received</p>
        <dl className="details">
          <dt>Pet</dt>
          <dd>
            {appointment.petName} ({animal}, {appointment.weightKg} kg)
          </dd>
          <dt>Day</dt>
          <dd>{formatDay(appointment.day)}</dd>
          <dt>Phone</dt>
          <dd>{appointment.phone}</dd>
          <dt>Reason</dt>
          <dd>{appointment.reason}</dd>
        </dl>
        <p className="confirmation-note">We will call you to confirm a time.</p>
      </div>
    </section>
  );
}

export default Confirmation;
