import "./NoticeCard.css";

export default function NoticeCard({ notice }) {
  return (
    <div className="notice-card">
      <h3>{notice.title || "Notice Title"}</h3>
      <p>{notice.description || "Notice details coming soon..."}</p>
      {notice.filePath && (
        <a href={notice.filePath} target="_blank" rel="noreferrer">Download</a>
      )}
    </div>
  );
}