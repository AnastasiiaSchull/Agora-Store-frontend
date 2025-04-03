import CryptoJS from "crypto-js"; //npm install --save-dev @types/crypto-js

const decryptData = async (cookie: string) => {
  if (!cookie) {
    console.error("Cookie is undefined or empty");
    return null;
  }

  const secretKey: string = process.env.SESSION_SECRET || "";
  if (!secretKey) {
    console.error("Secret key is missing");
    return null;
  }

  const key = CryptoJS.SHA256(secretKey);
  console.log("COOKIE: ", cookie);
  const iv = CryptoJS.enc.Hex.parse("00000000000000000000000000000000"); 

  try {

    const bytes = CryptoJS.AES.decrypt(cookie, key, { iv: iv });

    const decryptedData = bytes.toString(CryptoJS.enc.Utf8);

    if (!decryptedData) {
      console.error("Failed to decrypt data");
      return null;
    }

    return decryptedData;
  } catch (error) {
    console.error("Error during decryption: ", error);
    return null;
  }
};

export default decryptData;
