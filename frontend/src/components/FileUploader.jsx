import { useState } from 'react';

export default function FileUploader({ onFileSelect }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={styles.container}>
      <input type="file" accept="image/*" onChange={handleFileChange} style={styles.input} />
      {preview && <img src={preview} alt="Preview" style={styles.preview} />}
    </div>
  );
}

const styles = {
  container: { marginBottom: '1rem' },
  input: { padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', width: '100%' },
  preview: { marginTop: '1rem', maxWidth: '200px', borderRadius: '4px' }
};
