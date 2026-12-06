import { useState } from "react";

// The form AddSpacePage and EditSpacePage share.
// initial: the space's current values (empty when adding)
// onSave: what to do with the values when the form is sent
function SpaceForm({ title, initial, buttonText, onSave }) {
  // One piece of state per input
  const [spaceNumber, setSpaceNumber] = useState(initial.spaceNumber);
  const [location, setLocation] = useState(initial.location);
  const [status, setStatus] = useState(initial.status);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    try {
      await onSave({ spaceNumber: spaceNumber, location: location, status: status });
    } catch (err) {
      setError(err.message); // e.g. "Space A1 already exists"
    }
  }

  return (
    <form className="page form" onSubmit={handleSubmit}>
      <h2>{title}</h2>
      {error && <p className="error">{error}</p>}
      <label>
        Space number
        <input value={spaceNumber} required placeholder="e.g. A12"
          onChange={(e) => setSpaceNumber(e.target.value)} />
      </label>
      <label>
        Location
        <input value={location} required placeholder="e.g. Gate 3"
          onChange={(e) => setLocation(e.target.value)} />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="active">Active (can be reserved)</option>
          <option value="inactive">Inactive (closed)</option>
        </select>
      </label>
      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default SpaceForm;
