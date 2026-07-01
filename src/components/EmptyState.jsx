import "../styles/EmptyState.css";
import { FaClipboardList } from "react-icons/fa";

function EmptyState() {
  return (
    <div className="empty-state">
      <FaClipboardList className="empty-icon"/>
      <h2>No Tasks Found</h2>
      <p>Add your first task to get started.</p>
    </div>
  );
}

export default EmptyState;