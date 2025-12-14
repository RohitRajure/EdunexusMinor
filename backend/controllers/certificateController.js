// In-memory storage (for now)
const certificates = [];

// ✅ Named export
export const saveCertificate = (req, res) => {
  const cert = req.body;
  certificates.push(cert);

  res.status(201).json({
    success: true,
    message: "Certificate issued successfully",
    certificate: cert,
  });
};

// ✅ Named export
export const verifyCertificate = (req, res) => {
  const { id } = req.params;

  const cert = certificates.find((c) => c.id === id);

  if (!cert) {
    return res.status(404).json({
      valid: false,
      message: "Invalid certificate ID",
    });
  }

  res.json({
    valid: true,
    certificate: cert,
  });
};
