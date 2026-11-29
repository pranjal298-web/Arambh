import prisma from '../utils/prisma.js';

export const getCredentials = async (req, res, next) => {
  try {
    const veteranProfile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found' });
    }

    const credentials = await prisma.credential.findMany({
      where: { veteranProfileId: veteranProfile.id },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, credentials });
  } catch (err) {
    next(err);
  }
};

export const createCredential = async (req, res, next) => {
  try {
    const { title, issuer, issueDate, expiryDate } = req.body;

    const veteranProfile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found' });
    }

    const code = `ARM-SIM-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`;

    const credential = await prisma.credential.create({
      data: {
        veteranProfileId: veteranProfile.id,
        title,
        issuer,
        issueDate: issueDate || new Date().toISOString().split('T')[0],
        expiryDate: expiryDate || 'No Expiry',
        verificationStatus: 'SIMULATED_VERIFIED',
        credentialCode: code,
        verificationUrl: `https://arambh.in/verify/simulated/${code}`,
        isSimulated: true,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Credential added to Smart Wallet (Simulated Demo)',
      credential,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteCredential = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    const credential = await prisma.credential.findUnique({ where: { id: req.params.id } });
    if (!credential || credential.veteranProfileId !== profile.id) {
      return res.status(404).json({ success: false, message: 'Credential not found or access denied.' });
    }
    await prisma.credential.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Demo credential removed.' });
  } catch (err) {
    next(err);
  }
};
