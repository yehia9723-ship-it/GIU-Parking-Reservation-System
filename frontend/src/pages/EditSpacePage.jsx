import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import SpaceForm from "../components/SpaceForm.jsx";
import { getSpace, updateSpace } from "../api/parkingSpaces.js";

// Use case 3: an administrator edits a parking space
function EditSpacePage() {
  // For /spaces/6aded1f3.../edit, id is "6aded1f3..."
  const { id } = useParams();
  const [space, setSpace] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Load the space, so the form starts with its current values
  useEffect(() => {
    getSpace(id)
      .then((data) => setSpace(data))
      .catch((err) => setError(err.message));
  }, [id]);

  async function saveSpace(values) {
    await updateSpace(id, values); // if it fails, SpaceForm shows why
    navigate("/spaces");
  }

  if (error) return <p className="page error">{error}</p>;
  if (!space) return <p className="page">Loading...</p>;

  return (
    <SpaceForm
      title={`Edit space ${space.spaceNumber}`}
      initial={space}
      buttonText="Save changes"
      onSave={saveSpace}
    />
  );
}

export default EditSpacePage;
