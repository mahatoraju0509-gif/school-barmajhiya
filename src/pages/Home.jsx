import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CoverSlider from "../components/CoverSlider.jsx";
import TeacherCard from "../components/TeacherCard.jsx";
import NoticeCard from "../components/NoticeCard.jsx";
import GalleryCard from "../components/GalleryCard.jsx";
import DeveloperCredit from "../components/DeveloperCredit.jsx";
import "./Home.css";

export default function Home() {
  const [teachers, setTeachers] = useState([]);
  const [notices, setNotices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [info, setInfo] = useState({ schoolName: "Shree Secondary School (0-10) Barmajhiya", address: "Ganeshman Charnath Municipality-9, Dhanusha", phone: "", email: "" });

  useEffect(() => {
    async function loadData() {
      const t = await getDocs(collection(db, "barmajhiya_teachers"));
      setTeachers(t.docs.map((d) => ({ id: d.id, ...d.data() })));

      const n = await getDocs(query(collection(db, "barmajhiya_notices"), orderBy("createdAt", "desc")));
      setNotices(n.docs.map((d) => ({ id: d.id, ...d.data() })));

      const g = await getDocs(query(collection(db, "barmajhiya_gallery"), orderBy("createdAt", "desc")));
      setGallery(g.docs.map((d) => ({ id: d.id, ...d.data() })));

      const s = await getDoc(doc(db, "barmajhiya_settings", "main"));
      if (s.exists()) {
        const data = s.data();
        setInfo((prev) => ({
          schoolName: data.schoolName || prev.schoolName,
          address: data.address || prev.address,
          phone: data.phone || "",
          email: data.email || "",
        }));
      }
    }
    loadData();
  }, []);

  return (
    <div className="home-page">
      <Navbar />
      <CoverSlider />
      <header id="home" className="home-header">
        <h1>{info.schoolName}</h1>
        <p>{info.address}</p>
        {info.phone && <p>{info.phone}</p>}
      </header>

      <main className="home-main">
        <section id="about" className="home-section">
          <h2>About Our School</h2>
          <p>Shree Secondary School (0-10) Barmajhiya is a government-recognized institution in Ganeshman Charnath Municipality-9, Dhanusha, established in 2010 B.S. We are committed to providing quality education from Grade 0 to Grade 10.</p>
        </section>

        <section id="teachers" className="home-section">
          <h2>Our Teachers</h2>
          <div className="card-grid">
            {teachers.length === 0 && <p className="empty-msg">Teachers coming soon.</p>}
            {teachers.map((t) => (
              <TeacherCard key={t.id} teacher={t} />
            ))}
          </div>
        </section>

        <section id="notices" className="home-section">
          <h2>Notices</h2>
          <div className="notice-list">
            {notices.length === 0 && <p className="empty-msg">No notices yet.</p>}
            {notices.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        </section>

        <section id="gallery" className="home-section">
          <h2>Gallery</h2>
          <div className="card-grid">
            {gallery.length === 0 && <p className="empty-msg">No photos yet.</p>}
            {gallery.map((g, i) => (
              <GalleryCard key={g.id} photo={g} index={i} />
            ))}
          </div>
        </section>
      </main>

      <DeveloperCredit />
      <Footer />
    </div>
  );
}