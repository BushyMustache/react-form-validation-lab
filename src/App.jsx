import { useState } from "react";

import RequestForm from "./components/RequestForm.jsx";
import Confirmation from "./components/Confirmation.jsx";

function App() {
  const [appointment, setAppointment] = useState(null);

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Riverside Vets</h1>
        <p className="header-sub">Request an appointment</p>
      </header>
      <main className="workspace">
        <RequestForm onSent={setAppointment} />
        <Confirmation appointment={appointment} />
      </main>
    </div>
  );
}

export default App;
