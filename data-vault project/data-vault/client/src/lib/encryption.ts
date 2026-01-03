import CryptoJS from 'crypto-js';

// Encrypt content using AES
export function encryptData(content: string, masterKey: string): string {
  if (!content || !masterKey) return "";
  return CryptoJS.AES.encrypt(content, masterKey).toString();
}

// Decrypt content using AES
export function decryptData(encryptedContent: string, masterKey: string): string {
  if (!encryptedContent || !masterKey) return "";
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedContent, masterKey);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    // If decryption produces empty string but we had content, the key was wrong
    if (!originalText && encryptedContent.length > 0) {
      throw new Error("Decryption failed");
    }
    return originalText;
  } catch (e) {
    // This usually means the key is wrong
    return "Error: Could not decrypt. Wrong Master Password.";
  }
}
