import React, { useState } from 'react';

const DragAndDrop = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [ipfsHash, setIpfsHash] = useState(null);
  const [txHash, setTxHash] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setSelectedImage(file);
    setError(null);
    setStatusMessage(null);
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      setError('Please select an image first.');
      return;
    }

    const apiKey = process.env.REACT_APP_PINATA_API_KEY;
    const apiSecret = process.env.REACT_APP_PINATA_SECRET_API_KEY;
    if (!apiKey || !apiSecret) {
      setError('Pinata API credentials are not configured in .env.');
      return;
    }

    setUploading(true);
    setError(null);
    setStatusMessage(null);
    setTxHash(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedImage);

      const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
        method: 'POST',
        headers: {
          pinata_api_key: apiKey,
          pinata_secret_api_key: apiSecret,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        setError(`Failed to upload image to Pinata IPFS: ${errorMessage}`);
        return;
      }

      const data = await response.json();
      setIpfsHash(data.IpfsHash);

      const backendResponse = await fetch('/receive-ipfs-hash', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ipfsHash: data.IpfsHash }),
      });

      const backendData = await backendResponse.json().catch(() => ({}));
      if (!backendResponse.ok) {
        setError(backendData.error || 'Uploaded to IPFS, but backend processing failed.');
      } else {
        setStatusMessage(backendData.message || 'Uploaded and processed successfully.');
        if (backendData.transaction_hash) {
          setTxHash(backendData.transaction_hash);
        }
      }
    } catch (err) {
      setError(`Error during upload: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload to Pinata IPFS'}
      </button>

      {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
      {statusMessage && <p style={{ color: '#4ade80' }}>{statusMessage}</p>}

      {ipfsHash && (
        <div style={{ marginTop: '16px' }}>
          <p>IPFS Hash: {ipfsHash}</p>
          {txHash && (
            <p>
              Polygon Tx:{' '}
              <a
                href={`https://polygonscan.com/tx/${txHash}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#60a5fa' }}
              >
                {txHash}
              </a>
            </p>
          )}
          <img
            src={`https://ipfs.io/ipfs/${ipfsHash}`}
            alt="Uploaded to IPFS"
            style={{ maxWidth: '360px', marginTop: '12px', borderRadius: '8px' }}
          />
        </div>
      )}
    </div>
  );
};

export default DragAndDrop;
