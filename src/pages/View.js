import { useEffect, useState } from "react";
import PostNavbar from "../components/PostNavbar";
import Documents from "../components/Documents";
import NothingHere from "../components/NothingHere";
import styles from "./View.module.css";

const View = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/documents")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setDocuments(Array.isArray(data.documents) ? data.documents : []);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(`Failed to load documents: ${err.message}`);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className={styles.view1}>
      <PostNavbar />
      <section className={styles.sidebarFrame}>
        <div className={styles.yourDocumentWrapper}>
          <h1 className={styles.yourDocument}>Your Document,</h1>
        </div>
      </section>
      {loading ? (
        <p style={{ color: "#ffffff", padding: "24px" }}>Loading documents...</p>
      ) : error ? (
        <p style={{ color: "#ff6b6b", padding: "24px" }}>{error}</p>
      ) : documents.length > 0 ? (
        <Documents documents={documents} />
      ) : (
        <NothingHere />
      )}
    </div>
  );
};

export default View;
