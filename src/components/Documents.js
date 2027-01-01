import React from "react";
import styles from "./Documents.module.css";

const Documents = ({ documents = [] }) => {
  return (
    <section
      className={styles.frames}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "20px",
        width: "100%",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      {documents.map((doc, index) => (
        <div
          key={`${doc.ipfs_hash}-${index}`}
          style={{
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: "12px",
            padding: "14px",
            color: "#ffffff",
          }}
        >
          <img
            loading="eager"
            alt={`Document ${doc.ipfs_hash}`}
            src={doc.ipfs_url}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "8px",
              backgroundColor: "#111827",
            }}
          />
          <div style={{ marginTop: "10px", fontSize: "13px", wordBreak: "break-all" }}>
            <div>
              <strong>IPFS:</strong>{" "}
              <a
                href={doc.ipfs_url}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#93c5fd" }}
              >
                {doc.ipfs_hash}
              </a>
            </div>
            {doc.transaction_hash && (
              <div style={{ marginTop: "6px" }}>
                <strong>Polygon Tx:</strong>{" "}
                <a
                  href={`https://polygonscan.com/tx/${doc.transaction_hash}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#86efac" }}
                >
                  {doc.transaction_hash}
                </a>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Documents;
