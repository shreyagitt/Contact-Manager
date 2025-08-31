import Contact from "../models/Contact.js";

// In-memory array (for toggle)
let memoryContacts = [];

export const getContacts = async (req, res) => {
  if (process.env.USE_MEMORY === "true") {
    return res.json(memoryContacts);
  }
  const contacts = await Contact.find();
  res.json(contacts);
};

export const addContact = async (req, res) => {
  if (process.env.USE_MEMORY === "true") {
    const newContact = { id: Date.now().toString(), ...req.body };
    memoryContacts.push(newContact);
    return res.json(newContact);
  }
  const contact = new Contact(req.body);
  await contact.save();
  res.json(contact);
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;

  if (process.env.USE_MEMORY === "true") {
    memoryContacts = memoryContacts.filter((c) => c.id !== id);
    return res.json({ message: "Deleted from memory" });
  }
  await Contact.findByIdAndDelete(id);
  res.json({ message: "Deleted from MongoDB" });
};
