import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, setDoc, query, orderBy } from "firebase/firestore";
import "./AdminDashboard.css";

function resizeAndCompress(file, maxWidth) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("settings");

  const [teachers, setTeachers] = useState([]);
  const [notices, setNotices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [settings, setSettings] = useState({
    schoolName: "", address: "", phone: "", email: "", logo: "",
    cover1: "", cover2: "", cover3: "",
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    const t = await getDocs(collection(db, "barmajhiya_teachers"));
    setTeachers(t.docs.map((d) => ({ id: d.id, ...d.data() })));

    const n = await getDocs(query(collection(db, "barmajhiya_notices"), orderBy("createdAt", "desc")));
    setNotices(n.docs.map((d) => ({ id: d.id, ...d.data() })));

    const g = await getDocs(query(collection(db, "barmajhiya_gallery"), orderBy("createdAt", "desc")));
    setGallery(g.docs.map((d) => ({ id: d.id, ...d.data() })));

    const s = await getDoc(doc(db, "barmajhiya_settings", "main"));
    if (s.exists()) setSettings((prev) => ({ ...prev, ...s.data() }));
  }

  async function handleLogout() {
    await signOut(auth);
    navigate("/admin/login");
  }

  function updateSetting(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }));
  }
  async function saveSettings() {
    await setDoc(doc(db, "barmajhiya_settings", "main"), settings);
    alert("Settings saved!");
  }
  async function uploadSettingImage(field, file, maxWidth) {
    setUploading(true);
    try {
      const base64 = await resizeAndCompress(file, maxWidth);
      updateSetting(field, base64);
    } catch (err) {
      alert("Upload failed.");
    }
    setUploading(false);
  }

  async function addTeacher() {
    const ref = await addDoc(collection(db, "barmajhiya_teachers"), { name: "", position: "", subject: "", phone: "", photo: "", createdAt: new Date() });
    setTeachers((prev) => [...prev, { id: ref.id, name: "", position: "", subject: "", phone: "", photo: "" }]);
  }
  function updateTeacher(id, field, value) {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  }
  async function saveTeacher(t) {
    await updateDoc(doc(db, "barmajhiya_teachers", t.id), { name: t.name || "", position: t.position || "", subject: t.subject || "", phone: t.phone || "", photo: t.photo || "" });
    alert("Teacher saved!");
  }
  async function deleteTeacher(id) {
    if (!confirm("Delete this teacher?")) return;
    await deleteDoc(doc(db, "barmajhiya_teachers", id));
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  }
  async function uploadTeacherPhoto(t, file) {
    setUploading(true);
    try {
      const base64 = await resizeAndCompress(file, 400);
      updateTeacher(t.id, "photo", base64);
    } catch (err) {
      alert("Upload failed.");
    }
    setUploading(false);
  }

  async function addNotice() {
    const ref = await addDoc(collection(db, "barmajhiya_notices"), { title: "", description: "", createdAt: new Date() });
    setNotices((prev) => [{ id: ref.id, title: "", description: "" }, ...prev]);
  }
  function updateNotice(id, field, value) {
    setNotices((prev) => prev.map((n) => (n.id === id ? { ...n, [field]: value } : n)));
  }
  async function saveNotice(n) {
    await updateDoc(doc(db, "barmajhiya_notices", n.id), { title: n.title || "", description: n.description || "" });
    alert("Notice saved!");
  }
  async function deleteNotice(id) {
    if (!confirm("Delete this notice?")) return;
    await deleteDoc(doc(db, "barmajhiya_notices", id));
    setNotices((prev) => prev.filter((n) => n.id !== id));
  }

  async function uploadGalleryPhoto(file) {
    setUploading(true);
    try {
      const base64 = await resizeAndCompress(file, 700);
      const docRef = await addDoc(collection(db, "barmajhiya_gallery"), { imagePath: base64, createdAt: new Date() });
      setGallery((prev) => [{ id: docRef.id, imagePath: base64 }, ...prev]);
    } catch (err) {
      alert("Upload failed.");
    }
    setUploading(false);
  }
  async function deleteGalleryPhoto(id) {
    if (!confirm("Delete this photo?")) return;
    await deleteDoc(doc(db, "barmajhiya_gallery", id));
    setGallery((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-topbar">
        <h2>Admin Dashboard - Shree Secondary School</h2>
        <button onClick={handleLogout} className="admin-logout-btn">Logout</button>
      </div>

      <div className="admin-tabs">
        <button className={tab === "settings" ? "active" : ""} onClick={() => setTab("settings")}>Settings</button>
        <button className={tab === "teachers" ? "active" : ""} onClick={() => setTab("teachers")}>Teachers ({teachers.length})</button>
        <button className={tab === "notices" ? "active" : ""} onClick={() => setTab("notices")}>Notices ({notices.length})</button>
        <button className={tab === "gallery" ? "active" : ""} onClick={() => setTab("gallery")}>Gallery ({gallery.length})</button>
      </div>

      {uploading && <div className="admin-uploading-banner">Uploading...</div>}

      <div className="admin-content">
        {tab === "settings" && (
          <div className="admin-settings">
            <h3>School Info</h3>
            <input placeholder="School Name" value={settings.schoolName} onChange={(e) => updateSetting("schoolName", e.target.value)} />
            <input placeholder="Address" value={settings.address} onChange={(e) => updateSetting("address", e.target.value)} />
            <input placeholder="Phone" value={settings.phone} onChange={(e) => updateSetting("phone", e.target.value)} />
            <input placeholder="Email" value={settings.email} onChange={(e) => updateSetting("email", e.target.value)} />

            <h3>Logo</h3>
            <div className="admin-photo-row">
              {settings.logo && <img src={settings.logo} alt="logo" className="admin-preview" />}
              <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && uploadSettingImage("logo", e.target.files[0], 200)} />
            </div>

            <h3>Cover Photos</h3>
            {["cover1", "cover2", "cover3"].map((key, i) => (
              <div className="admin-photo-row" key={key}>
                <span>Cover {i + 1}</span>
                {settings[key] && <img src={settings[key]} alt={key} className="admin-preview" />}
                <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && uploadSettingImage(key, e.target.files[0], 1200)} />
              </div>
            ))}

            <button className="admin-add-btn" onClick={saveSettings}>Save Settings</button>
          </div>
        )}

        {tab === "teachers" && (
          <div className="admin-list">
            <button className="admin-add-btn" onClick={addTeacher}>+ Add Teacher</button>
            {teachers.map((t, i) => (
              <div className="admin-item-card" key={t.id}>
                <div className="admin-item-photo">
                  {t.photo ? <img src={t.photo} alt="" /> : <span>T</span>}
                  <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && uploadTeacherPhoto(t, e.target.files[0])} />
                </div>
                <div className="admin-item-fields">
                  <input placeholder={"Teacher " + (i + 1)} value={t.name || ""} onChange={(e) => updateTeacher(t.id, "name", e.target.value)} />
                  <input placeholder="Position" value={t.position || ""} onChange={(e) => updateTeacher(t.id, "position", e.target.value)} />
                  <input placeholder="Subject" value={t.subject || ""} onChange={(e) => updateTeacher(t.id, "subject", e.target.value)} />
                  <input placeholder="Phone" value={t.phone || ""} onChange={(e) => updateTeacher(t.id, "phone", e.target.value)} />
                  <div className="admin-item-actions">
                    <button onClick={() => saveTeacher(t)}>Save</button>
                    <button className="danger" onClick={() => deleteTeacher(t.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "notices" && (
          <div className="admin-list">
            <button className="admin-add-btn" onClick={addNotice}>+ Add Notice</button>
            {notices.map((n, i) => (
              <div className="admin-item-card" key={n.id}>
                <div className="admin-item-fields full">
                  <input placeholder={"Notice " + (i + 1)} value={n.title || ""} onChange={(e) => updateNotice(n.id, "title", e.target.value)} />
                  <textarea placeholder="Description" value={n.description || ""} onChange={(e) => updateNotice(n.id, "description", e.target.value)} />
                  <div className="admin-item-actions">
                    <button onClick={() => saveNotice(n)}>Save</button>
                    <button className="danger" onClick={() => deleteNotice(n.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "gallery" && (
          <div className="admin-list">
            <div className="admin-gallery-upload">
              <label>+ Upload Photo</label>
              <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && uploadGalleryPhoto(e.target.files[0])} disabled={uploading} />
            </div>
            <div className="admin-gallery-grid">
              {gallery.map((g) => (
                <div className="admin-gallery-item" key={g.id}>
                  <img src={g.imagePath} alt="" />
                  <button className="danger" onClick={() => deleteGalleryPhoto(g.id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}