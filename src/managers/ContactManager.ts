// src/managers/ContactManager.ts

import { Contact } from "../models/Contact";

export class ContactManager {
    private contacts: Contact[] = [];

    public addContact(contact: Contact): void {
        if (this.contacts.some(c => c.id === contact.id)) {
            console.error(`[Add Error] Contact with ID ${contact.id} already exists.`);
            return;
        }
        this.contacts.push(contact);
        console.log(`[Add Success] Contact "${contact.name}" added successfully.`);
    }

    public viewContacts(): Contact[] {
        if (this.contacts.length === 0) {
            console.info("[View] No contacts found.");
        } else {
            console.info("[View] Contact List:");
            this.contacts.forEach(contact => {
                console.log(`ID: ${contact.id}, Name: ${contact.name}, Email: ${contact.email}, Phone: ${contact.phone}`);
            });
        }
        return this.contacts;
    }

    public modifyContact(id: number, updatedContact: Partial<Contact>): void {
        const index = this.contacts.findIndex(c => c.id === id);
        if (index === -1) {
            console.error(`[Modify Error] Contact with ID ${id} does not exist.`);
            return;
        }
        this.contacts[index] = { ...this.contacts[index], ...updatedContact };
        console.log(`[Modify Success] Contact with ID ${id} updated successfully.`);
    }

    public deleteContact(id: number): void {
        const index = this.contacts.findIndex(c => c.id === id);
        if (index === -1) {
            console.error(`[Delete Error] Contact with ID ${id} does not exist.`);
            return;
        }
        const deleted = this.contacts.splice(index, 1)[0];
        console.log(`[Delete Success] Contact "${deleted.name}" deleted successfully.`);
    }
}
