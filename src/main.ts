// src/main.ts

import { ContactManager } from "./managers/ContactManager";
import { Contact } from "./models/Contact";

const manager = new ContactManager();

// Add contacts
manager.addContact({ id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "1234567890" });
manager.addContact({ id: 2, name: "Bob Smith", email: "bob@example.com", phone: "0987654321" });
manager.addContact({ id: 1, name: "Duplicate", email: "duplicate@example.com", phone: "0000000000" }); // Should show error

// View contacts
manager.viewContacts();

// Modify contacts
manager.modifyContact(1, { email: "alice.johnson@newmail.com" });
manager.modifyContact(5, { name: "Not Found" }); // Should show error

// Delete contacts
manager.deleteContact(2);
manager.deleteContact(99); // Should show error

// Final view
manager.viewContacts();
