import "./GalleryCard.css";

export default function GalleryCard({ photo, index }) {
  return (
    <div className="gallery-card">
      {photo.imagePath ? (
        <img src={photo.imagePath} alt={photo.title || "gallery"} />
      ) : (
        <div className="gallery-placeholder">
          <span>Photo {index + 1}</span>
        </div>
      )}
    </div>
  );
}