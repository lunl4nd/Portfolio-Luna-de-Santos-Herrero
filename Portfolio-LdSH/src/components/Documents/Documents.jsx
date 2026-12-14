import { useState } from "react";
import styles from "./Documents.module.css";

const documents = [
  {
    id: "es",
    label: "Español",
    title: "Currículum en español",
    file: "/Luna%20de%20Santos%20Herrero%20CV.pdf",
  },
  {
    id: "en",
    label: "English",
    title: "Curriculum in English",
    file: "/Luna%20de%20Santos%20Herrero%20CV%20ENGLISH.pdf",
  },
];

const Documents = () => {
  const [selectedId, setSelectedId] = useState(documents[0].id);
  const selectedDocument = documents.find(
    (document) => document.id === selectedId,
  );

  return (
    <section className={styles.documents}>
      <h1>Documentos</h1>
      <div className={styles.tabs} aria-label="Idioma del currículum">
        {documents.map((document) => (
          <button
            aria-pressed={selectedId === document.id}
            className={selectedId === document.id ? styles.activeTab : ""}
            key={document.id}
            onClick={() => setSelectedId(document.id)}
            type="button"
          >
            {document.label}
          </button>
        ))}
      </div>
      <div className={styles.preview}>
        <iframe
          key={selectedDocument.id}
          src={selectedDocument.file}
          title={selectedDocument.title}
        />
      </div>
      <a
        className={styles.openLink}
        href={selectedDocument.file}
        rel="noreferrer"
        target="_blank"
      >
        Abrir PDF en otra pestaña
      </a>
    </section>
  );
};

export default Documents;
