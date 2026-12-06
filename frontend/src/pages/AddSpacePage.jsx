import { useState } from "react";
import { Link } from "react-router";
import SpaceForm from "../components/SpaceForm.jsx";
import { createSpace } from "../api/parkingSpaces.js";

// Use case 2: an administrator adds a parking space
function AddSpacePage() {
  const [added, setAdded] = useState(null); // the space the API just saved
  const [formKey, setFormKey] = useState(0);

  async function addSpace(space) {
    // The API saves it, and sends it back with its _id.
    // If it fails, it throws, and SpaceForm shows the message.
    const saved = await createSpace(space);
    setAdded(saved);
    // A new key gives a new, empty form for the next space
    setFormKey(formKey + 1);
  }

  return (
    <>
      {added && (
        <p className="success">
          Space {added.spaceNumber} ({added.location}) was added. <Link to="/spaces">See all spaces</Link>
        </p>
      )}
      <SpaceForm
        key={formKey}
        title="Add a parking space"
        initial={{ spaceNumber: "", location: "", status: "active" }}
        buttonText="Add space"
        onSave={addSpace}
      />
    </>
  );
}

export default AddSpacePage;
