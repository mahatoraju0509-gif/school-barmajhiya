import "./TeacherCard.css";

export default function TeacherCard({ teacher }) {
  return (
    <div className="teacher-card">
      <div className="teacher-photo">
        {teacher.photo ? (
          <img src={teacher.photo} alt={teacher.name} />
        ) : (
          <span className="teacher-icon">T</span>
        )}
      </div>
      <div className="teacher-info">
        <h3>{teacher.name || "Teacher Name"}</h3>
        <p className="teacher-position">{teacher.position || "Position"}</p>
        <p className="teacher-subject">{teacher.subject || "Subject"}</p>
      </div>
    </div>
  );
}