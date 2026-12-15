/**
 * AapdaSathi User Profile & Emergency Medical Contacts Manager
 */

const PROFILE_STORAGE_KEY = "aapdasathi_user_profile_v1";

export const DEFAULT_PROFILE = {
  name: "Nishank Pal",
  gender: "Male",
  phone: "+91 98765 43210",
  email: "nishank@example.com",
  photo: "", // Base64 data url or default avatar
  bloodGroup: "O+",
  allergies: "None / Penicillin",
  medicalConditions: "None",
  emergencyContacts: [
    { id: "ec_1", name: "Ramesh Pal (Father)", phone: "+91 98111 22233", relation: "Father" },
    { id: "ec_2", name: "Sunita Pal (Mother)", phone: "+91 98222 33344", relation: "Mother" }
  ]
};

export class ProfileService {
  constructor() {
    this.profile = this.loadProfile();
  }

  loadProfile() {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error("Failed to load user profile:", e);
    }
    return { ...DEFAULT_PROFILE };
  }

  saveProfile(updatedProfile) {
    this.profile = { ...this.profile, ...updatedProfile };
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(this.profile));
    } catch (e) {
      console.error("Failed to save user profile:", e);
    }
    return this.profile;
  }

  getProfile() {
    return this.profile;
  }

  /**
   * Handle Photo upload from input[type=file]
   */
  async handlePhotoUpload(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error("No file selected"));
        return;
      }
      if (!file.type.startsWith("image/")) {
        reject(new Error("Please upload a valid image file"));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const photoDataUrl = e.target.result;
        this.saveProfile({ photo: photoDataUrl });
        resolve(photoDataUrl);
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  }

  addEmergencyContact(name, phone, relation) {
    if (!name || !phone) return null;
    const newContact = {
      id: `ec_${Date.now()}`,
      name,
      phone,
      relation: relation || "Relative"
    };
    const contacts = [...(this.profile.emergencyContacts || []), newContact];
    this.saveProfile({ emergencyContacts: contacts });
    return newContact;
  }

  removeEmergencyContact(contactId) {
    const contacts = (this.profile.emergencyContacts || []).filter(c => c.id !== contactId);
    this.saveProfile({ emergencyContacts: contacts });
    return contacts;
  }
}

export const profileService = new ProfileService();
